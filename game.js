const bird = document.getElementById('bird');
const gameContainer = document.getElementById('game-container');
const scoreElement = document.getElementById('score');
const messageElement = document.getElementById('message');

let birdY = window.innerHeight / 2;
let velocity = 0;
let gravity = 0.5;
let jump = -8;
let score = 0;
let gameStarted = false;
let pipes = [];

function createPipe() {
    const gap = 200;
    const minHeight = 50;
    const maxHeight = window.innerHeight - gap - minHeight;
    const pipeHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;

    const pipeTop = document.createElement('div');
    pipeTop.classList.add('pipe');
    pipeTop.style.height = pipeHeight + 'px';
    pipeTop.style.top = '0';
    pipeTop.style.left = window.innerWidth + 'px';

    const pipeBottom = document.createElement('div');
    pipeBottom.classList.add('pipe');
    pipeBottom.style.height = (window.innerHeight - pipeHeight - gap) + 'px';
    pipeBottom.style.bottom = '0';
    pipeBottom.style.left = window.innerWidth + 'px';

    gameContainer.appendChild(pipeTop);
    gameContainer.appendChild(pipeBottom);

    pipes.push({ top: pipeTop, bottom: pipeBottom, x: window.innerWidth, passed: false });
}

function update() {
    if (!gameStarted) return;

    velocity += gravity;
    birdY += velocity;
    bird.style.top = birdY + 'px';

    if (birdY < 0 || birdY > window.innerHeight - 50) {
        gameOver();
    }

    pipes.forEach((pipe, index) => {
        pipe.x -= 3;
        pipe.top.style.left = pipe.x + 'px';
        pipe.bottom.style.left = pipe.x + 'px';

        // Collision detection
        if (
            pipe.x < 100 && pipe.x > 0 &&
            (birdY < parseInt(pipe.top.style.height) || birdY + 40 > window.innerHeight - parseInt(pipe.bottom.style.height))
        ) {
            gameOver();
        }

        // Score update
        if (pipe.x < 50 && !pipe.passed) {
            score++;
            scoreElement.innerText = `Score: ${score}`;
            pipe.passed = true;
        }

        // Remove off-screen pipes
        if (pipe.x < -60) {
            gameContainer.removeChild(pipe.top);
            gameContainer.removeChild(pipe.bottom);
            pipes.splice(index, 1);
        }
    });

    if (pipes.length === 0 || pipes[pipes.length - 1].x < window.innerWidth - 300) {
        createPipe();
    }

    requestAnimationFrame(update);
}

function gameOver() {
    gameStarted = false;
    messageElement.innerText = "GAME OVER! Click to Restart";
    messageElement.style.display = 'block';
}

function resetGame() {
    birdY = window.innerHeight / 2;
    velocity = 0;
    score = 0;
    scoreElement.innerText = "Score: 0";
    pipes.forEach(pipe => {
        gameContainer.removeChild(pipe.top);
        gameContainer.removeChild(pipe.bottom);
    });
    pipes = [];
    gameStarted = true;
    messageElement.style.display = 'none';
    update();
}

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        if (!gameStarted) {
            resetGame();
        } else {
            velocity = jump;
        }
    }
});

window.addEventListener('mousedown', () => {
    if (!gameStarted) {
        resetGame();
    } else {
        velocity = jump;
    }
});
