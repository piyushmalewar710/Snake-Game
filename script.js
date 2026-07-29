const board = document.querySelector(".board");
const startButton = document.querySelector(".start-btn");
const againStartButton = document.querySelector(".againStart-btn");
const modal = document.querySelector(".modal");
const gameOver = document.querySelector(".again");

//information
const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const playScoreElement = document.querySelector('.play-score');
const timeElement = document.querySelector('#time');

const blockWidth = 30;
const blockHeight = 30;

const col = Math.floor(board.clientWidth / blockWidth);
const row = Math.floor(board.clientHeight / blockHeight);

let interval=null;
let timeInterval = null;

let highScore = (localStorage.getItem('highScore') || 0 );
let score=0;
let time='00-00';
const blockArr = [];
//snake
let snake = [
  {x : 3 , y : 3},
]
//direction
let direction = 'down';
//food
let food = {
  x : Math.floor(Math.random()*row),
  y : Math.floor(Math.random()*col),
}

for(let i=0;i<row;i++){
  for(let j=0;j<col;j++){
    const block = document.createElement("div");
    block.classList.add('block');
    board.appendChild(block);
    // block.innerText = `(${i},${j})` ;
    blockArr[`(${i},${j})`] = block;
  }
}

function showHighScore(){
  highScoreElement.innerText = highScore;
}

function render(){
  let head = null;

  blockArr[`(${food.x},${food.y})`].classList.add('food');

  if(direction=='right'){
    head = {
      x : snake[0].x,
      y : snake[0].y+1
    }
  }
  else if(direction == 'left'){
    head = {
      x : snake[0].x,
      y : snake[0].y-1
    }
  }
  else if(direction == 'down'){
    head = {
      x : snake[0].x+1,
      y : snake[0].y
    }
  }
  else if(direction == 'up'){
    head = {
      x : snake[0].x-1,
      y : snake[0].y
    }
  }
  /*game over*/
  if(head.x < 0 || head.y < 0 || head.x >= row || head.y >= col){
    // alert('game over');
    playScoreElement.innerText = score;
    if(score > highScore){
      localStorage.setItem('highScore',score);
      highScore=score;
    }
    score=0;
    scoreElement.innerText = score;
    clearInterval(interval);
    gameOver.style.display = 'flex';
    return;
  }

  //food consume logic
  if(head.x == food.x && head.y==food.y){
    score+=1;
    scoreElement.innerText = score;
    snake.push(head);
    blockArr[`(${food.x},${food.y})`].classList.remove('food');
    food = {
    x : Math.floor(Math.random()*row),
    y : Math.floor(Math.random()*col),
    }
    blockArr[`(${food.x},${food.y})`].classList.add('food');
  }

  snake.forEach((segment)=>{
    blockArr[`(${segment.x},${segment.y})`].classList.remove('fill');
  })
  snake.unshift(head);
  snake.pop();
  snake.forEach((segment)=>{
    blockArr[`(${segment.x},${segment.y})`].classList.add('fill');
  })
}


startButton.addEventListener('click',()=>{
  showHighScore()
  modal.style.display = 'none' ;
  interval = setInterval(()=>{
    render();
  },300)
  timeInterval = setInterval(()=>{
  let [min,sec] = time.split("-").map(Number);
  if(sec==59){
    min+=1
    sec=0
  }
  else{
    sec+=1
  }
  time=`${min}-${sec}`
  timeElement.innerText = time;
  },1000)
})
againStartButton.addEventListener('click',restartGame);

function restartGame(){
  showHighScore()
  blockArr[`(${food.x},${food.y})`].classList.remove('food');
    snake.forEach((segment)=>{
      blockArr[`(${segment.x},${segment.y})`].classList.remove('fill');
    })
  gameOver.style.display = 'none' ;
  snake = [
    {x : 3 , y : 3},
  ]
  food = {
    x : Math.floor(Math.random()*row),
    y : Math.floor(Math.random()*col),
  }
  direction = 'down';
  interval = setInterval(()=>{
    render();
  },300)
}


window.addEventListener('keydown',(evt)=>{
  // console.log(evt.key);
  if(evt.key == 'ArrowDown'){
    direction = 'down';
  }
  else if(evt.key == 'ArrowUp'){
    direction = 'up';
  }
  else if(evt.key == 'ArrowLeft'){
    direction = 'left';
  }
  else if(evt.key == 'ArrowRight'){
    direction = 'right';
  }
})