function getComputerChoice() {
    const options = ["Rock", "Paper", "Scissors"];
    const randomindex = Math.floor(Math.random() * options.length);
    return options[randomindex];
}

function getPlayerChoice() {
    prompt("Rock, Paper, or Scissors")
}
console.log(getComputerChoice())