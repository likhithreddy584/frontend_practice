const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// UI Elements
const scoreEl = document.getElementById('score');
const finalScoreEl = document.getElementById('final-score');
const startText = document.getElementById('start-text');
const gameOverScreen = document.getElementById('game-over');

// Game State
let animationId;
let gameRunning = false;
let score = 0;
let difficultyMultiplier = 1;

// Player Settings
const player = {
    x: canvas.width / 2 - 15,
    y: canvas.height - 50,
    w: 30,
    h: 30,
    color: '#e74c3c', // Red
    speed: 7,
    dx: 0 // Horizontal velocity
};

// Enemy Settings
let enemies = [];
let spawnTimer = 0;

// Input Handling
let rightPressed = false;
let leftPressed = false;

document.addEventListener('keydown', (e) => {
    if (e.key === 'Right' || e.key === 'ArrowRight') rightPressed = true;
    if (e.key === 'Left' || e.key === 'ArrowLeft') leftPressed = true;
    
    // Start/Restart logic
    if (e.code === 'Space') {
        if (!gameRunning) {
            initGame();
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'Right' || e.key === 'ArrowRight') rightPressed = false;
    if (e.key === 'Left' || e.key === 'ArrowLeft') leftPressed = false;
});

// Helper: Random Integer
function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// Reset Game
function initGame() {
    gameRunning = true;
    score = 0;
    difficultyMultiplier = 1;
    enemies = [];
    spawnTimer = 0;
    
    // UI Updates
    scoreEl.textContent = 0;
    startText.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    
    // Start Loop
    cancelAnimationFrame(animationId);
    loop();
}

// Main Game Loop
function loop() {
    if (!gameRunning) return;

    // Clear Canvas
    ctx.fillStyle = '#2c3e50';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    update();
    draw();

    animationId = requestAnimationFrame(loop);
}

function update() {
    // 1. Move Player
    if (rightPressed && player.x + player.w < canvas.width) {
        player.x += player.speed;
    }
    if (leftPressed && player.x > 0) {
        player.x -= player.speed;
    }

    // 2. Spawn Enemies
    // Spawns faster as score increases
    spawnTimer++;
    if (spawnTimer > (60 - Math.min(score, 40))) { 
        enemies.push({
            x: random(0, canvas.width - 40),
            y: -40,
            w: random(20, 50),
            h: random(20, 40),
            speed: random(3, 6) + (score * 0.05), // Get faster over time
            color: '#3498db' // Blue
        });
        spawnTimer = 0;
    }

    // 3. Move & Filter Enemies
    enemies.forEach((enemy, index) => {
        enemy.y += enemy.speed;

        // Collision Detection (AABB)
        if (
            player.x < enemy.x + enemy.w &&
            player.x + player.w > enemy.x &&
            player.y < enemy.y + enemy.h &&
            player.h + player.y > enemy.y
        ) {
            endGame();
        }

        // Remove if off screen and add score
        if (enemy.y > canvas.height) {
            enemies.splice(index, 1);
            score++;
            scoreEl.textContent = score;
        }
    });
}

function draw() {
    // Draw Player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.w, player.h);

    // Draw Enemies
    enemies.forEach(enemy => {
        ctx.fillStyle = enemy.color;
        ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
    });
}

function endGame() {
    gameRunning = false;
    finalScoreEl.textContent = score;
    gameOverScreen.classList.remove('hidden');
}