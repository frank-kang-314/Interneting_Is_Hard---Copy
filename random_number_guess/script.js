// 1. Choose a number between 1 and 100
// 2. Record guess from player
// 3. Compare guess to answer and see if it's the right answer; if not, if it's higher or lower
// 4. If it's the right answer, give the option to start a new game
// 5. End the game if the player runs out of turns

let randomNumber = Math.floor(Math.random() * 100);

console.log(`The answer is ${randomNumber}`);

const resultsBox = document.querySelector(".results");

const previousGuesses = document.querySelector(".previous-guesses");
const rightOrWrong = document.querySelector(".right-or-wrong");
const highOrLow = document.querySelector(".high-or-low");

const resetButtonBox = document.querySelector(".reset");

const guessField = document.querySelector("#guess");
const guessSubmit = document.querySelector(".guess-submit");

let numGuesses = 0;
let guessHistory = [];

const prevGuessesMsg = "Previous guesses: "

previousGuesses.textContent = "";
rightOrWrong.textContent = "";
highOrLow.textContent = "";

function reset() {
    guessField.disabled = false;
    guessSubmit.disabled = false;
    resetButton.remove();
    guessHistory.length = 0;
    numGuesses = 0;
    previousGuesses.textContent = "";
    rightOrWrong.textContent = "";

    randomNumber = Math.floor(Math.random() * 100);
    console.log(`New answer is ${randomNumber}`);
}

function gameOver(state) {
    guessField.disabled = true;
    guessSubmit.disabled = true;

    if (state === "lose") {
        console.log("You lose");
        highOrLow.textContent = "";
        rightOrWrong.value = "!!! GAME OVER !!!";
        // !!! Set style of rightOrWrong box !!!
    } else if (state === "win") {
        console.log("You win");
        highOrLow.textContent = "";
        rightOrWrong.textContent = "You win!";
        // !!! Set style of rightOrWrong box !!!
    }

    resetButton = document.createElement("button");
    resetButton.textContent = "Reset";
    
    resetButtonBox.appendChild(resetButton);

    resetButton.classList.add("reset-button");
    resetButton.addEventListener("click", reset)
}

function checkGuess() {
    console.log("Checking guess");

    const guess = Number(guessField.value);
    console.log(`Guessed ${guess}`);
    guessHistory.push(guess);

    numGuesses ++;

    if (numGuesses > 10) {
        gameOver("lose")
    }

    previousGuesses.textContent = `${prevGuessesMsg} ${guessHistory.join(" ")}`;
    
    if (guess === randomNumber) {
        gameOver("win")
    } else if (guess > randomNumber) {
        rightOrWrong.textContent = "Wrong!";
        highOrLow.textContent = "Last guess was too high!"
    } else if (guess < randomNumber) {
        rightOrWrong.textContent = "Wrong!";
        highOrLow.textContent = "Last guess was too low!"
    }

    guessField.value = "";
}

guessSubmit.addEventListener("click",checkGuess);
