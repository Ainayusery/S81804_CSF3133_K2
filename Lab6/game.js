
/* Global variables */
let wins = 0;
let losses = 0;
let draws = 0;

let results = [];
let gameStarted = false;

/* Start Game */
function startGame() {

    let name = document.getElementById("playerName").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;

    document.getElementById("welcome").innerHTML =
        "Welcome, " + name + "!";

    document.getElementById("startTime").innerHTML =
        "Game started on: " + new Date();

}

/* Get random computer choice */
function getComputerChoice() {

    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}

/* Play one round */
function playRound(playerChoice) {

    if (gameStarted === false) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();

    let result;

    // Decide the winner
    if (playerChoice === computerChoice) {

        result = "Draw";
        draws++;

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {

        result = "Win";
        wins++;

    } else {

        result = "Lose";
        losses++;

    }

    // Change player and computer images
    let imageFiles = {
        rock: "rock.jpg",
        paper: "paper.png",
        scissors: "scissors.jpg"
    };

    document.getElementById("playerImg").src =
        imageFiles[playerChoice];

    document.getElementById("computerImg").src =
        imageFiles[computerChoice];

    // Display result and change colour
    let resultElement = document.getElementById("result");

    resultElement.innerHTML =
        "You chose " + playerChoice +
        ". Computer chose " + computerChoice +
        ". You " + result + "!";

    if (result === "Win") {
        resultElement.style.color = "green";
    } else if (result === "Lose") {
        resultElement.style.color = "red";
    } else {
        resultElement.style.color = "grey";
    }

    // Update scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Store result in array
    results.push(result);

    // Add new row to history table
    let round = results.length;

    document.getElementById("historyBody").innerHTML +=
        "<tr>" +
        "<td>" + round + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td>" + result + "</td>" +
        "</tr>";

    // Clear previous summary
    document.getElementById("summary").innerHTML = "";

}

/* Show game summary */
function showSummary() {

    let totalWins = 0;

    // Count total wins using for loop
    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {
            totalWins++;
        }

    }

    let totalRounds = results.length;

    let percentage = 0;

    if (totalRounds > 0) {
        percentage = Math.round(
            (totalWins / totalRounds) * 100
        );
    }

    document.getElementById("summary").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + percentage + "%.";

}

/* Reset game */
function resetGame() {

    wins = 0;
    losses = 0;
    draws = 0;

    results = [];
    gameStarted = false;

    // Reset scoreboard
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Clear result and summary
    document.getElementById("result").innerHTML =
        "Result will appear here";

    document.getElementById("result").style.color = "black";

    document.getElementById("summary").innerHTML = "";

    // Clear history table
    document.getElementById("historyBody").innerHTML = "";

    // Reset images
    document.getElementById("playerImg").src = "rock.jpg";
    document.getElementById("computerImg").src = "rock.jpg";

    // Reset player information
    document.getElementById("playerName").value = "";
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";

}
