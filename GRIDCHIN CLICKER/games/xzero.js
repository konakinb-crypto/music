class XZeroGame {
    static gameActive = false;
    static currentPlayer = 'X';
    static board = Array(9).fill('');
    static scores = { wins: 0, losses: 0, draws: 0 };
    static entryFee = 300;
    static winReward = 1500;
    static drawReward = 100;
    static isAgainstBot = true;
    static difficulty = 'easy';

    static init() {
        this.setupEventListeners();
        this.updateDisplay();
        this.loadScores();
        this.updateBoard();
    }

    static render(container) {
        container.innerHTML = `
            <div class="xzero-game-container">
                <div class="xzero-game-header">
                    <div class="game-info">
                        <div class="info-item">
                            <span class="info-label">Статистика:</span>
                            <span class="info-value" id="statsDisplay">Побед: 0 | Поражений: 0 | Ничьих: 0</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Текущий ход:</span>
                            <span class="info-value" id="currentTurn">Игрок (X)</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Награда:</span>
                            <span class="info-value" id="rewardInfo">Победа: 1500 | Ничья: 100</span>
                        </div>
                    </div>
                    
                    <div class="game-rules">
                        <p>🎯 Правила: соберите 3 в ряд по горизонтали, вертикали или диагонали</p>
                        <p>💰 Вход: <strong>300 коинов + 1 фишка</strong> | Победа: <strong>1500 коинов</strong> | Ничья: <strong>100 коинов</strong></p>
                        <p>🤖 Бот: играет за O, иногда поддаётся 😉</p>
                    </div>
                </div>
                
                <div class="xzero-game-main">
                    <div class="game-board">
                        <div class="board-grid" id="boardGrid">
                            ${Array(9).fill().map((_, i) => `
                                <div class="cell" data-index="${i}"></div>
                            `).join('')}
                        </div>
                        
                        <div class="game-status">
                            <div class="status-message" id="statusMessage">
                                Нажмите "Начать игру" для старта!
                            </div>
                            <div class="player-indicator">
                                <div class="player-x ${this.currentPlayer === 'X' ? 'active' : ''}">
                                    <span class="player-icon">❌</span>
                                    <span class="player-label">Вы (X)</span>
                                </div>
                                <div class="player-o ${this.currentPlayer === 'O' ? 'active' : ''}">
                                    <span class="player-icon">⭕</span>
                                    <span class="player-label">Бот (O)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="game-controls">
                        <div class="control-row">
                            <button class="control-btn start-btn" id="startBtn">
                                <i class="fas fa-play"></i>
                                Начать игру (300 коинов + 1 фишка)
                            </button>
                            <button class="control-btn restart-btn" id="restartBtn" disabled>
                                <i class="fas fa-redo"></i>
                                Заново
                            </button>
                        </div>
                        
                        <div class="difficulty-controls">
                            <div class="difficulty-label">Сложность бота:</div>
                            <div class="difficulty-buttons">
                                <button class="difficulty-btn ${this.difficulty === 'easy' ? 'active' : ''}" data-difficulty="easy">
                                    Лёгкий
                                </button>
                                <button class="difficulty-btn ${this.difficulty === 'medium' ? 'active' : ''}" data-difficulty="medium">
                                    Средний
                                </button>
                                <button class="difficulty-btn ${this.difficulty === 'hard' ? 'active' : ''}" data-difficulty="hard">
                                    Сложный
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.updateBoard();
    }

    static setupEventListeners() {
        setTimeout(() => {
            const startBtn = document.getElementById('startBtn');
            if (startBtn) {
                startBtn.addEventListener('click', () => this.startGame());
            }

            const restartBtn = document.getElementById('restartBtn');
            if (restartBtn) {
                restartBtn.addEventListener('click', () => this.restartGame());
            }

            document.querySelectorAll('.difficulty-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.setDifficulty(e.target.dataset.difficulty);
                });
            });

            document.querySelectorAll('.cell').forEach(cell => {
                cell.addEventListener('click', (e) => {
                    if (!this.gameActive || this.currentPlayer !== 'X') return;
                    
                    const index = parseInt(e.target.dataset.index);
                    this.makeMove(index);
                });
                
                cell.style.cursor = 'pointer';
                cell.style.minHeight = '80px';
            });
        }, 10);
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

        this.board.fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;

        document.getElementById('startBtn').disabled = true;
        document.getElementById('restartBtn').disabled = false;
        document.getElementById('statusMessage').textContent = 'Ваш ход! Поставьте ❌';
        
        this.updateBoard();
        this.updateDisplay();
        
        this.showNotification('🎮', 'Игра началась! Ваш ход первым.', 'info');
    }

    static restartGame() {
        this.board.fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;

        document.getElementById('statusMessage').textContent = 'Ваш ход! Поставьте ❌';
        this.updateBoard();
        this.updateDisplay();
        
        this.showNotification('🔄', 'Новая игра начата!', 'info');
    }

    static setDifficulty(difficulty) {
        this.difficulty = difficulty;
        
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.difficulty === difficulty) {
                btn.classList.add('active');
            }
        });
        
        this.showNotification('⚙️', `Сложность изменена: ${this.getDifficultyName(difficulty)}`, 'info');
    }

    static getDifficultyName(difficulty) {
        const names = {
            'easy': 'Лёгкий',
            'medium': 'Средний',
            'hard': 'Сложный'
        };
        return names[difficulty] || difficulty;
    }

    static makeMove(index) {
        if (!this.gameActive || this.board[index] !== '') return;

        this.board[index] = 'X';
        this.updateBoard();

        if (this.checkWin('X')) {
            this.endGame('win');
            return;
        }

        if (this.isBoardFull()) {
            this.endGame('draw');
            return;
        }

        this.currentPlayer = 'O';
        this.updateDisplay();
        document.getElementById('statusMessage').textContent = 'Ход бота...';

        setTimeout(() => {
            this.botMove();
        }, 800);
    }

    static botMove() {
        if (!this.gameActive || this.currentPlayer !== 'O') return;

        let moveIndex = this.getBotMove();

        if (moveIndex !== -1) {
            this.board[moveIndex] = 'O';
            this.updateBoard();

            if (this.checkWin('O')) {
                this.endGame('loss');
                return;
            }

            if (this.isBoardFull()) {
                this.endGame('draw');
                return;
            }

            this.currentPlayer = 'X';
            document.getElementById('statusMessage').textContent = 'Ваш ход! Поставьте ❌';
        }

        this.updateDisplay();
    }

    static getBotMove() {
        const emptyCells = this.board
            .map((cell, index) => cell === '' ? index : -1)
            .filter(index => index !== -1);

        if (emptyCells.length === 0) return -1;

        switch(this.difficulty) {
            case 'easy':
                return this.getEasyBotMove(emptyCells);
            case 'medium':
                return this.getMediumBotMove(emptyCells);
            case 'hard':
                return this.getHardBotMove(emptyCells);
            default:
                return this.getEasyBotMove(emptyCells);
        }
    }

    static getEasyBotMove(emptyCells) {
        const rand = Math.random();
        
        if (rand < 0.3) {
            const winningMove = this.findWinningMove('O');
            if (winningMove !== -1) return winningMove;
            
            const blockingMove = this.findWinningMove('X');
            if (blockingMove !== -1) return blockingMove;
            
            if (this.board[4] === '') return 4;
        }
        
        return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }

    static getMediumBotMove(emptyCells) {
        const rand = Math.random();
        
        if (rand < 0.6) {
            const winningMove = this.findWinningMove('O');
            if (winningMove !== -1) return winningMove;
            
            const blockingMove = this.findWinningMove('X');
            if (blockingMove !== -1) return blockingMove;
            
            if (this.board[4] === '') return 4;
            
            const corners = [0, 2, 6, 8].filter(i => this.board[i] === '');
            if (corners.length > 0) {
                return corners[Math.floor(Math.random() * corners.length)];
            }
        }
        
        return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }

    static getHardBotMove(emptyCells) {
        const rand = Math.random();
        
        if (rand < 0.8) {
            const winningMove = this.findWinningMove('O');
            if (winningMove !== -1) return winningMove;
            
            const blockingMove = this.findWinningMove('X');
            if (blockingMove !== -1) return blockingMove;
            
            const bestMove = this.minimax(this.board, 'O').index;
            if (bestMove !== -1 && this.board[bestMove] === '') {
                return bestMove;
            }
        }
        
        return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }

    static findWinningMove(player) {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (const line of lines) {
            const [a, b, c] = line;
            const cells = [this.board[a], this.board[b], this.board[c]];
            
            if (cells.filter(cell => cell === player).length === 2) {
                const emptyIndex = line.findIndex(i => this.board[i] === '');
                if (emptyIndex !== -1) {
                    return line[emptyIndex];
                }
            }
        }
        
        return -1;
    }

    static minimax(board, player) {
        const availableMoves = board
            .map((cell, index) => cell === '' ? index : -1)
            .filter(index => index !== -1);

        if (this.checkWin('X')) return { score: -10 };
        if (this.checkWin('O')) return { score: 10 };
        if (availableMoves.length === 0) return { score: 0 };

        const moves = [];

        for (const move of availableMoves) {
            const newBoard = [...board];
            newBoard[move] = player;
            
            const result = this.minimax(newBoard, player === 'O' ? 'X' : 'O');
            moves.push({
                index: move,
                score: result.score
            });
        }

        let bestMove;
        if (player === 'O') {
            let bestScore = -Infinity;
            for (const move of moves) {
                if (move.score > bestScore) {
                    bestScore = move.score;
                    bestMove = move;
                }
            }
        } else {
            let bestScore = Infinity;
            for (const move of moves) {
                if (move.score < bestScore) {
                    bestScore = move.score;
                    bestMove = move;
                }
            }
        }

        return bestMove;
    }

    static checkWin(player) {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        return lines.some(line => 
            line.every(index => this.board[index] === player)
        );
    }

    static isBoardFull() {
        return this.board.every(cell => cell !== '');
    }

    static endGame(result) {
        this.gameActive = false;
        
        let message = '';
        let reward = 0;
        let notificationIcon = '';
        let notificationMessage = '';

        switch(result) {
            case 'win':
                this.scores.wins++;
                reward = this.winReward;
                message = '🎉 Победа! Вы выиграли!';
                notificationIcon = '🏆';
                notificationMessage = `Победа! +${reward} коинов`;
                window.gamesManager.updateCoins(reward);
                break;
                
            case 'loss':
                this.scores.losses++;
                message = '😔 Поражение. Бот победил.';
                notificationIcon = '🤖';
                notificationMessage = 'Бот победил. Попробуйте ещё!';
                break;
                
            case 'draw':
                this.scores.draws++;
                reward = this.drawReward;
                message = '🤝 Ничья!';
                notificationIcon = '⚖️';
                notificationMessage = `Ничья! +${reward} коинов`;
                window.gamesManager.updateCoins(reward);
                break;
        }

        document.getElementById('statusMessage').textContent = message;
        document.getElementById('startBtn').disabled = false;
        document.getElementById('restartBtn').disabled = false;
        
        this.saveScores();
        this.updateDisplay();
        this.showNotification(notificationIcon, notificationMessage, 
                             result === 'win' ? 'win' : result === 'loss' ? 'error' : 'info');
    }

    static updateBoard() {
        const cells = document.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            cell.textContent = this.board[index] === 'X' ? '❌' : 
                              this.board[index] === 'O' ? '⭕' : '';
            cell.className = `cell ${this.board[index].toLowerCase()}`;
        });
    }

    static updateDisplay() {
        const statsDisplay = document.getElementById('statsDisplay');
        if (statsDisplay) {
            statsDisplay.textContent = 
                `Побед: ${this.scores.wins} | Поражений: ${this.scores.losses} | Ничьих: ${this.scores.draws}`;
        }
        
        const currentTurn = document.getElementById('currentTurn');
        if (currentTurn) {
            currentTurn.textContent = 
                this.currentPlayer === 'X' ? 'Игрок (X)' : 'Бот (O)';
        }
        
        document.querySelectorAll('.player-x, .player-o').forEach(el => {
            el.classList.remove('active');
        });
        
        if (this.currentPlayer === 'X') {
            const playerX = document.querySelector('.player-x');
            if (playerX) playerX.classList.add('active');
        } else {
            const playerO = document.querySelector('.player-o');
            if (playerO) playerO.classList.add('active');
        }
    }

    static showNotification(icon, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `xzero-notification ${type}`;
        notification.innerHTML = `
            <div class="xzero-notification-icon">${icon}</div>
            <div class="xzero-notification-text">${message}</div>
        `;
        
        const gameArea = document.querySelector('.xzero-game-main');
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

    static loadScores() {
        const saved = localStorage.getItem('xzeroScores');
        if (saved) {
            this.scores = JSON.parse(saved);
        }
    }

    static saveScores() {
        localStorage.setItem('xzeroScores', JSON.stringify(this.scores));
    }

    static cleanup() {
        this.gameActive = false;
    }

    static addStyles() {
        if (document.getElementById('xzeroStyles')) return;

        const style = document.createElement('style');
        style.id = 'xzeroStyles';
        style.textContent = `
            .xzero-game-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
                height: 100%;
            }
            
            .xzero-game-header {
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
                font-size: 0.9rem;
                line-height: 1.3;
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
            
            .xzero-game-main {
                display: flex;
                flex-direction: column;
                gap: 20px;
                flex: 1;
            }
            
            .game-board {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                flex-direction: column;
                gap: 20px;
            }
            
            .board-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                grid-template-rows: repeat(3, 1fr);
                gap: 15px;
                aspect-ratio: 1;
                width: 100%;
                max-width: 400px;
                min-height: 300px;
                margin: 0 auto;
            }
            
            .cell {
                background: rgba(255, 255, 255, 0.1);
                border-radius: 15px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 4rem;
                cursor: pointer;
                transition: all 0.3s ease;
                border: 2px solid transparent;
                min-height: 80px;
                min-width: 80px;
            }
            
            .cell:hover {
                background: rgba(255, 255, 255, 0.15);
                transform: scale(0.98);
            }
            
            .cell:active {
                transform: scale(0.95);
            }
            
            .cell.x {
                color: #ef4444;
                border-color: rgba(239, 68, 68, 0.3);
                text-shadow: 0 0 10px rgba(239, 68, 68, 0.5);
            }
            
            .cell.o {
                color: #3b82f6;
                border-color: rgba(59, 130, 246, 0.3);
                text-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
            }
            
            .game-status {
                display: flex;
                flex-direction: column;
                gap: 15px;
                align-items: center;
            }
            
            .status-message {
                background: rgba(255, 255, 255, 0.1);
                border-radius: 15px;
                padding: 15px;
                text-align: center;
                font-weight: bold;
                font-size: 1.1rem;
                color: #fbbf24;
                width: 100%;
                max-width: 400px;
            }
            
            .player-indicator {
                display: flex;
                gap: 20px;
                justify-content: center;
            }
            
            .player-x, .player-o {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
                padding: 15px 25px;
                border-radius: 15px;
                background: rgba(255, 255, 255, 0.05);
                border: 2px solid transparent;
                transition: all 0.3s ease;
                min-width: 120px;
            }
            
            .player-x.active {
                background: rgba(239, 68, 68, 0.1);
                border-color: rgba(239, 68, 68, 0.3);
                transform: scale(1.05);
                box-shadow: 0 0 15px rgba(239, 68, 68, 0.3);
            }
            
            .player-o.active {
                background: rgba(59, 130, 246, 0.1);
                border-color: rgba(59, 130, 246, 0.3);
                transform: scale(1.05);
                box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
            }
            
            .player-icon {
                font-size: 2.5rem;
            }
            
            .player-label {
                font-weight: bold;
                font-size: 1rem;
            }
            
            .player-x .player-label {
                color: #ef4444;
            }
            
            .player-o .player-label {
                color: #3b82f6;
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
            
            .control-row {
                display: flex;
                gap: 15px;
                justify-content: center;
            }
            
            .control-btn {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 15px 25px;
                border: none;
                border-radius: 15px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 1rem;
                flex: 1;
                justify-content: center;
                max-width: 250px;
            }
            
            .start-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                color: white;
                font-size: 1.1rem;
            }
            
            .restart-btn {
                background: rgba(59, 130, 246, 0.2);
                color: #60a5fa;
                border: 1px solid rgba(59, 130, 246, 0.3);
            }
            
            .control-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
                transform: none !important;
            }
            
            .control-btn:active:not(:disabled) {
                transform: scale(0.95);
            }
            
            .difficulty-controls {
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: center;
            }
            
            .difficulty-label {
                color: #cbd5e1;
                font-size: 1rem;
                font-weight: 600;
            }
            
            .difficulty-buttons {
                display: flex;
                gap: 10px;
            }
            
            .difficulty-btn {
                padding: 12px 24px;
                border-radius: 15px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                color: #cbd5e1;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 0.95rem;
            }
            
            .difficulty-btn.active {
                background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
                color: white;
                border-color: transparent;
            }
            
            .difficulty-btn:active {
                transform: scale(0.95);
            }
            
            .xzero-notification {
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
                min-width: 300px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .xzero-notification.show {
                transform: translateX(-50%) translateY(0);
            }
            
            .xzero-notification.win {
                border: 2px solid #10b981;
            }
            
            .xzero-notification.error {
                border: 2px solid #ef4444;
            }
            
            .xzero-notification.info {
                border: 2px solid #3b82f6;
            }
            
            .xzero-notification-icon {
                font-size: 2rem;
            }
            
            .xzero-notification-text {
                flex: 1;
                font-weight: bold;
                font-size: 1.1rem;
            }
            
            @media (max-width: 500px) {
                .board-grid {
                    max-width: 350px;
                    min-height: 250px;
                }
                
                .cell {
                    font-size: 3.5rem;
                    min-height: 70px;
                    min-width: 70px;
                }
                
                .control-row {
                    flex-direction: column;
                    align-items: center;
                }
                
                .control-btn {
                    max-width: 100%;
                    width: 100%;
                    padding: 18px 25px;
                }
                
                .difficulty-buttons {
                    flex-direction: column;
                    width: 100%;
                }
                
                .difficulty-btn {
                    width: 100%;
                    text-align: center;
                    padding: 15px;
                }
            }
            
            @media (max-width: 400px) {
                .board-grid {
                    max-width: 300px;
                    min-height: 220px;
                }
                
                .cell {
                    font-size: 3rem;
                    min-height: 60px;
                    min-width: 60px;
                }
                
                .player-x, .player-o {
                    min-width: 100px;
                    padding: 12px 20px;
                }
                
                .player-icon {
                    font-size: 2rem;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    XZeroGame.addStyles();
});