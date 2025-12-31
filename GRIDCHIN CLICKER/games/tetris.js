class TetrisGame {
    static canvas = null;
    static ctx = null;
    static gridSize = 20;
    static gridWidth = 10;
    static gridHeight = 20;
    static currentPiece = null;
    static nextPiece = null;
    static grid = [];
    static score = 0;
    static linesCleared = 0;
    static level = 1;
    static gameActive = false;
    static gameLoop = null;
    static dropSpeed = 1000;
    static lastDropTime = 0;
    static keys = {};
    static touchControls = {};
    static controlInterval = null;
    static entryFee = 100;
    static targetLines = 3;
    static lineReward = 10000;

    static pieces = [
        {
            shape: [
                [1, 1, 1, 1]
            ],
            color: '#00f5ff'
        },
        {
            shape: [
                [1, 1],
                [1, 1]
            ],
            color: '#ffff00'
        },
        {
            shape: [
                [0, 1, 0],
                [1, 1, 1]
            ],
            color: '#aa00ff'
        },
        {
            shape: [
                [1, 1, 0],
                [0, 1, 1]
            ],
            color: '#00ff00'
        },
        {
            shape: [
                [0, 1, 1],
                [1, 1, 0]
            ],
            color: '#ff0000'
        },
        {
            shape: [
                [1, 0, 0],
                [1, 1, 1]
            ],
            color: '#ffa500'
        },
        {
            shape: [
                [0, 0, 1],
                [1, 1, 1]
            ],
            color: '#0000ff'
        }
    ];

    static init() {
        this.setupCanvas();
        this.setupEventListeners();
        this.updateDisplay();
    }

    static render(container) {
        container.innerHTML = `
            <div class="tetris-game-container">
                <div class="tetris-game-header">
                    <div class="game-info">
                        <div class="info-item">
                            <span class="info-label">Собрано линий:</span>
                            <span class="info-value" id="linesCount">0/3</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Награда:</span>
                            <span class="info-value" id="rewardAmount">0</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Уровень:</span>
                            <span class="info-value" id="levelCount">1</span>
                        </div>
                    </div>
                    
                    <div class="game-rules">
                        <p>🎯 Цель: собрать 3 линии для награды 10000 коинов</p>
                        <p>💵 Вход: 100 коинов + 1 фишка</p>
                        <p>🎮 Управление: стрелки, поворот - стрелка вверх</p>
                    </div>
                </div>
                
                <div class="tetris-game-main">
                    <div class="game-area">
                        <div class="next-piece-container">
                            <h3>Следующая:</h3>
                            <canvas id="nextPieceCanvas" width="100" height="100"></canvas>
                        </div>
                        
                        <div class="main-canvas-container">
                            <canvas id="tetrisCanvas" width="200" height="400"></canvas>
                            <div class="game-overlay" id="gameOverlay">
                                <div class="overlay-content">
                                    <h2 id="overlayTitle">Тетрис</h2>
                                    <p id="overlayText">Собери 3 линии и получи 10000 коинов!</p>
                                    <button class="start-btn" id="startBtn">Начать игру (100 коинов + 1 фишка)</button>
                                </div>
                            </div>
                        </div>
                        
                        <div class="score-container">
                            <h3>Счет:</h3>
                            <div class="score-value" id="scoreValue">0</div>
                        </div>
                    </div>
                    
                    <div class="game-controls">
                        <div class="control-row">
                            <button class="control-btn rotate-btn" id="rotateBtn">
                                <i class="fas fa-redo"></i>
                                Поворот
                            </button>
                        </div>
                        
                        <div class="control-row">
                            <button class="control-btn move-btn left-btn" id="leftBtn">
                                <i class="fas fa-arrow-left"></i>
                                Влево
                            </button>
                            
                            <button class="control-btn move-btn down-btn" id="downBtn">
                                <i class="fas fa-arrow-down"></i>
                                Вниз
                            </button>
                            
                            <button class="control-btn move-btn right-btn" id="rightBtn">
                                <i class="fas fa-arrow-right"></i>
                                Вправо
                            </button>
                        </div>
                        
                        <div class="control-row">
                            <button class="control-btn drop-btn" id="dropBtn">
                                <i class="fas fa-angle-double-down"></i>
                                Бросить
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    static setupCanvas() {
        this.canvas = document.getElementById('tetrisCanvas');
        this.nextCanvas = document.getElementById('nextPieceCanvas');
        
        if (!this.canvas || !this.nextCanvas) {
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        this.nextCtx = this.nextCanvas.getContext('2d');
        
        this.initGrid();
        this.draw();
        this.drawNextPiece();
    }

    static setupEventListeners() {
        const startBtn = document.getElementById('startBtn');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.startGame();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (!this.gameActive) return;
            
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.movePiece(-1, 0);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.movePiece(1, 0);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.movePiece(0, 1);
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.rotatePiece();
                    break;
                case ' ':
                    e.preventDefault();
                    this.hardDrop();
                    break;
            }
        });

        this.setupButtonControls();
    }

    static setupButtonControls() {
        const rotateBtn = document.getElementById('rotateBtn');
        if (rotateBtn) {
            rotateBtn.onclick = null;
            rotateBtn.addEventListener('click', () => {
                if (this.gameActive) {
                    this.rotatePiece();
                }
            });
        }

        const leftBtn = document.getElementById('leftBtn');
        if (leftBtn) {
            leftBtn.onclick = null;
            leftBtn.addEventListener('click', () => {
                if (this.gameActive) {
                    this.movePiece(-1, 0);
                }
            });
        }

        const rightBtn = document.getElementById('rightBtn');
        if (rightBtn) {
            rightBtn.onclick = null;
            rightBtn.addEventListener('click', () => {
                if (this.gameActive) {
                    this.movePiece(1, 0);
                }
            });
        }

        const downBtn = document.getElementById('downBtn');
        if (downBtn) {
            downBtn.onclick = null;
            downBtn.addEventListener('click', () => {
                if (this.gameActive) {
                    this.movePiece(0, 1);
                }
            });
        }

        const dropBtn = document.getElementById('dropBtn');
        if (dropBtn) {
            dropBtn.onclick = null;
            dropBtn.addEventListener('click', () => {
                if (this.gameActive) {
                    this.hardDrop();
                }
            });
        }
    }

    static initGrid() {
        this.grid = Array(this.gridHeight).fill().map(() => 
            Array(this.gridWidth).fill(0)
        );
    }

    static getRandomPiece() {
        const piece = this.pieces[Math.floor(Math.random() * this.pieces.length)];
        return {
            shape: piece.shape,
            color: piece.color,
            x: Math.floor(this.gridWidth / 2) - Math.floor(piece.shape[0].length / 2),
            y: 0
        };
    }

    static draw() {
        if (!this.ctx || !this.canvas) return;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;
        
        for (let y = 0; y < this.gridHeight; y++) {
            for (let x = 0; x < this.gridWidth; x++) {
                this.ctx.strokeRect(
                    x * this.gridSize,
                    y * this.gridSize,
                    this.gridSize,
                    this.gridSize
                );
                
                if (this.grid[y][x]) {
                    this.ctx.fillStyle = this.grid[y][x];
                    this.ctx.fillRect(
                        x * this.gridSize,
                        y * this.gridSize,
                        this.gridSize,
                        this.gridSize
                    );
                    
                    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                    this.ctx.strokeRect(
                        x * this.gridSize,
                        y * this.gridSize,
                        this.gridSize,
                        this.gridSize
                    );
                    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
                }
            }
        }
        
        if (this.currentPiece) {
            this.ctx.fillStyle = this.currentPiece.color;
            
            for (let y = 0; y < this.currentPiece.shape.length; y++) {
                for (let x = 0; x < this.currentPiece.shape[y].length; x++) {
                    if (this.currentPiece.shape[y][x]) {
                        this.ctx.fillRect(
                            (this.currentPiece.x + x) * this.gridSize,
                            (this.currentPiece.y + y) * this.gridSize,
                            this.gridSize,
                            this.gridSize
                        );
                        
                        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
                        this.ctx.strokeRect(
                            (this.currentPiece.x + x) * this.gridSize,
                            (this.currentPiece.y + y) * this.gridSize,
                            this.gridSize,
                            this.gridSize
                        );
                        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
                    }
                }
            }
        }
        
        if (this.currentPiece) {
            const ghostY = this.getGhostY();
            this.ctx.fillStyle = this.currentPiece.color + '40';
            
            for (let y = 0; y < this.currentPiece.shape.length; y++) {
                for (let x = 0; x < this.currentPiece.shape[y].length; x++) {
                    if (this.currentPiece.shape[y][x]) {
                        this.ctx.fillRect(
                            (this.currentPiece.x + x) * this.gridSize,
                            (ghostY + y) * this.gridSize,
                            this.gridSize,
                            this.gridSize
                        );
                    }
                }
            }
        }
    }

    static drawNextPiece() {
        if (!this.nextCtx || !this.nextCanvas) return;
        
        this.nextCtx.clearRect(0, 0, this.nextCanvas.width, this.nextCanvas.height);
        
        if (this.nextPiece) {
            const pieceSize = 20;
            const offsetX = (this.nextCanvas.width - this.nextPiece.shape[0].length * pieceSize) / 2;
            const offsetY = (this.nextCanvas.height - this.nextPiece.shape.length * pieceSize) / 2;
            
            this.nextCtx.fillStyle = this.nextPiece.color;
            
            for (let y = 0; y < this.nextPiece.shape.length; y++) {
                for (let x = 0; x < this.nextPiece.shape[y].length; x++) {
                    if (this.nextPiece.shape[y][x]) {
                        this.nextCtx.fillRect(
                            offsetX + x * pieceSize,
                            offsetY + y * pieceSize,
                            pieceSize,
                            pieceSize
                        );
                        
                        this.nextCtx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                        this.nextCtx.strokeRect(
                            offsetX + x * pieceSize,
                            offsetY + y * pieceSize,
                            pieceSize,
                            pieceSize
                        );
                    }
                }
            }
        }
    }

    static getGhostY() {
        if (!this.currentPiece) return 0;
        
        let ghostY = this.currentPiece.y;
        while (this.isValidMove(this.currentPiece, 0, ghostY - this.currentPiece.y + 1)) {
            ghostY++;
        }
        return ghostY;
    }

    static isValidMove(piece, offsetX = 0, offsetY = 0) {
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const newX = piece.x + x + offsetX;
                    const newY = piece.y + y + offsetY;
                    
                    if (newX < 0 || newX >= this.gridWidth || newY >= this.gridHeight) {
                        return false;
                    }
                    
                    if (newY >= 0 && this.grid[newY][newX]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    static movePiece(offsetX, offsetY) {
        if (!this.currentPiece || !this.gameActive) return false;
        
        if (this.isValidMove(this.currentPiece, offsetX, offsetY)) {
            this.currentPiece.x += offsetX;
            this.currentPiece.y += offsetY;
            this.draw();
            return true;
        }
        
        if (offsetY > 0) {
            this.placePiece();
        }
        
        return false;
    }

    static rotatePiece() {
        if (!this.currentPiece || !this.gameActive) return;
        
        const originalShape = this.currentPiece.shape;
        const rotated = originalShape[0].map((_, index) =>
            originalShape.map(row => row[index]).reverse()
        );
        
        const originalShapeBackup = this.currentPiece.shape;
        this.currentPiece.shape = rotated;
        
        if (!this.isValidMove(this.currentPiece)) {
            for (let offset of [-1, 1, -2, 2, -3, 3]) {
                if (this.isValidMove(this.currentPiece, offset, 0)) {
                    this.currentPiece.x += offset;
                    this.draw();
                    return;
                }
            }
            
            this.currentPiece.shape = originalShapeBackup;
        } else {
            this.draw();
        }
    }

    static hardDrop() {
        if (!this.currentPiece || !this.gameActive) return;
        
        while (this.isValidMove(this.currentPiece, 0, 1)) {
            this.currentPiece.y += 1;
        }
        this.placePiece();
        this.draw();
    }

    static placePiece() {
        if (!this.currentPiece) return;
        
        for (let y = 0; y < this.currentPiece.shape.length; y++) {
            for (let x = 0; x < this.currentPiece.shape[y].length; x++) {
                if (this.currentPiece.shape[y][x]) {
                    const gridY = this.currentPiece.y + y;
                    const gridX = this.currentPiece.x + x;
                    
                    if (gridY < 0) {
                        this.gameOver();
                        return;
                    }
                    
                    if (gridY >= 0) {
                        this.grid[gridY][gridX] = this.currentPiece.color;
                    }
                }
            }
        }
        
        this.checkLines();
        
        this.currentPiece = this.nextPiece;
        this.nextPiece = this.getRandomPiece();
        
        let canPlaceNewPiece = true;
        for (let y = 0; y < this.currentPiece.shape.length; y++) {
            for (let x = 0; x < this.currentPiece.shape[y].length; x++) {
                if (this.currentPiece.shape[y][x]) {
                    const gridY = this.currentPiece.y + y;
                    const gridX = this.currentPiece.x + x;
                    
                    if (gridY < 0 || (gridY >= 0 && gridY < this.gridHeight && this.grid[gridY][gridX])) {
                        canPlaceNewPiece = false;
                        break;
                    }
                }
            }
            if (!canPlaceNewPiece) break;
        }
        
        if (!canPlaceNewPiece) {
            this.gameOver();
            return;
        }
        
        this.draw();
        this.drawNextPiece();
    }

    static checkLines() {
        let linesClearedNow = 0;
        
        for (let y = this.gridHeight - 1; y >= 0; y--) {
            if (this.grid[y].every(cell => cell !== 0)) {
                this.grid.splice(y, 1);
                this.grid.unshift(Array(this.gridWidth).fill(0));
                linesClearedNow++;
                y++;
            }
        }
        
        if (linesClearedNow > 0) {
            this.linesCleared += linesClearedNow;
            
            const points = [40, 100, 300, 1200][linesClearedNow - 1] * this.level;
            this.score += points;
            
            if (this.linesCleared >= this.targetLines) {
                this.completeGame();
                return;
            }
            
            this.level = Math.floor(this.linesCleared / 10) + 1;
            this.dropSpeed = Math.max(100, 1000 - (this.level - 1) * 100);
            
            this.updateDisplay();
            this.showLineClear(linesClearedNow, points);
        }
    }

    static completeGame() {
        this.gameActive = false;
        
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
        
        const reward = this.lineReward;
        window.gamesManager.updateCoins(reward);
        
        document.getElementById('overlayTitle').textContent = '🎉 Победа!';
        document.getElementById('overlayText').textContent = `Вы собрали 3 линии и получили ${reward.toLocaleString()} коинов!`;
        document.getElementById('startBtn').textContent = 'Играть снова (100 коинов + 1 фишка)';
        document.getElementById('gameOverlay').style.display = 'flex';
        
        this.showNotification('🏆', `Вы выиграли ${reward.toLocaleString()} коинов!`, 'win');
    }

    static gameOver() {
        this.gameActive = false;
        
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
        
        document.getElementById('overlayTitle').textContent = '😔 Конец игры';
        document.getElementById('overlayText').textContent = `Вы собрали ${this.linesCleared} линий. Счет: ${this.score}`;
        document.getElementById('startBtn').textContent = 'Играть снова (100 коинов + 1 фишка)';
        document.getElementById('gameOverlay').style.display = 'flex';
        
        this.showNotification('🔄', `Собрано линий: ${this.linesCleared}`, 'info');
    }

    static startGame() {
        if (!window.gamesManager.hasEnoughCoins(this.entryFee)) {
            this.showNotification('⚠️', 'Недостаточно коинов!', 'error');
            return;
        }
        
        if (!window.gamesManager.hasEnoughChips(1)) {
            this.showNotification('⚠️', 'Недостаточно фишек!', 'error');
            return;
        }
        
        window.gamesManager.updateCoins(-this.entryFee);
        window.gamesManager.updateChips(-1);
        
        this.score = 0;
        this.linesCleared = 0;
        this.level = 1;
        this.dropSpeed = 1000;
        this.initGrid();
        
        this.currentPiece = this.getRandomPiece();
        this.nextPiece = this.getRandomPiece();
        
        document.getElementById('gameOverlay').style.display = 'none';
        
        this.gameActive = true;
        this.lastDropTime = Date.now();
        
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
        }
        
        this.gameLoop = setInterval(() => {
            this.gameUpdate();
        }, 16);
        
        this.updateDisplay();
        this.draw();
        this.drawNextPiece();
    }

    static gameUpdate() {
        if (!this.gameActive) return;
        
        const currentTime = Date.now();
        
        if (currentTime - this.lastDropTime > this.dropSpeed) {
            this.movePiece(0, 1);
            this.lastDropTime = currentTime;
        }
    }

    static updateDisplay() {
        document.getElementById('linesCount').textContent = `${this.linesCleared}/${this.targetLines}`;
        document.getElementById('rewardAmount').textContent = this.linesCleared >= this.targetLines ? 
            `${this.lineReward.toLocaleString()}` : '0';
        document.getElementById('levelCount').textContent = this.level;
        document.getElementById('scoreValue').textContent = this.score.toLocaleString();
    }

    static showLineClear(lines, points) {
        const notification = document.createElement('div');
        notification.className = 'tetris-notification line-clear';
        notification.innerHTML = `
            <div class="tetris-notification-icon">🎯</div>
            <div class="tetris-notification-text">
                <div>${lines} линий! +${points} очков</div>
                <div class="notification-sub">Всего: ${this.linesCleared}/${this.targetLines}</div>
            </div>
        `;
        
        const gameArea = document.querySelector('.main-canvas-container');
        if (gameArea) {
            gameArea.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }, 2000);
        }
    }

    static showNotification(icon, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `tetris-notification ${type}`;
        notification.innerHTML = `
            <div class="tetris-notification-icon">${icon}</div>
            <div class="tetris-notification-text">${message}</div>
        `;
        
        const gameArea = document.querySelector('.tetris-game-main');
        if (gameArea) {
            gameArea.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }, 3000);
        }
    }

    static cleanup() {
        this.gameActive = false;
        
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
        
        if (this.controlInterval) {
            clearInterval(this.controlInterval);
            this.controlInterval = null;
        }
    }

    static addStyles() {
        if (document.getElementById('tetrisStyles')) return;

        const style = document.createElement('style');
        style.id = 'tetrisStyles';
        style.textContent = `
            .tetris-game-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
                height: 100%;
            }
            
            .tetris-game-header {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .game-info {
                display: flex;
                justify-content: space-between;
                gap: 10px;
                flex-wrap: wrap;
            }
            
            .info-item {
                flex: 1;
                min-width: 120px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 12px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                text-align: center;
            }
            
            .info-label {
                display: block;
                color: #94a3b8;
                font-size: 0.85rem;
                margin-bottom: 5px;
            }
            
            .info-value {
                display: block;
                color: #fbbf24;
                font-weight: bold;
                font-size: 1.2rem;
            }
            
            .game-rules {
                background: rgba(59, 130, 246, 0.1);
                border-radius: 15px;
                padding: 12px;
                border: 1px solid rgba(59, 130, 246, 0.3);
            }
            
            .game-rules p {
                color: #60a5fa;
                font-size: 0.9rem;
                margin-bottom: 5px;
                line-height: 1.4;
            }
            
            .tetris-game-main {
                display: flex;
                flex-direction: column;
                gap: 20px;
                flex: 1;
            }
            
            .game-area {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                gap: 15px;
            }
            
            .next-piece-container, .score-container {
                width: 100px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                text-align: center;
            }
            
            .main-canvas-container {
                position: relative;
                flex: 1;
                display: flex;
                justify-content: center;
            }
            
            #tetrisCanvas {
                background: rgba(0, 0, 0, 0.3);
                border-radius: 10px;
                border: 2px solid rgba(255, 255, 255, 0.2);
            }
            
            .game-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(15, 23, 42, 0.95);
                display: flex;
                justify-content: center;
                align-items: center;
                border-radius: 10px;
                z-index: 10;
            }
            
            .overlay-content {
                text-align: center;
                padding: 30px;
                max-width: 300px;
            }
            
            .overlay-content h2 {
                color: #fbbf24;
                font-size: 1.8rem;
                margin-bottom: 10px;
            }
            
            .overlay-content p {
                color: #cbd5e1;
                font-size: 1rem;
                margin-bottom: 25px;
                line-height: 1.5;
            }
            
            .start-btn {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                border: none;
                color: white;
                padding: 15px 25px;
                border-radius: 15px;
                font-size: 1.1rem;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                width: 100%;
            }
            
            .start-btn:active {
                transform: scale(0.98);
                box-shadow: 0 2px 15px rgba(16, 185, 129, 0.4);
            }
            
            .score-value {
                color: #fbbf24;
                font-size: 2rem;
                font-weight: bold;
            }
            
            .game-controls {
                display: flex;
                flex-direction: column;
                gap: 10px;
                padding: 15px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .control-row {
                display: flex;
                justify-content: center;
                gap: 15px;
            }
            
            .control-btn {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 5px;
                padding: 15px;
                border: none;
                border-radius: 15px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                min-width: 80px;
                font-size: 0.9rem;
            }
            
            .control-btn i {
                font-size: 1.5rem;
            }
            
            .rotate-btn {
                background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
                color: white;
            }
            
            .move-btn {
                background: rgba(59, 130, 246, 0.2);
                color: #60a5fa;
                border: 1px solid rgba(59, 130, 246, 0.3);
            }
            
            .down-btn {
                background: rgba(245, 158, 11, 0.2);
                color: #fbbf24;
                border: 1px solid rgba(245, 158, 11, 0.3);
            }
            
            .drop-btn {
                background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
                color: white;
            }
            
            .control-btn:active {
                transform: scale(0.95);
                opacity: 0.9;
            }
            
            .tetris-notification {
                position: absolute;
                top: 20px;
                left: 50%;
                transform: translateX(-50%) translateY(-100px);
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border-radius: 15px;
                padding: 15px 20px;
                display: flex;
                align-items: center;
                gap: 15px;
                z-index: 100;
                transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
                min-width: 250px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .tetris-notification.show {
                transform: translateX(-50%) translateY(0);
            }
            
            .tetris-notification.win {
                border: 2px solid #10b981;
            }
            
            .tetris-notification.error {
                border: 2px solid #ef4444;
            }
            
            .tetris-notification.info {
                border: 2px solid #3b82f6;
            }
            
            .tetris-notification.line-clear {
                border: 2px solid #fbbf24;
            }
            
            .tetris-notification-icon {
                font-size: 1.8rem;
            }
            
            .tetris-notification-text {
                flex: 1;
                font-weight: bold;
                font-size: 1rem;
            }
            
            @media (max-width: 450px) {
                .game-area {
                    flex-direction: column;
                    align-items: center;
                }
                
                .next-piece-container, .score-container {
                    width: 100%;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .next-piece-container h3, .score-container h3 {
                    margin-bottom: 0;
                }
                
                .control-btn {
                    min-width: 70px;
                    padding: 12px;
                    font-size: 0.8rem;
                }
                
                .control-btn i {
                    font-size: 1.3rem;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    TetrisGame.addStyles();
});