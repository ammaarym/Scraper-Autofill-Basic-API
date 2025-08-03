console.log("popup running");

// 🔍 Function to get the currently active tab in the focused window
async function getCurrentTab() {
    let queryOptions = { active: true, lastFocusedWindow: true };
    let [tab] = await chrome.tabs.query(queryOptions);
    return tab; // returns a Promise that resolves to the active tab object
}

document.addEventListener("DOMContentLoaded", () => {

    // -------------------------------
    // 🃏 SECTION 1: API - Joke Fetcher
    // -------------------------------

    // Get joke button and result display div from popup.html
    const jokeBtn = document.getElementById("joke-btn");
    const resultDiv = document.getElementById("result");

    // When the user clicks the joke button
    jokeBtn.addEventListener("click", async () => {
        try {
            // Fetch a random joke in JSON format from icanhazdadjoke.com
            const res = await fetch("https://icanhazdadjoke.com/", {
                headers: { Accept: "application/json" }  // Ask for JSON, not HTML
            });

            console.log(res.ok);  // true if request succeeded

            // Parse the JSON body
            const data = await res.json();

            // Display the joke inside the popup
            resultDiv.innerText = data.joke;
        } catch (err) {
            // Handle any error that occurs (e.g., network failure)
            resultDiv.innerText = "Couldn't fetch joke";
            console.error(err);
        }
    });

    // -------------------------------
    // ✉️ SECTION 2: Scrape & Autofill
    // -------------------------------

    // Find the scrape button in popup.html
    const scrapeButton = document.querySelector('button[id="btn"]');

    // When the scrape button is clicked
    scrapeButton.addEventListener("click", async () => {
        // Get the current active tab where scraping should happen
        const tab = await getCurrentTab();

        // Send a message to content.js to start scraping name + email
        chrome.tabs.sendMessage(tab.id, { action: "scrape" }, (response) => {

            // If content.js successfully scrapes and responds
            if (response.status === "scrape done") {

                // Open a new tab to the form URL
                chrome.tabs.create({ url: "https://form.jotform.com/252137590488162" }, (newTab) => {

                    // Listen for the new tab to fully finish loading
                    chrome.tabs.onUpdated.addListener(function listener(tabId, changeInfo) {

                        // When the tab finishes loading (status = "complete")
                        if (tabId === newTab.id && changeInfo.status === "complete") {

                            // Send a message to form.js to autofill the form fields
                            chrome.tabs.sendMessage(newTab.id, { action: "autofill" }, (response) => {
                                console.log("autofill response:", response);
                            });

                            // Important: remove this listener so it doesn't trigger repeatedly
                            chrome.tabs.onUpdated.removeListener(listener);
                        }
                    });
                });
            }
        });
    });
});