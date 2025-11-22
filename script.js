const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');
const restartButton = document.querySelector('.btn-restart');  
const scoreElement = document.querySelector('#score-value'); 
const highScoreElement = document.querySelector('#high-score');
const timeElement = document.querySelector('#time');
const blockHeight = 30;
const blockWidth = 30;

let highScore = localStorage.getItem('highScore') || 0;
let score = 0;
let time = `00-00`;

highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervalId = null;
let timerIntervalId = null;
let food = {x:Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)};   

const blocks = [];  
let snake = [{
    x:8,y:11
}]
let direction = "left"

for(let row = 0; row < rows; row++){
    for(let col =0; col<cols; col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render(){
      let head = null
       
      blocks[`${food.x}-${food.y}`].classList.add('food');

    if(direction === "left"){
        head = {x: snake[0].x, y:snake[0].y-1}
    }else if(direction === "right"){
        head = {x: snake[0].x, y:snake[0].y+1}
    }else if(direction === "up"){
        head = {x: snake[0].x-1, y:snake[0].y}
    }   else if(direction === "down"){
        head = {x: snake[0].x+1, y:snake[0].y}
    }

    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
        clearInterval(intervalId);
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
    }

    if(head.x === food.x && head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = {
            x:Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)
        }
        blocks[`${food.x}-${food.y}`].classList.add('food');

        snake.unshift(head);
        score += 10;
        scoreElement.innerText = score;

        if(score > highScore){
            highScore = score;
            localStorage.setItem('highScore',highScore.toString());
        }
        
    }
    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    })
    snake.unshift(head);
    snake.pop();
    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    })
}

//intervalId = setInterval(()=>{
  //  render();
//},400);
startButton.addEventListener('click',()=>{
    modal.style.display = 'none';
    intervalId = setInterval(()=>{
        render();
    },100);
    timerIntervalId = setInterval(()=>{
        let [mins,secs] = time.split('-').map(Number);
        if(secs === 59){
            mins += 1;
            secs = 0;
        }else{
            secs += 1;
        }   
        time = `${mins}-${secs}`
        timeElement.innerText = time;
    },1000);
});
restartButton.addEventListener('click',restartGame);
function restartGame(){
    blocks[`${food.x}-${food.y}`].classList.remove('food');
   
    score = 0;
    time = `00-00`;

    scoreElement.innerText = score;
    timeElement.innerText = time;       
    highScoreElement.innerText = highScore;

    modal.style.display = 'none'
    snake = [{x:8,y:11}];
    
    food = {x:Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)};
    direction = "left"

    render();
    intervalId = setInterval(()=>{
        render();
    },100);
}
addEventListener('keydown',(e)=>{
   if(e.key === "ArrowLeft"){
        direction = "left"
    }else if(e.key === "ArrowRight"){
        direction = "right"
    }else if(e.key === "ArrowUp"){
        direction = "up"
    }else if(e.key === "ArrowDown"){
        direction = "down"
    }
})