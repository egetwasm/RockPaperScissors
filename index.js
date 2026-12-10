function getComputerChoice() {
    const options = ["Rock", "Paper", "Scissors"];
    const randomindex = Math.floor(Math.random() * options.length);
    return options[randomindex];
}

function getPlayerChoice(choice) {
    const options = ["Rock", "Paper", "Scissors"];
    if (options.includes(choice)) {
        return choice;
    }
}

function playGame(buttonValue) {
    const playerChoice = getPlayerChoice(buttonValue);
    const computerChoice = getComputerChoice();
    let playerScore = 0;
    let computerScore = 0;

    console.log("Player chose:" , playerChoice)
    console.log("CPU chose:", computerChoice)

    function playRound(playerChoice, computerChoice) {
        if (playerChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (
            (playerChoice === "Rock" && computerChoice === "Scissors") ||
            (playerChoice === "Paper" && computerChoice === "Rock") ||
            (playerChoice === "Scissors" && computerChoice === "Paper")
        ) {
            playerScore++;
            console.log("You win!");
        } else {
            computerScore++;
            console.log("CPU wins!")
        }
        console.log(`Score — Player: ${playerScore} | CPU: ${computerScore}`);
    }

    playRound(playerChoice, computerChoice);
}
