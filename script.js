const choices = ["Rock", "Paper", "Scissors"];
const playerChoice = document.getElementById("player-choice");
const computerChoice = document.getElementById("computer-choice");
const resultDisplay = document.getElementById("result-display");
const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");
let playerScore = 0;
let computerScore = 0;

function playGame(playerChoose) {
    const computerChoose = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerChoose === computerChoose) {
        result = "IT'S A TIE!😅 Play again...";
    }
    else {
        switch (playerChoose) {
            case "Rock":
                result = (computerChoose === "Scissors") ? `YOU WON!😁 ${playerChoose} beats ${computerChoose}`
                    : `YOU LOSE!😒 ${computerChoose} beats ${playerChoose}`;
                break;
            case "Paper":
                result = (computerChoose === "Rock") ? `YOU WON!😁 ${playerChoose} beats ${computerChoose}`
                    : `YOU LOSE!😒 ${computerChoose} beats ${playerChoose}`;
                break;
            case "Scissors":
                result = (computerChoose === "Paper") ? `YOU WON!😁 ${playerChoose} beats ${computerChoose}`
                    : `YOU LOSE!😒 ${computerChoose} beats ${playerChoose}`;
                break;
        }
    }

    playerChoice.textContent = `${playerChoose}`;
    computerChoice.textContent = `${computerChoose}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greeText", "redText", "blueText");

    switch (result) {
        case `YOU WON!😁 ${playerChoose} beats ${computerChoose}`:
            resultDisplay.classList.add("greenText");
            playerScore++;
            playerScoreDisplay.textContent = playerScore;
            break;
        case `YOU LOSE!😒 ${computerChoose} beats ${playerChoose}`:
            resultDisplay.classList.add("redText");
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break;
        case "IT'S A TIE!😅 Play again...":
            resultDisplay.classList.add("blueText");
            break;
    }
}