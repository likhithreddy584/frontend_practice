const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');

// --- Game Constants ---
const TILE_SIZE = 20; // Size of one grid square
// Calculate grid dimensions based on canvas size
const COLS = canvas.width / TILE_SIZE; 
const ROWS = canvas.height / TILE_SIZE;
const GAME_SPEED = 100; // Lower is faster (milliseconds per tick)

// --- Game State Variables ---
let gameRunning = false;
let score = 0;
let gameLoopInterval;

// The snake is an array of coordinates: [{x:10, y:10}, {x:9, y:10}, ...]
let snake = []; 
let food = {}; 

// Direction: {x: 0, y: -1} means moving UP.
let dx = 0;
let dy = 0;
// We buffer the next direction input to prevent rapid double-turns
// that cause the snake to eat itself instantly.
let nextDx = 0;
let nextDy = 0;

// --- Input Handling ---
document.addEventListener('keydown', handleKeyPress);

function handleKeyPress(e) {
    // Start game on first keypress
    if (!gameRunning && startScreen.classList.contains('hidden') === false) {
        startGame();
    }

    const key = e.key;
    
    // Prevent reversing: if going UP (dy === -1), cannot go DOWN (key 'ArrowDown')
    // Arrow Up / W
    if ((key === 'ArrowUp' || key === 'w') && dy === 0) {
        nextDx = 0; nextDy = -1;
    }
    // Arrow Down / S
    else if ((key === 'ArrowDown' || key === 's') && dy === 0) {
        nextDx = 0; nextDy = 1;
    }
    // Arrow Left / A
    else if ((key === 'ArrowLeft' || key === 'a') && dx === 0) {
        nextDx = -1; nextDy = 0;
    }
    // Arrow Right / D
    else if ((key === 'ArrowRight' || key === 'd') && dx === 0) {
        nextDx = 1; nextDy = 0;
    }
}

// --- Game Logic ---

function startGame() {
    gameRunning = true;
    score = 0;
    scoreEl.textContent = score;
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');

    // Initialize Snake (start in middle, length 3)
    const midX = Math.floor(COLS / 2);
    const midY = Math.floor(ROWS / 2);
    snake = [
        {x: midX, y: midY},
        {x: midX - 1, y: midY},
        {x: midX - 2, y: midY}
    ];

    // Initial direction (moving right)
    dx = 1; dy = 0;
    nextDx = 1; nextDy = 0;

    placeFood();

    clearInterval(gameLoopInterval);
    gameLoopInterval = setInterval(gameLoop, GAME_SPEED);
}

function gameLoop() {
    update();
    draw();
}

function update() {
    // Apply buffered input direction
    dx = nextDx;
    dy = nextDy;

    // Calculate new head position
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // --- Collision Detection ---

    // 1. Wall Collision
    if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) {
        endGame();
        return;
    }

    // 2. Self Collision (check if head hits any body part)
    // We start loop from index 1 because index 0 is the head itself
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            endGame();
            return;
        }
    }

    // --- Movement ---
    // Add new head to the beginning of the array
    snake.unshift(head);

    // --- Eating Food ---
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreEl.textContent = score;
        // Don't remove tail, so snake grows
        placeFood();
    } else {
        // Remove tail to maintain length if didn't eat
        snake.pop();
    }
}

// --- Rendering ---
function draw() {
    // Clear canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Food
    ctx.fillStyle = '#e74c3c'; // Red food
    // We add 1px padding (TILE_SIZE - 2) to make grid visible
    ctx.fillRect(food.x * TILE_SIZE + 1, food.y * TILE_SIZE + 1, TILE_SIZE - 2, TILE_SIZE - 2);

    // Draw Snake
    ctx.fillStyle = '#2ecc71'; // Green snake
    snake.forEach((segment, index) => {
        // Make head slightly different color optionally
        if(index === 0) ctx.fillStyle = '#27ae60'; else ctx.fillStyle = '#2ecc71';
        
        ctx.fillRect(segment.x * TILE_SIZE + 1, segment.y * TILE_SIZE + 1, TILE_SIZE - 2, TILE_SIZE - 2);
    });
}

// Place food randomly, but not inside the snake body
function placeFood() {
    let validPosition = false;
    while (!validPosition) {
        // Generate random grid coordinates
        food = {
            x: Math.floor(Math.random() * COLS),
            y: Math.floor(Math.random() * ROWS)
        };

        // Check if this position overlaps with snake body
        validPosition = true;
        for (let segment of snake) {
            if (food.x === segment.x && food.y === segment.y) {
                validPosition = false;
                break;
            }
        }
    }
}

function endGame() {
    gameRunning = false;
    clearInterval(gameLoopInterval);
    gameOverScreen.classList.remove('hidden');
}

// Exposed for the "Play Again" button in HTML
window.resetGame = function() {
    startGame();
}

// Initial draw to show blank screen before start
draw();