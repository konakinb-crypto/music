class Game2048 {
    static gameActive = false;
    static board = [];
    static score = 0;
    static targetValue = 128;
    static targetReward = 10000;
    static entryFee = 300;
    static gridSize = 4;
    static previousBoards = [];
    static touchStartX = 0;
    static touchStartY = 0;
    static isTouching = false;

    static init() {
        console.log('Game2048.init() called');
        this.setupEventListeners();
        this.updateDisplay();
        this.renderBoard();
    }

    static render(container) {
        console.log('Game2048.render() called');
        container.innerHTML = `
            <div class="game2048-container">
                <div class="game2048-header">
                    <div class="game-info">
                        <div class="info-item">
                            <span class="info-label">Счет:</span>
                            <span class="info-value" id="score2048">0</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Цель:</span>
                            <span class="info-value" id="target2048">128</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Награда:</span>
                            <span class="info-value" id="reward2048">10000</span>
                        </div>
                    </div>
                    
                    <div class="game-rules">
                        <p>🎮 <strong>Правила:</strong></p>
                        <p>• Собирайте одинаковые плитки вместе</p>
                        <p>• Свайпайте по экрану для перемещения</p>
                        <p>• Цель: собрать плитку <strong>128</strong></p>
                        <p>💰 Вход: <strong>300 коинов + 1 фишка</strong> | Награда: <strong>10000 коинов</strong></p>
                    </div>
                </div>
                
                <div class="game2048-main">
                    <div class="game-board-container">
                        <div class="game-board" id="gameBoard2048">
                            <!-- Игровое поле будет сгенерировано здесь -->
                        </div>
                        <div class="game-overlay" id="overlay2048">
                            <div class="overlay-content">
                                <h2 id="overlayTitle2048">2048</h2>
                                <p id="overlayText2048">Соберите плитку 128 для награды 10000 коинов</p>
                                <button class="start-btn" id="startBtn2048">
                                    Начать игру (300 коинов + 1 фишка)
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="game-controls">
                        <div class="control-buttons">
                            <button class="control-btn" id="restartBtn2048" disabled>
                                <i class="fas fa-redo"></i>
                                Заново
                            </button>
                            <button class="control-btn" id="undoBtn2048" disabled>
                                <i class="fas fa-undo"></i>
                                Отменить
                            </button>
                        </div>
                        
                        <div class="swipe-hint">
                            <div class="swipe-icon">⬆️</div>
                            <div class="swipe-text">Свайпайте для перемещения плиток</div>
                        </div>
                        
                        <div class="keyboard-controls">
                            <div class="control-row">
                                <button class="move-btn" data-direction="up">
                                    <i class="fas fa-arrow-up"></i>
                                </button>
                            </div>
                            <div class="control-row">
                                <button class="move-btn" data-direction="left">
                                    <i class="fas fa-arrow-left"></i>
                                </button>
                                <button class="move-btn" data-direction="down">
                                    <i class="fas fa-arrow-down"></i>
                                </button>
                                <button class="move-btn" data-direction="right">
                                    <i class="fas fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        setTimeout(() => {
            this.renderBoard();
            this.setupEventListeners();
        }, 0);
    }

    static renderBoard() {
        const boardElement = document.getElementById('gameBoard2048');
        if (!boardElement) {
            console.error('gameBoard2048 element not found!');
            return;
        }

        boardElement.innerHTML = '';
        
        const gridContainer = document.createElement('div');
        gridContainer.className = 'grid-container';
        
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                const cell = document.createElement('div');
                cell.className = 'grid-cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                gridContainer.appendChild(cell);
            }
        }
        
        boardElement.appendChild(gridContainer);
        this.updateBoard();
    }

    static setupEventListeners() {
        console.log('Setting up event listeners for 2048');
        
        document.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'startBtn2048') {
                console.log('Start button clicked via delegation');
                this.startGame();
            }
            
            if (e.target && e.target.closest('.move-btn')) {
                const btn = e.target.closest('.move-btn');
                const direction = btn.dataset.direction;
                if (this.gameActive) {
                    console.log('Move button clicked:', direction);
                    this.move(direction);
                }
            }
            
            if (e.target && e.target.id === 'restartBtn2048') {
                if (this.gameActive) {
                    console.log('Restart button clicked');
                    this.restartGame();
                }
            }
            
            if (e.target && e.target.id === 'undoBtn2048') {
                if (this.gameActive) {
                    console.log('Undo button clicked');
                    this.undoMove();
                }
            }
        });

        setTimeout(() => {
            const startBtn = document.getElementById('startBtn2048');
            if (startBtn) {
                console.log('Adding direct click handler to start button');
                startBtn.addEventListener('click', (e) => {
                    console.log('Start button direct click');
                    this.startGame();
                    e.stopPropagation();
                });
            }

            const restartBtn = document.getElementById('restartBtn2048');
            if (restartBtn) {
                restartBtn.addEventListener('click', () => {
                    if (this.gameActive) {
                        this.restartGame();
                    }
                });
            }

            const undoBtn = document.getElementById('undoBtn2048');
            if (undoBtn) {
                undoBtn.addEventListener('click', () => {
                    if (this.gameActive) {
                        this.undoMove();
                    }
                });
            }

            document.querySelectorAll('.move-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if (!this.gameActive) return;
                    const direction = e.target.closest('.move-btn').dataset.direction;
                    this.move(direction);
                });
            });
        }, 100);

        this.setupSwipeControls();
        
        document.addEventListener('keydown', (e) => {
            if (!this.gameActive) return;
            
            switch(e.key) {
                case 'ArrowUp':
                    e.preventDefault();
                    this.move('up');
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.move('down');
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.move('left');
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.move('right');
                    break;
                case 'z':
                case 'Z':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        this.undoMove();
                    }
                    break;
                case 'r':
                case 'R':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        this.restartGame();
                    }
                    break;
            }
        });
    }

    static setupSwipeControls() {
        const board = document.getElementById('gameBoard2048');
        if (!board) return;

        console.log('Setting up swipe controls for 2048');

        const gameContainer = document.querySelector('.game-board-container');
        if (gameContainer) {
            gameContainer.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
            gameContainer.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
            gameContainer.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: false });
        }

        board.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
        board.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
        board.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: false });

        const gridContainer = document.querySelector('.grid-container');
        if (gridContainer) {
            gridContainer.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
            gridContainer.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
            gridContainer.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: false });
        }
    }

    static handleTouchStart(e) {
        if (!this.gameActive) return;
        
        this.isTouching = true;
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
        
        e.preventDefault();
        e.stopPropagation();
        
        console.log('Touch start at:', this.touchStartX, this.touchStartY);
    }

    static handleTouchMove(e) {
        if (!this.gameActive || !this.isTouching) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        const touchX = e.touches[0].clientX;
        const touchY = e.touches[0].clientY;
        
        const dx = touchX - this.touchStartX;
        const dy = touchY - this.touchStartY;
        
        if (Math.abs(dx) > 50 || Math.abs(dy) > 50) {
        }
    }

    static handleTouchEnd(e) {
        if (!this.gameActive || !this.isTouching) return;
        
        this.isTouching = false;
        
        e.preventDefault();
        e.stopPropagation();
        
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        
        const dx = touchEndX - this.touchStartX;
        const dy = touchEndY - this.touchStartY;
        
        console.log('Touch end at:', touchEndX, touchEndY);
        console.log('Delta:', dx, dy);
        
        const minSwipeDistance = 30;
        
        if (Math.abs(dx) > Math.abs(dy)) {
            if (Math.abs(dx) > minSwipeDistance) {
                if (dx > 0) {
                    console.log('Swipe right detected');
                    this.move('right');
                } else {
                    console.log('Swipe left detected');
                    this.move('left');
                }
            }
        } else {
            if (Math.abs(dy) > minSwipeDistance) {
                if (dy > 0) {
                    console.log('Swipe down detected');
                    this.move('down');
                } else {
                    console.log('Swipe up detected');
                    this.move('up');
                }
            }
        }
    }

    static startGame() {
        console.log('=== START GAME 2048 ===');
        
        if (!window.gamesManager) {
            console.error('Games manager is not available!');
            this.showNotification('⚠️', 'Ошибка загрузки игры', 'error');
            return;
        }
        
        console.log('Player coins:', window.gamesManager.playerCoins);
        console.log('Entry fee:', this.entryFee);
        console.log('Has enough coins?', window.gamesManager.hasEnoughCoins(this.entryFee));
        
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
        console.log('Coins deducted, new balance:', window.gamesManager.playerCoins);
        console.log('Chips deducted, new chips:', window.gamesManager.playerChips);

        this.score = 0;
        this.board = Array(this.gridSize).fill().map(() => 
            Array(this.gridSize).fill(0)
        );
        this.previousBoards = [];
        
        this.addRandomTile();
        this.addRandomTile();
        
        this.gameActive = true;
        console.log('Game active:', this.gameActive);
        
        const overlay = document.getElementById('overlay2048');
        if (overlay) {
            overlay.style.display = 'none';
        }
        
        const restartBtn = document.getElementById('restartBtn2048');
        if (restartBtn) {
            restartBtn.disabled = false;
        }
        
        const undoBtn = document.getElementById('undoBtn2048');
        if (undoBtn) {
            undoBtn.disabled = false;
        }
        
        this.updateDisplay();
        this.updateBoard();
        
        this.showNotification('🎮', 'Игра началась! Соберите плитку 128.', 'info');
    }

    static restartGame() {
        if (!this.gameActive) return;
        
        this.previousBoards.push(JSON.parse(JSON.stringify(this.board)));
        if (this.previousBoards.length > 10) {
            this.previousBoards.shift();
        }
        
        this.score = 0;
        this.board = Array(this.gridSize).fill().map(() => 
            Array(this.gridSize).fill(0)
        );
        
        this.addRandomTile();
        this.addRandomTile();
        
        this.updateDisplay();
        this.updateBoard();
        
        this.showNotification('🔄', 'Игра перезапущена!', 'info');
    }

    static undoMove() {
        if (!this.gameActive || this.previousBoards.length === 0) return;
        
        const previousBoard = this.previousBoards.pop();
        this.board = JSON.parse(JSON.stringify(previousBoard));
        
        this.score = 0;
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                if (this.board[row][col] > 2) {
                    this.score += this.board[row][col];
                }
            }
        }
        
        this.updateDisplay();
        this.updateBoard();
        
        this.showNotification('↩️', 'Ход отменен!', 'info');
    }

    static addRandomTile() {
        const emptyCells = [];
        
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                if (this.board[row][col] === 0) {
                    emptyCells.push({ row, col });
                }
            }
        }
        
        if (emptyCells.length > 0) {
            const { row, col } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.board[row][col] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    static move(direction) {
        console.log('Moving:', direction);
        if (!this.gameActive) return false;
        
        this.previousBoards.push(JSON.parse(JSON.stringify(this.board)));
        if (this.previousBoards.length > 10) {
            this.previousBoards.shift();
        }
        
        const oldBoard = JSON.parse(JSON.stringify(this.board));
        let moved = false;
        let scoreAdded = 0;
        
        switch(direction) {
            case 'up':
                moved = this.moveUp();
                break;
            case 'down':
                moved = this.moveDown();
                break;
            case 'left':
                moved = this.moveLeft();
                break;
            case 'right':
                moved = this.moveRight();
                break;
        }
        
        if (moved) {
            this.addRandomTile();
            this.updateDisplay();
            this.updateBoard();
            
            if (this.checkWin()) {
                setTimeout(() => this.completeGame(), 300);
                return;
            }
            
            if (!this.hasMoves()) {
                setTimeout(() => this.gameOver(), 300);
            }
        } else {
            if (this.previousBoards.length > 0) {
                this.previousBoards.pop();
            }
        }
        
        return moved;
    }

    static moveLeft() {
        let moved = false;
        let scoreAdded = 0;
        
        for (let row = 0; row < this.gridSize; row++) {
            const newRow = this.board[row].filter(val => val !== 0);
            
            for (let i = 0; i < newRow.length - 1; i++) {
                if (newRow[i] === newRow[i + 1]) {
                    newRow[i] *= 2;
                    scoreAdded += newRow[i];
                    newRow.splice(i + 1, 1);
                    moved = true;
                }
            }
            
            while (newRow.length < this.gridSize) {
                newRow.push(0);
            }
            
            if (JSON.stringify(this.board[row]) !== JSON.stringify(newRow)) {
                moved = true;
            }
            
            this.board[row] = newRow;
        }
        
        if (scoreAdded > 0) {
            this.score += scoreAdded;
        }
        
        return moved;
    }

    static moveRight() {
        let moved = false;
        let scoreAdded = 0;
        
        for (let row = 0; row < this.gridSize; row++) {
            const newRow = this.board[row].filter(val => val !== 0);
            
            for (let i = newRow.length - 1; i > 0; i--) {
                if (newRow[i] === newRow[i - 1]) {
                    newRow[i] *= 2;
                    scoreAdded += newRow[i];
                    newRow.splice(i - 1, 1);
                    i--;
                    moved = true;
                }
            }
            
            while (newRow.length < this.gridSize) {
                newRow.unshift(0);
            }
            
            if (JSON.stringify(this.board[row]) !== JSON.stringify(newRow)) {
                moved = true;
            }
            
            this.board[row] = newRow;
        }
        
        if (scoreAdded > 0) {
            this.score += scoreAdded;
        }
        
        return moved;
    }

    static moveUp() {
        let moved = false;
        let scoreAdded = 0;
        
        for (let col = 0; col < this.gridSize; col++) {
            const column = [];
            for (let row = 0; row < this.gridSize; row++) {
                column.push(this.board[row][col]);
            }
            
            const newColumn = column.filter(val => val !== 0);
            
            for (let i = 0; i < newColumn.length - 1; i++) {
                if (newColumn[i] === newColumn[i + 1]) {
                    newColumn[i] *= 2;
                    scoreAdded += newColumn[i];
                    newColumn.splice(i + 1, 1);
                    moved = true;
                }
            }
            
            while (newColumn.length < this.gridSize) {
                newColumn.push(0);
            }
            
            for (let row = 0; row < this.gridSize; row++) {
                if (this.board[row][col] !== newColumn[row]) {
                    moved = true;
                }
                this.board[row][col] = newColumn[row];
            }
        }
        
        if (scoreAdded > 0) {
            this.score += scoreAdded;
        }
        
        return moved;
    }

    static moveDown() {
        let moved = false;
        let scoreAdded = 0;
        
        for (let col = 0; col < this.gridSize; col++) {
            const column = [];
            for (let row = 0; row < this.gridSize; row++) {
                column.push(this.board[row][col]);
            }
            
            const newColumn = column.filter(val => val !== 0);
            
            for (let i = newColumn.length - 1; i > 0; i--) {
                if (newColumn[i] === newColumn[i - 1]) {
                    newColumn[i] *= 2;
                    scoreAdded += newColumn[i];
                    newColumn.splice(i - 1, 1);
                    i--;
                    moved = true;
                }
            }
            
            while (newColumn.length < this.gridSize) {
                newColumn.unshift(0);
            }
            
            for (let row = 0; row < this.gridSize; row++) {
                if (this.board[row][col] !== newColumn[row]) {
                    moved = true;
                }
                this.board[row][col] = newColumn[row];
            }
        }
        
        if (scoreAdded > 0) {
            this.score += scoreAdded;
        }
        
        return moved;
    }

    static checkWin() {
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                if (this.board[row][col] >= this.targetValue) {
                    console.log('WIN! Tile value:', this.board[row][col]);
                    return true;
                }
            }
        }
        return false;
    }

    static hasMoves() {
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                if (this.board[row][col] === 0) {
                    return true;
                }
            }
        }
        
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                const current = this.board[row][col];
                
                if (col < this.gridSize - 1 && this.board[row][col + 1] === current) {
                    return true;
                }
                
                if (row < this.gridSize - 1 && this.board[row + 1][col] === current) {
                    return true;
                }
            }
        }
        
        return false;
    }

    static completeGame() {
        console.log('Game completed!');
        this.gameActive = false;
        
        const reward = this.targetReward;
        if (window.gamesManager) {
            window.gamesManager.updateCoins(reward);
        }
        
        const overlayTitle = document.getElementById('overlayTitle2048');
        const overlayText = document.getElementById('overlayText2048');
        const startBtn = document.getElementById('startBtn2048');
        const overlay = document.getElementById('overlay2048');
        
        if (overlayTitle) overlayTitle.textContent = '🎉 Победа!';
        if (overlayText) overlayText.textContent = `Вы собрали плитку ${this.targetValue} и получили ${reward.toLocaleString()} коинов!`;
        if (startBtn) startBtn.textContent = 'Играть снова (300 коинов + 1 фишка)';
        if (overlay) overlay.style.display = 'flex';
        
        const restartBtn = document.getElementById('restartBtn2048');
        if (restartBtn) restartBtn.disabled = true;
        
        const undoBtn = document.getElementById('undoBtn2048');
        if (undoBtn) undoBtn.disabled = true;
        
        this.showNotification('🏆', `Вы выиграли ${reward.toLocaleString()} коинов!`, 'win');
    }

    static gameOver() {
        console.log('Game over!');
        this.gameActive = false;
        
        const overlayTitle = document.getElementById('overlayTitle2048');
        const overlayText = document.getElementById('overlayText2048');
        const startBtn = document.getElementById('startBtn2048');
        const overlay = document.getElementById('overlay2048');
        
        if (overlayTitle) overlayTitle.textContent = '😔 Конец игры';
        if (overlayText) overlayText.textContent = `Игра окончена. Ваш счет: ${this.score.toLocaleString()}`;
        if (startBtn) startBtn.textContent = 'Играть снова (300 коинов + 1 фишка)';
        if (overlay) overlay.style.display = 'flex';
        
        const restartBtn = document.getElementById('restartBtn2048');
        if (restartBtn) restartBtn.disabled = true;
        
        const undoBtn = document.getElementById('undoBtn2048');
        if (undoBtn) undoBtn.disabled = true;
        
        this.showNotification('🔄', `Игра окончена. Счет: ${this.score.toLocaleString()}`, 'info');
    }

    static updateBoard() {
        const cells = document.querySelectorAll('.grid-cell');
        if (!cells.length) {
            console.warn('No grid cells found for update');
            return;
        }
        
        cells.forEach(cell => {
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            const value = this.board[row][col];
            
            cell.textContent = value > 0 ? value : '';
            cell.className = 'grid-cell';
            
            if (value > 0) {
                cell.classList.add('tile');
                cell.classList.add(`tile-${value}`);
                
                if (value === 2 || value === 4) {
                    cell.classList.add('new-tile');
                    setTimeout(() => {
                        cell.classList.remove('new-tile');
                    }, 300);
                }
            }
        });
    }

    static updateDisplay() {
        const scoreElement = document.getElementById('score2048');
        if (scoreElement) {
            scoreElement.textContent = this.score.toLocaleString();
        }
    }

    static showNotification(icon, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `game2048-notification ${type}`;
        notification.innerHTML = `
            <div class="game2048-notification-icon">${icon}</div>
            <div class="game2048-notification-text">${message}</div>
        `;
        
        const gameArea = document.querySelector('.game2048-main');
        if (gameArea) {
            const oldNotifications = gameArea.querySelectorAll('.game2048-notification');
            oldNotifications.forEach(n => n.remove());
            
            gameArea.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }, 3000);
        }
    }

    static cleanup() {
        console.log('Game2048 cleanup');
        this.gameActive = false;
        this.previousBoards = [];
        this.isTouching = false;
        
        const gameContainer = document.querySelector('.game-board-container');
        const board = document.getElementById('gameBoard2048');
        const gridContainer = document.querySelector('.grid-container');
        
        if (gameContainer) {
            gameContainer.removeEventListener('touchstart', this.handleTouchStart);
            gameContainer.removeEventListener('touchmove', this.handleTouchMove);
            gameContainer.removeEventListener('touchend', this.handleTouchEnd);
        }
        
        if (board) {
            board.removeEventListener('touchstart', this.handleTouchStart);
            board.removeEventListener('touchmove', this.handleTouchMove);
            board.removeEventListener('touchend', this.handleTouchEnd);
        }
        
        if (gridContainer) {
            gridContainer.removeEventListener('touchstart', this.handleTouchStart);
            gridContainer.removeEventListener('touchmove', this.handleTouchMove);
            gridContainer.removeEventListener('touchend', this.handleTouchEnd);
        }
    }

    static addStyles() {
        if (document.getElementById('game2048Styles')) return;

        const style = document.createElement('style');
        style.id = 'game2048Styles';
        style.textContent = `
            .game2048-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
                height: 100%;
                overflow: hidden;
            }
            
            .game2048-header {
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
                background: rgba(139, 92, 246, 0.1);
                border-radius: 15px;
                padding: 12px;
                border: 1px solid rgba(139, 92, 246, 0.3);
            }
            
            .game-rules p {
                color: #a78bfa;
                font-size: 0.9rem;
                margin-bottom: 5px;
                line-height: 1.4;
            }
            
            .game2048-main {
                display: flex;
                flex-direction: column;
                gap: 20px;
                flex: 1;
                overflow: hidden;
            }
            
            .game-board-container {
                position: relative;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                min-height: 400px;
                display: flex;
                align-items: center;
                justify-content: center;
                touch-action: none;
                -webkit-user-select: none;
                user-select: none;
                overflow: hidden;
            }
            
            .game-board {
                width: 100%;
                max-width: 400px;
                margin: 0 auto;
                touch-action: none;
            }
            
            .grid-container {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                grid-template-rows: repeat(4, 1fr);
                gap: 10px;
                aspect-ratio: 1;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 10px;
                padding: 10px;
                touch-action: none;
                -webkit-user-select: none;
                user-select: none;
            }
            
            .grid-cell {
                background: rgba(255, 255, 255, 0.2);
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.8rem;
                font-weight: bold;
                color: white;
                transition: all 0.3s ease;
                touch-action: none;
                -webkit-user-select: none;
                user-select: none;
            }
            
            .grid-cell.tile {
                animation: tileAppear 0.3s ease;
            }
            
            .grid-cell.new-tile {
                animation: newTile 0.3s ease;
            }
            
            @keyframes tileAppear {
                0% { transform: scale(0); }
                70% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
            
            @keyframes newTile {
                0% { transform: scale(0.8); background-color: rgba(255, 255, 255, 0.5); }
                100% { transform: scale(1); }
            }
            
            .tile-2 { background: #3b82f6; color: white; }
            .tile-4 { background: #8b5cf6; color: white; }
            .tile-8 { background: #ef4444; color: white; }
            .tile-16 { background: #f59e0b; color: white; }
            .tile-32 { background: #10b981; color: white; }
            .tile-64 { background: #06b6d4; color: white; }
            .tile-128 { background: #f97316; color: white; box-shadow: 0 0 20px rgba(249, 115, 22, 0.5); }
            .tile-256 { background: #ec4899; color: white; }
            .tile-512 { background: #8b5cf6; color: white; }
            .tile-1024 { background: #3b82f6; color: white; }
            .tile-2048 { background: #f59e0b; color: white; }
            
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
                border-radius: 20px;
                z-index: 10;
                touch-action: auto;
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
                min-height: 50px;
                display: flex;
                align-items: center;
                justify-content: center;
                touch-action: auto;
            }
            
            .start-btn:hover {
                transform: scale(1.02);
                box-shadow: 0 4px 20px rgba(16, 185, 129, 0.4);
            }
            
            .start-btn:active {
                transform: scale(0.98);
                box-shadow: 0 2px 15px rgba(16, 185, 129, 0.4);
            }
            
            .game-controls {
                display: flex;
                flex-direction: column;
                gap: 15px;
                padding: 15px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .control-buttons {
                display: flex;
                gap: 15px;
                justify-content: center;
            }
            
            .control-btn {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 12px 20px;
                border: none;
                border-radius: 15px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 1rem;
                flex: 1;
                max-width: 150px;
                justify-content: center;
                min-height: 45px;
                touch-action: auto;
            }
            
            .control-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
                pointer-events: none;
            }
            
            .control-btn:not(:disabled):hover {
                transform: translateY(-2px);
            }
            
            .control-btn:not(:disabled):active {
                transform: scale(0.95);
            }
            
            #restartBtn2048 {
                background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
                color: white;
            }
            
            #undoBtn2048 {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                color: white;
            }
            
            .swipe-hint {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 5px;
                padding: 10px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
            }
            
            .swipe-icon {
                font-size: 1.5rem;
            }
            
            .swipe-text {
                color: #cbd5e1;
                font-size: 0.9rem;
                text-align: center;
            }
            
            .keyboard-controls {
                display: flex;
                flex-direction: column;
                gap: 5px;
                align-items: center;
            }
            
            .control-row {
                display: flex;
                gap: 15px;
                justify-content: center;
            }
            
            .move-btn {
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
                border: none;
                border-radius: 15px;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                touch-action: auto;
            }
            
            .move-btn:hover:not(:active) {
                transform: translateY(-2px);
                box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
            }
            
            .move-btn:active {
                transform: scale(0.95);
            }
            
            .game2048-notification {
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%) translateY(-100px);
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border-radius: 15px;
                padding: 15px 20px;
                display: flex;
                align-items: center;
                gap: 15px;
                z-index: 1000;
                transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
                min-width: 280px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .game2048-notification.show {
                transform: translateX(-50%) translateY(0);
            }
            
            .game2048-notification.win {
                border: 2px solid #10b981;
            }
            
            .game2048-notification.error {
                border: 2px solid #ef4444;
            }
            
            .game2048-notification.info {
                border: 2px solid #3b82f6;
            }
            
            .game2048-notification-icon {
                font-size: 1.8rem;
            }
            
            .game2048-notification-text {
                flex: 1;
                font-weight: bold;
                font-size: 1rem;
            }
            
            .game2048-notification.win .game2048-notification-text {
                color: #10b981;
            }
            
            .game2048-notification.error .game2048-notification-text {
                color: #ef4444;
            }
            
            .game2048-notification.info .game2048-notification-text {
                color: #3b82f6;
            }
            
            @media (max-width: 500px) {
                .grid-container {
                    gap: 8px;
                    padding: 8px;
                }
                
                .grid-cell {
                    font-size: 1.5rem;
                }
                
                .move-btn {
                    width: 50px;
                    height: 50px;
                    font-size: 1.3rem;
                }
                
                .control-btn {
                    padding: 10px 15px;
                    font-size: 0.9rem;
                }
            }
            
            @media (max-width: 400px) {
                .grid-cell {
                    font-size: 1.2rem;
                }
                
                .move-btn {
                    width: 45px;
                    height: 45px;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, adding 2048 styles');
    Game2048.addStyles();
});