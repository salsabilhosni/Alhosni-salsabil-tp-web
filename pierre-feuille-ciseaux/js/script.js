const choices = ["rock", "paper", "scissors"];
const maxRounds = 5;

const choiceLabels = {
  rock: "Rock",
  paper: "Paper",
  scissors: "Scissors"
};

let playerScore = 0;
let computerScore = 0;
let currentRound = 1;
let gameOver = false;

const playerScoreElement = document.getElementById("player-score");
const computerScoreElement = document.getElementById("computer-score");
const roundInfoElement = document.getElementById("round-info");
const playerChoiceElement = document.getElementById("player-choice");
const computerChoiceElement = document.getElementById("computer-choice");
const resultElement = document.getElementById("result");
const choiceButtons = document.querySelectorAll(".choice-button");
const playAgainButton = document.getElementById("play-again");

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getRoundResult(player, computer) {
  if (player === computer) return "draw";

  const playerWins =
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper");

  return playerWins ? "win" : "lose";
}

function updateScoreboard() {
  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;
  roundInfoElement.textContent = `Round ${currentRound} of ${maxRounds}`;
}

function playRound(playerChoice) {
  if (gameOver || !choices.includes(playerChoice)) return;

  const computerChoice = getComputerChoice();
  playerChoiceElement.textContent = `You chose: ${choiceLabels[playerChoice]}`;
  computerChoiceElement.textContent = `Computer chose: ${choiceLabels[computerChoice]}`;

  const outcome = getRoundResult(playerChoice, computerChoice);

  if (outcome === "win") {
    playerScore++;
    resultElement.textContent = "You win this round!";
  } else if (outcome === "lose") {
    computerScore++;
    resultElement.textContent = "You lose this round!";
  } else {
    resultElement.textContent = "It's a draw!";
  }

  if (currentRound === maxRounds) {
    gameOver = true;
    updateScoreboard();
    choiceButtons.forEach((button) => {
      button.disabled = true;
    });
    showFinalResult();
    return;
  }

  currentRound++;
  updateScoreboard();
}

function showFinalResult() {
  let finalMessage;

  if (playerScore > computerScore) {
    finalMessage = "🏆 You won the match!";
  } else if (playerScore < computerScore) {
    finalMessage = "The computer won the match!";
  } else {
    finalMessage = "It's a tie match!";
  }

  resultElement.textContent = finalMessage;
  playAgainButton.hidden = false;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  currentRound = 1;
  gameOver = false;

  playerChoiceElement.textContent = "You chose:";
  computerChoiceElement.textContent = "Computer chose:";
  resultElement.textContent = "";
  playAgainButton.hidden = true;

  choiceButtons.forEach((button) => {
    button.disabled = false;
  });

  updateScoreboard();
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
  });
});

playAgainButton.addEventListener("click", resetGame);

updateScoreboard();
