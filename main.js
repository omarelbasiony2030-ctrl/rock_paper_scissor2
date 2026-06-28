let userScore = 0;
let computerScore = 0;
let userHand;
let computerHand;
let roundResult;

const USER_OUTPUT = document.getElementById("user-scored");
const COMPUTER_OUTPUT = document.getElementById("computer-scored");

const ROCK = document.getElementById("rock");
const PAPER = document.getElementById("paper");
const SCISSORS = document.getElementById("scissors");

const RESULT = document.getElementById("result");
const SCORE_BOARD = document.getElementById("score-board");

function changeColor() {
  if (roundResult === "Win") {
    SCORE_BOARD.style.backgroundColor = "#008000"; 
  } else if (roundResult === "Lose") {
    SCORE_BOARD.style.backgroundColor = "#FF0000"; 
  } else {
    SCORE_BOARD.style.backgroundColor = "#4169E1"; 
  }
}


function computerChoice() {
  let randomnumber = Math.floor(Math.random() * 3);
  if (randomnumber == 0) {
    computerHand = "Rock";
  } else if (randomnumber == 1) {
    computerHand = "Paper";
  } else if (randomnumber == 2) {
    computerHand = "Scissors";
  }
}

ROCK.addEventListener("click", function () {
  userHand = "Rock";
  computerChoice();
  calculateResult();
  changeColor(); 
});

PAPER.addEventListener("click", function () {
  userHand = "Paper";
  computerChoice();
  calculateResult();
  changeColor();
});

SCISSORS.addEventListener("click", function () {
  userHand = "Scissors";
  computerChoice();
  calculateResult();
  changeColor();
});

function calculateResult() {
  if (
    (userHand == "Rock" && computerHand == "Scissors") ||
    (userHand == "Paper" && computerHand == "Rock") ||
    (userHand == "Scissors" && computerHand == "Paper")
  ) {
    userScore++;
    USER_OUTPUT.innerHTML = userScore;
    RESULT.innerHTML = userHand + "<sup>(user)</sup> Beats " + computerHand + "<sup>(comp)</sup>. You Win!";
    roundResult = "Win";
  } else if (
    (userHand == "Rock" && computerHand == "Paper") ||
    (userHand == "Paper" && computerHand == "Scissors") ||
    (userHand == "Scissors" && computerHand == "Rock")
  ) {
    computerScore++;
    COMPUTER_OUTPUT.innerHTML = computerScore;
    RESULT.innerHTML = computerHand + "<sup>(comp)</sup> Beats " + userHand + "<sup>(user)</sup>. You Lose!";
    roundResult = "Lose";
  } else {
    RESULT.innerHTML = "It was a draw! You both chose " + userHand;
    roundResult = "Draw";
  }
}