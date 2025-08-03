// 🧠 Runs in the source page (e.g., profile page)
console.log("running!");

// Listen for messages from popup.js
chrome.runtime.onMessage.addListener(
    function(message, sender, sendResponse) {
        // If the message is to start scraping
        if (message && message.action === "scrape") {

            // Get name from the page
            let nameText = document.querySelector('div[field="name"]').innerText;

            // Get email from the hidden field
            let emailLink = document.querySelector('div[style="position: absolute; opacity: 0; width: fit-content; height: 1px; margin-left: 20px; padding-right: 8px;"]');
            let email = emailLink.innerText;

            // Save both to local storage
            chrome.storage.local.set({ "Name": nameText }).then(() => {
                console.log("name saved");
            });
            chrome.storage.local.set({ "Email": email }).then(() => {
                console.log("email saved");
            });

            // Let popup.js know scraping is done
            sendResponse({ status: "scrape done" });

            // Required to keep sendResponse alive for async ops
            return true;
        }
    }
);