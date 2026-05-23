const words = [
    "html",
    "css",
    "javascript",
    "developer",
    "coding",
    "computer",
    "internet",
    "website",
    "keyboard",
    "browser"
];

let score = 0;
let time = 30;
let currentWord = "";
let timer;

const wordDisplay = document.getElementById("word");
const input = document.getElementById("input");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

function randomWord() {
    return words[Math.floor(Math.random() * words.length)];
}

function showWord() {
    currentWord = randomWord();
    wordDisplay.innerText = currentWord;
}

function startGame() {
    score = 0;
    time = 30;
    scoreDisplay.innerText = score;
    timeDisplay.innerText = time;
    input.value = "";
    input.focus();

    showWord();

    clearInterval(timer);

    timer = setInterval(() => {
        time--;
        timeDisplay.innerText = time;

        if (time <= 0) {
            clearInterval(timer);
            alert("Game Over! Your Score: " + score);
        }
    }, 1000);
}

input.addEventListener("input", () => {
    if (input.value.toLowerCase() === currentWord) {
        score++;
        scoreDisplay.innerText = score;
        input.value = "";
        time += 2;
        timeDisplay.innerText = time;
        showWord();
    }
});