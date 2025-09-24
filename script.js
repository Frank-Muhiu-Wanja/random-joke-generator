const btnEl = document.getElementById("btn");
const quoteEl = document.getElementById("quote");
const apiURL = "https://v2.jokeapi.dev/joke/Any?type=single";
const categoryEl = document.getElementById("category");

async function getQuote() {
  try {
    btnEl.innerText = "Loading...";
    btnEl.disabled = true;
    quoteEl.innerText = "Updating...";
    categoryEl.innerText = "Updating...";
    const response = await fetch(apiURL);
    const data = await response.json();
    const quoteContent = data.joke;
    const quoteCategory = data.category;
    quoteEl.innerText = quoteContent;
    categoryEl.innerText = "~" + quoteCategory;
    btnEl.innerText = "Get a quote";
    btnEl.disabled = false;
  } catch (error) {
    console.log(error);
    quoteEl.innerText = "An error happened, try again later";
    categoryEl.innerText = "An error happened";
    btnEl.innerText = "Get a quote";
    btnEl.disabled = false;
  }
}

getQuote();
btnEl.addEventListener("click", getQuote);
