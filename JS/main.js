import { randomWords } from "./words.js";

// HTML elements
const elTitle = document.querySelector("h1");
const elInput = document.querySelector("input");

let randomWord;

function getRandomNum() {
  randomWord = randomWords[Math.floor(Math.random() * randomWords.length)];
  elTitle.textContent = randomWord;
}

getRandomNum();

elInput.addEventListener("input", () => {
  let inputValue = elInput.value;

  if (inputValue.length !== randomWord.length) return;

  if (inputValue === randomWord) {
    console.log(true);
    elInput.style.color = "#663399";
    elInput.style.outline = "4px solid #663399";
    elInput.value = "";
    getRandomNum();
  } else {
    console.log(false);
    elInput.style.color = "red";
    elInput.style.outline = "4px solid red";
  }
});
