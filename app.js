// 1. Define your API URL (Replace 'YOUR_API_KEY' with the key you get from the website)
// If you don't have a key yet, the code won't fetch data, but the flags will still work.
const apiKey = "1ebcd091857825c69d4eba55"; 
const BASE_URL = `https://v6.exchangerate-api.com/v6/${apiKey}/pair`;

// 2. Select DOM elements
// Make sure your HTML has these specific class names or IDs!
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// 3. Populate Dropdowns using the 'countryList' from codes.js
for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    // Set default selection (Optional: USD to INR or your preference)
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "PKR") { // Changed default to PKR for you
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  // Update flag when user changes selection
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// 4. Function to update the flag image
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode]; // Get country code from your codes.js object
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  
  // Find the img tag inside the same parent container as the select
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// 5. Main function to fetch exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  
  // Default to 1 if empty or negative
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  msg.innerText = "Getting exchange rate...";

  // Construct the URL specifically for the chosen pair
  const URL = `${BASE_URL}/${fromCurr.value}/${toCurr.value}`;

  try {
    let response = await fetch(URL);
    let data = await response.json();
    
    // Check if the API returned a valid rate
    if (data.result === "success") {
        let rate = data.conversion_rate;
        let finalAmount = (amtVal * rate).toFixed(2); // Round to 2 decimals
        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    } else {
        msg.innerText = "Error: Check API Key";
    }
  } catch (error) {
    msg.innerText = "Network Error. Check internet connection.";
    console.error(error);
  }
};

// 6. Event Listeners
btn.addEventListener("click", (evt) => {
  evt.preventDefault(); // Prevent form from submitting and reloading page
  updateExchangeRate();
});

// Calculate on page load automatically
window.addEventListener("load", () => {
  updateExchangeRate();
});