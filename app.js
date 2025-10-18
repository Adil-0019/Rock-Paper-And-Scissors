let userScore = 0;
let compouterScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")

const userScorePara = document.querySelector("#user-score")
const computerScore = document.querySelector("#computer-score")


const drawGame = ()=>{
    msg.innerText = "Game Was Draw !!! Play Again"
    msg.style.backgroundColor = "#081b31"
}

const showWinner = (userWin,userChoice,compouterChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore
        msg.innerText = `You Win... Your ${userChoice} beats ${compouterChoice}`
        msg.style.backgroundColor = "green"
    }
    else{
        compouterScore++
        computerScore.innerText = compouterScore
        msg.innerText = `You Lost ${compouterChoice} beats your ${userChoice}`
        msg.style.backgroundColor = "red"
        
    }
}

const genComputerChoice = ()=>{
    const options =["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() *3)
    return options[randIdx]
}

const playGame = (userChoice)=>{
    const compouterChoice  = genComputerChoice();
    if(userChoice === compouterChoice){
        drawGame();
    } else{
        let userWin = true;
        if(userChoice == "rock"){
            userWin = compouterChoice == "Paper" ? false: true;
        }
        else if (userChoice === "paper"){
            userWin = compouterChoice === "Scissors" ? false:true;
        }
        else{
            userWin = compouterChoice === "rock" ? false: true;
        }
        showWinner(userWin,userChoice,compouterChoice)
    }
}

choices.forEach((choice)=>{ 
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id")
        playGame(userChoice)
    })
})
