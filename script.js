
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

//to access the msg
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");

const comScorePara = document.querySelector("#comp-score");


const genCompChoice = () => {
//rock, paper, scissores
const options = ["rock", "paper", "scissors"];
//random generate a random number 
// .floor removes a decimal 
// to get the number between  0 to 9 we multiply it with 10 so it reduced 1 and gives the number in that range
const randomIndx = Math.floor(Math.random() * 3);
return options[randomIndx];
};

const drawGame = () =>{
   
    msg.innerText = "game was dropped, tryyy againnn";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
    
        userScore++;
            userScorePara.innerText = userScore;
        msg.innerText = `you winn! `;
    
    } else{
        compScore++;
        comScorePara.innerText = compScore;
        
        msg.innerText = `you loseee.`;

        }
};

const playGame = (userChoice) => {
console.log("USEr choice", userChoice);
//generate computer choice
const compChoice = genCompChoice();
console.log("comp choice = ", compChoice);

if(userChoice === compChoice){
drawGame();
} else {
    let userWin = true;
    if(userChoice ==="rock"){
//scissors, paper
  userWin =  compChoice === "paper" ? false : true;
} else if (userChoice ==="paper"){
    //rock , scissors
    userWin =  compChoice ==="scissor" ? false :true
} else {
    //rock, paper
   userWin =  compChoice ==="rock" ?  false: true;
}
showWinner(userWin, userChoice, compChoice);    
}

};


choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice =  choice.getAttribute("id");
                
playGame(userChoice);
});
});



















