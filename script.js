const getROCK = document.querySelector('#rock');
const getPAPER = document.querySelector('#paper');
const getSCISSORS = document.querySelector('#scissors');
const showHumanScore = document.querySelector('#humanScore');
const showComputerScore = document.querySelector('#computerScore');
const showGameStatus = document.querySelector('#showGameStatus');

function getComputerChoice() 
{
    let temp = Math.floor(Math.random() * 3);
    if (temp == 0)
        return 'ROCK';
    else if (temp == 1)
        return 'PAPER';
    else 
        return 'SCISSORS';
}

let humanScore = 0 , computerScore = 0;

function playRound(tempC , tempH)
{    
    if (tempH == tempC)
    {
        showGameStatus.textContent = `平局！双方都是${tempH}`;
        return;
    }
    else if (tempH == 'ROCK')
        switch (tempC)
        {
            case "PAPER":
                showGameStatus.textContent = `你输了!${tempH}被${tempC}打败`;
                computerScore++;
                break;
            case "SCISSORS":
                showGameStatus.textContent = `你赢了!${tempH}打败了${tempC}`;
                humanScore++;
                break;
        }
    else if (tempH == 'PAPER')
        switch (tempC)
        {
            case "SCISSORS":
                showGameStatus.textContent = `你输了!${tempH}被${tempC}打败`;
                computerScore++;
                break;
            case "ROCK":
                showGameStatus.textContent = `你赢了!${tempH}打败了${tempC}`;
                humanScore++;
                break;
        }
    else if (tempH == 'SCISSORS')
        switch (tempC)
        {
            case "ROCK":
                showGameStatus.textContent = `你输了!${tempH}被${tempC}打败`;
                computerScore++;
                break;
            case "PAPER":
                showGameStatus.textContent = `你赢了!${tempH}打败了${tempC}`;
                humanScore++;
                break;
        }
}

function checkGameEnd ()
{
    if (computerScore == 5){
        showGameStatus.textContent = `电脑赢了游戏`;
        computerScore = 0;
        humanScore = 0;
        showHumanScore.textContent = `你的分数(${humanScore})`;
        showComputerScore.textContent = `电脑分数(${computerScore})`;
    }

    else if (humanScore == 5){
        showGameStatus.textContent = `你赢了游戏`;
        computerScore = 0;
        humanScore = 0;
        showHumanScore.textContent = `你的分数(${humanScore})`;
        showComputerScore.textContent = `电脑分数(${computerScore})`;
    }
}

getROCK.addEventListener('click', () => {
    playRound(getComputerChoice() , 'ROCK');
    showHumanScore.textContent = `你的分数(${humanScore})`;
    showComputerScore.textContent = `电脑分数(${computerScore})`;
    checkGameEnd();
})

getPAPER.addEventListener('click', () => {
    playRound(getComputerChoice() , 'PAPER');
    showHumanScore.textContent = `你的分数(${humanScore})`;
    showComputerScore.textContent = `电脑分数(${computerScore})`;
    checkGameEnd();
})

getSCISSORS.addEventListener('click', () => {
    playRound(getComputerChoice() , 'SCISSORS');
    showHumanScore.textContent = `你的分数(${humanScore})`;
    showComputerScore.textContent = `电脑分数(${computerScore})`;
    checkGameEnd();
})

