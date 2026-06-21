let playerO="O";
let playerX="X";
let oScore = 0;
let xScore = 0;
let currPlayer=playerO;

let gameBoard=["","","","","","","","",""];

let gameCells;
let winningConditions=[
    [0, 1, 2],//horizontal row 1
    [3, 4, 5],//horizontal row 2
    [6, 7, 8], //horizontal row 3
    [0, 3, 6], //vertical column 1
    [1, 4, 7],//vertical column 2
    [2, 5, 8],//vertical column 3
    [0, 4, 8],//diagonal
    [2, 4, 6]// anti-diagonal
];
let gameOver=false;
let restartGameButton;

window.onload=function(){
    document.getElementById("player-turn").innerText =
    "Current Turn: " + currPlayer;
document.getElementById("reset-score-button").addEventListener("click", resetScores);
    gameCells=document.getElementsByClassName("game-cell");
    for (let cell of gameCells){
        cell.addEventListener("click",placeCell);
    }
    restartGameButton=document.getElementById("game-restart-button");
    restartGameButton.addEventListener("click",restartGame);
}
function placeCell(){
    if(gameOver){
        return;
    }
    const index=parseInt(this.getAttribute("data-cell-index"));
    if(gameBoard[index]!= ""){
        return;
    }


    this.innerText=currPlayer;
    
    gameBoard[index]=currPlayer;
    //change players
    checkWinner();
    if(!gameOver){
    currPlayer=(currPlayer==playerO)?playerX:playerO;
    document.getElementById("player-turn").innerText =
    "Current Turn: " + currPlayer;}
    
}
function checkWinner(){
    
    for (let winCondition of winningConditions){
        let a=gameBoard[winCondition[0]];
        let b=gameBoard[winCondition[1]];
        let c=gameBoard[winCondition[2]];
       
        if(a==b && b==c && a!= ""){
             document.getElementById("winner-message").innerText = a + " Wins!";
            if(a === playerO){
                oScore++;
                document.getElementById("o-score").innerText = oScore;
                }
            else{
                xScore++;
                document.getElementById("x-score").innerText = xScore;
                }
            //updating styling for winner
            for(let i=0;i<gameBoard.length;i++){
                if(winCondition.includes(i)){
                gameCells[i].classList.add("winning-game-cell");
            }
        }
        gameOver=true;
        return;
        }
    }
    if(!gameBoard.includes("")){
    document.getElementById("winner-message").innerText =
        "Match Draw!";
    gameOver = true;
}


}
function restartGame(){
    document.getElementById("winner-message").innerText = "";
    gameOver=false;
    currPlayer = playerO;

    document.getElementById("player-turn").innerText ="Current Turn: " + currPlayer;
    gameBoard=["","","","","","","","",""];
    for(let cell of gameCells){
        cell.innerText="";
        cell.classList.remove("winning-game-cell");
    }

}
function resetScores(){

    oScore = 0;
    xScore = 0;

    document.getElementById("o-score").innerText = 0;
    document.getElementById("x-score").innerText = 0;
}