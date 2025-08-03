1. Scrape page for Name and Email
    - declare name and email variables
    - if addEventListener.DOMloaded or window.onLoad
        - document.querySelector(h1 name = x)
        - document.querySelector(p email = x)
        - chrome.storage.local.set with {name, name} and {email, email} as key, value pair
 
2. Open new tab at x.com, autofill form, and submit
    - added an API call
    - chrome.tabs.create({url = y.com})
    - chrome.storage.local.get with {name, name} and {email, email} as key, value pair
    - set variable = document.querySelector(input name)
    - set variable = document.querySelector(input email)
    - find submit button using querySelector
    - submitButton.click()

