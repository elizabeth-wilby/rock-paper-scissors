const messageEl = document.getElementById("message");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const roundResultEl = document.getElementById("round-result");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");

const choiceButtons = document.querySelectorAll(".choice");

let playerScore = 0;
let computerScore = 0;
function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
  }
  function getRoundResult(player, computer) {
    if (player === computer) {
      return "tie";
    }
  
    if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      return "win";
    }
  
    return "lose";
  }
  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const playerChoice = button.getAttribute("data-choice");
  
      const computerChoice = getComputerChoice();
  
      const result = getRoundResult(playerChoice, computerChoice);
  
      playerChoiceEl.textContent = playerChoice;
      computerChoiceEl.textContent = computerChoice;
  
      if (result === "tie") {
        roundResultEl.textContent = "It's a tie!";
        messageEl.textContent = "You both chose the same. Try again.";
      } else if (result === "win") {
        roundResultEl.textContent = "You win!";
        messageEl.textContent = "You're killing it!";
        playerScore++;
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
      } else {
        roundResultEl.textContent = "You lose!";
        messageEl.textContent = "Yikes, lost again!";
        computerScore++;
      }
  
      playerScoreEl.textContent = playerScore;
      computerScoreEl.textContent = computerScore;
    });
  });
  