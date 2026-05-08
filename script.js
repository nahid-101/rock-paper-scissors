function getComputerChoice() {
    let randomChoice = String(Math.floor(Math.random() * 3));

    if (randomChoice == 0) {
          console.log("Computer Picked - rock");
          return "rock";
    } else if (randomChoice == 1) {
          console.log("Computer Picked - paper");
          return "paper";  
    } else {
          console.log("Computer Picked - scissors");
          return "scissors";
    }
}


function getHumanChoice(){
    let user = prompt("Type rock, paper or scissors");
    console.log(`You Picked - ${user}`);
    return user;
}



let humanScore = 0;
let computerScore = 0;



function playGame() {
     function playRound(humanChoice, computerChoice) {
    if (humanChoice == null) {
         console.log("It looks like you didn't enter anything! Please type a move to play.");
         console.log("")
         return;
    }
    humanChoice = humanChoice.toLowerCase();

   if (humanChoice == computerChoice) {
        console.log("It's a draw! You both chose the same thing.")
        console.log("")
   } else if (humanChoice == "rock" && computerChoice == "scissors") {
        console.log("You win! Rock beats Scissors!")
        console.log("")
        humanScore++;
   } else if (humanChoice == "scissors" && computerChoice == "rock") {
        console.log("You lose! Rock beats Scissors!")
        console.log("")
        computerScore++;
   } else if (humanChoice == "paper" && computerChoice == "rock") {
        console.log("You win! Paper beats Rock!")
        console.log("")
        humanScore++;
   } else if (humanChoice == "rock" && computerChoice == "paper") {
        console.log("You lose! Paper beats Rock!")
        console.log("")
        computerScore++;
   } else if (humanChoice == "paper" && computerChoice == "scissors") {
        console.log("You lose! Scissors beats Paper!")
        console.log("")
        computerScore++;
   } else if (humanChoice == "scissors" && computerChoice == "paper") {
        console.log("You win! Scissors beats Paper!")
        console.log("")
        humanScore++;
   } else {
         console.log(`"${humanChoice}" is not a valid move. Type rock, paper, or scissors instead!`);
         console.log("")
   }
}
     for (let i = 0; i <= 4; i++) {
          playRound(getHumanChoice(), getComputerChoice());
     }
}

playGame();

if (humanScore > computerScore) {
     console.log(`You won the game! Final score - You: ${humanScore} | Computer: ${computerScore}`)
} else if (humanScore < computerScore) {
     console.log(`You lost the game! Final score - You: ${humanScore} | Computer: ${computerScore}`)
} else if (humanScore == computerScore) {
     console.log(`It's a tie! Final score - You: ${humanScore} | Computer: ${computerScore}`)
}