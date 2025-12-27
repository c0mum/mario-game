const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const scoreElement = document.getElementById('score');
const gameOverScreen = document.getElementById('gameOver');
const finalScore = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

let isJumping = false;
let score = 0;
let pipePassed = false;
let loop;
let gameRunning = false;

const isMobile = window.matchMedia('(pointer: coarse)').matches;

const jumpHeight = isMobile ? 180 : 120;
const upTime = isMobile ? 200 : 200;
const airTime = isMobile ? 250 : 0;
const downTime = isMobile ? 350 : 300;

const hitHeight = isMobile ? 120 : 80;

const jump = () => {
  if (!gameRunning || isJumping) return;

  isJumping = true;

  mario.style.transition = `bottom ${upTime}ms ease-out`;
  mario.style.bottom = `${jumpHeight}px`;

  setTimeout(() => {
    mario.style.transition = `bottom ${downTime}ms ease-in`;
    mario.style.bottom = '0px';
  }, upTime + airTime);

  setTimeout(() => {
    isJumping = false;
  }, upTime + airTime + downTime);
};

const gameLoop = () => {
  const pipePosition = pipe.offsetLeft;
  const marioPosition = Number(
    window.getComputedStyle(mario).bottom.replace('px', '')
  );

  if (pipePosition < 0 && !pipePassed) {
    score++;
    scoreElement.innerText = score;
    pipePassed = true;
  }

  if (pipePosition > 150) pipePassed = false;

  if (
    pipePosition <= 110 &&
    pipePosition > 0 &&
    marioPosition < hitHeight
  ) {
    gameRunning = false;

    pipe.style.animation = 'none';
    pipe.style.left = `${pipePosition}px`;

    mario.style.transition = '';
    mario.style.bottom = `${marioPosition}px`;

    mario.src = './img/game-over.png';
    mario.style.width = '75px';
    mario.style.marginLeft = '50px';

    finalScore.innerText = score;
    gameOverScreen.style.display = 'block';

    clearInterval(loop);
  }
};

const startGame = () => {
  score = 0;
  pipePassed = false;
  isJumping = false;
  gameRunning = true;

  scoreElement.innerText = 0;
  gameOverScreen.style.display = 'none';

  mario.src = './img/mario.gif';
  mario.style.width = '150px';
  mario.style.bottom = '0px';
  mario.style.marginLeft = '0px';
  mario.style.transition = '';

  pipe.style.left = '';
  pipe.style.animation = 'pipe-animation 1.5s infinite linear';

  clearInterval(loop);
  loop = setInterval(gameLoop, 16);
};

document.addEventListener('pointerdown', () => jump());
document.addEventListener('keydown', e => e.code === 'Space' && jump());

restartBtn.addEventListener('click', startGame);

startGame();
