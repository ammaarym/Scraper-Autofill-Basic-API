// 🧠 Runs in the new tab (form page)
console.log("form.js running");

let emailFill;

// Listen for a message to autofill the form
chrome.runtime.onMessage.addListener( 
    function(message, sender, sendResponse) {
        // Only respond to the "autofill" action
        if (message.action === "autofill") {

            // Get the stored email from Chrome local storage
            chrome.storage.local.get(["Email"]).then((email) => {
                emailFill = email.Email;

                // Find the email input field and fill it
                const emailInput = document.querySelector('input[type="email"]');
                emailInput.value = emailFill;

                // Find the submit button and click it
                const subscribe = document.querySelector('input[type="submit"]');
                subscribe.click();

                // Let popup.js know that autofill is complete
                sendResponse({ status: "autofill done" });

                // Important for async response
                return true;
            });
        }
    }
);