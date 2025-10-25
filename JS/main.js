import { randomWords } from "./words.js";

// HTML elements
const elTitle = document.querySelector("h1");
const elInput = document.querySelector(".input");
const elScore = document.querySelector(".score-inner");
const elTime = document.querySelector(".time-sec");
const elOverlay = document.querySelector(".overlay");
const elSelect = document.querySelector(".select");
const elModalScore = document.querySelector(".modal-score");
const elBtn = document.querySelector(".btn");

let score = 0;
let time = 5;
let randomWord;
let intervalId;
let defficult = "easy";

function getRandomWord() {
  randomWord = randomWords[Math.floor(Math.random() * randomWords.length)];
  elTitle.textContent = randomWord;
}

function updateScore(value) {
  score += value;
  elScore.textContent = score;
}

function startTimer() {
  clearInterval(intervalId);
  elTime.textContent = time.toString().padStart(2, "0");
  intervalId = setInterval(() => {
    if (time <= 0) {
      clearInterval(intervalId);
      elOverlay.classList.remove("hidden");
      elModalScore.textContent = score;
    } else {
      time--;
      elTime.textContent = time.toString().padStart(2, "0");
    }
  }, 1000);
}

function resetGame() {
  score = 0;
  time = 5;
  updateScore(0);
  elTime.textContent = time.toString().padStart(2, "0");
  getRandomWord();
  elInput.value = "";
  elInput.focus();
  elOverlay.classList.add("hidden");
  startTimer();
}

elSelect.addEventListener("change", (evt) => {
  defficult = evt.target.value;
});

elInput.addEventListener("input", () => {
  const inputValue = elInput.value.trim();

  if (inputValue.length !== randomWord.length) return;

  if (inputValue === randomWord) {
    elInput.style.color = "#663399";
    elInput.style.outline = "4px solid #663399";
    elInput.value = "";
    updateScore(1);

    switch (defficult) {
      case "easy":
        time += 3;
        break;
      case "medium":
        time += 2;
        break;
      case "hard":
        time += 1;
        break;
    }

    getRandomWord();
  } else {
    elInput.style.color = "red";
    elInput.style.outline = "4px solid red";
    if (score > 0) updateScore(-1);
  }
});

elBtn.addEventListener("click", resetGame);

getRandomWord();
startTimer();
