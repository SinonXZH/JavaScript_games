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

function getHumanChoice()
{
    return prompt('请输入石头，剪刀或布', 'Rock');
}

let humanScore = 0 , computerScore = 0;

function playRound(tempC , tempH)
{
    tempH = tempH.toUpperCase();
    
    if (tempH == tempC)
    {
        console.log(`平局！双方都是${tempH}`)
        return;
    }
    else if (tempH == 'ROCK')
        switch (tempC)
        {
            case "PAPER":
                console.log(`你输了${tempH}被${tempC}打败`);
                computerScore++;
                break;
            case "SCISSORS":
                console.log(`你赢了${tempH}打败了${tempC}`);
                humanScore++;
                break;
        }
    else if (tempH == 'PAPER')
        switch (tempC)
        {
            case "SCISSORS":
                console.log(`你输了${tempH}被${tempC}打败`);
                computerScore++;
                break;
            case "ROCK":
                console.log(`你赢了${tempH}打败了${tempC}`);
                humanScore++;
                break;
        }
    else if (tempH == 'SCISSORS')
        switch (tempC)
        {
            case "ROCK":
                console.log(`你输了${tempH}被${tempC}打败`);
                computerScore++;
                break;
            case "PAPER":
                console.log(`你赢了${tempH}打败了${tempC}`);
                humanScore++;
                break;
        }
}

function playGame(times)
{
    for(i=0;i<times;i++)
    {
        playRound(getComputerChoice() , getHumanChoice())
        console.log(`人类(${humanScore})  电脑(${computerScore})`)
    }

}

playGame(5);