let userScore = 0 ;
let compScore = 0 ;
const uScore = document.querySelector("#userScore") ;
const cScore = document.querySelector("#compScore") ;

const msg = document.querySelector("#msg") ;

const choices = document.querySelectorAll(".choice") ;

const getCompChoice = ()=> {
    const options =  ["rock" , "paper" , "scissor"] ;
    const randIdx = Math.floor(Math.random()*3) ;
    return options[randIdx] ;
}

const drawGame = ()=> {
    msg.innerText = "Game was Draw! play again"; 
    msg.style.backgroundColor = "black" ;
}

const showWinner = (userWin , userChoice , compChoice) => {
    if(userWin){
        msg.style.backgroundColor = "green" ;
        msg.innerText = `You Win! your ${userChoice} beats ${compChoice}`; 
        userScore++;
        uScore.innerText = userScore ;
    }
    else{
        msg.style.backgroundColor = "red" ;
        msg.innerText = `You Loose! ${compChoice} beats your ${userChoice}`; 
        compScore++;
        cScore.innerText = compScore ;
    }
}

const playGame = (userChoice)=> {
    // generate comp choice 
    const compChoice = getCompChoice() ;

    if(userChoice === compChoice){
        drawGame() ;
    }
    else{
        let userWin = true ;
        if(userChoice === "rock"){
            // scisssor or paper
            userWin = compChoice === "paper" ? false : true ;
        }
        else if(userChoice === "paper"){
            // scissor or rock
            userWin = compChoice === "rock" ? true : false ;
        }
        else {
            //rock or paper
            userWin = compChoice === "rock" ? false : true ;
        }
        showWinner(userWin , userChoice , compChoice) ;
    }

    


}

choices.forEach( (choice) => {
    choice.addEventListener("click" , ()=> {
        const userChoice = choice.getAttribute("id") ;
        playGame(userChoice) ;
    })
})

