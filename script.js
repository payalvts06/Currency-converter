const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amountInput = document.getElementById("amount");
const convertBtn = document.getElementById("convertBtn");
const resultField = document.getElementById("result");

// API Endpoint (Free Exchange Rate API)
const API_URL = "https://api.exchangerate-api.com/v4/latest/";

window.addEventListener("load", () => {
  fetch(API_URL + "USD")
    .then(response => response.json())
    .then(data => {
      let currencies = Object.keys(data.rates);
      currencies.forEach(currency => {
        // Populate dropdowns
        fromCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
        toCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
      });
      
      fromCurrency.value = "USD";
      toCurrency.value = "INR";
    });
});

convertBtn.addEventListener("click", () => {
  let amount = parseFloat(amountInput.value);
  let from = fromCurrency.value;
  let to = toCurrency.value;

  if (!amount || amount <= 0) {
    resultField.textContent = "Please enter a valid amount";
    return;
  }

  fetch(API_URL + from)
    .then(response => response.json())
    .then(data => {
      let rate = data.rates[to];
      let converted = (amount * rate).toFixed(2);
      resultField.textContent = `${amount} ${from} = ${converted} ${to}`;
    });
});
