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
    return null;
}

function playGame(buttonValue) {
    const playerChoice = getPlayerChoice(buttonValue);
    const computerChoice = getComputerChoice();

    console.log("Player chose:" , playerChoice)
    console.log("CPU chose:", computerChoice)
}