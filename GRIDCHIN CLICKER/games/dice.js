class DiceGame {
    static isRolling = false;
    static currentBet = 10;
    static diceValue = 1;
    static rotation = 0;
    static rollInterval = null;
    static resultTimeout = null;

    static init() {
        this.setupEventListeners();
        this.renderDice();
        this.updateBetDisplay();
    }

    static render(container) {
        container.innerHTML = `
            <div class="dice-game-container">
                <div class="dice-game-info">
                    <div class="game-rules">
                        <h3>Правила:</h3>
                        <p>• Поставь любое количество коинов</p>
                        <p>• Если выпадет 1, 3 или 5 - вы выигрываете x2</p>
                        <p>• При других значениях - проигрываете ставку</p>
                    </div>
                    
                    <div class="balance-info">
                        <div class="balance">
                            <span>Ваш баланс:</span>
                            <span class="balance-amount">${window.gamesManager.playerCoins.toLocaleString()}</span>
                        </div>
                        <div class="current-bet">
                            <span>Текущая ставка:</span>
                            <span class="bet-amount" id="currentBet">10</span>
                        </div>
                    </div>
                </div>
                
                <div class="dice-game-area">
                    <div class="dice-container">
                        <div class="dice" id="dice3d">
                            <!-- 3D куб будет создан через JS -->
                        </div>
                        
                        <div class="dice-result" id="diceResult">
                            <span class="result-text">Ждем ставку...</span>
                            <span class="result-value">1</span>
                        </div>
                    </div>
                    
                    <div class="bet-controls">
                        <div class="bet-buttons">
                            <button class="bet-btn" data-change="-100">-100</button>
                            <button class="bet-btn" data-change="-10">-10</button>
                            <button class="bet-btn" data-change="-1">-1</button>
                            <input type="number" id="betInput" value="10" min="10" step="1">
                            <button class="bet-btn" data-change="+1">+1</button>
                            <button class="bet-btn" data-change="+10">+10</button>
                            <button class="bet-btn" data-change="+100">+100</button>
                        </div>
                        
                        <div class="quick-bets">
                            <button class="quick-bet" data-bet="10">10</button>
                            <button class="quick-bet" data-bet="50">50</button>
                            <button class="quick-bet" data-bet="100">100</button>
                            <button class="quick-bet" data-bet="500">500</button>
                            <button class="quick-bet" data-bet="1000">1000</button>
                        </div>
                    </div>
                    
                    <button class="roll-btn" id="rollBtn">
                        <span class="btn-text">Крутить за <span id="betAmount">10</span> коинов</span>
                        <span class="btn-icon">🎲</span>
                    </button>
                </div>
            </div>
        `;
    }

    static setupEventListeners() {
        // Кнопки изменения ставки
        document.querySelectorAll('.bet-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const change = parseInt(e.target.dataset.change);
                this.changeBet(change);
            });
        });

        // Быстрые ставки
        document.querySelectorAll('.quick-bet').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bet = parseInt(e.target.dataset.bet);
                this.setBet(bet);
            });
        });

        // Ввод ставки
        const betInput = document.getElementById('betInput');
        if (betInput) {
            betInput.addEventListener('input', (e) => {
                let value = parseInt(e.target.value) || 10;
                value = Math.max(10, value);
                value = Math.min(value, window.gamesManager.playerCoins);
                this.setBet(value);
            });
        }

        // Кнопка броска
        const rollBtn = document.getElementById('rollBtn');
        if (rollBtn) {
            rollBtn.addEventListener('click', () => {
                if (!this.isRolling) {
                    this.rollDice();
                }
            });
        }
    }

    static changeBet(amount) {
        let newBet = this.currentBet + amount;
        newBet = Math.max(10, newBet);
        newBet = Math.min(newBet, window.gamesManager.playerCoins);
        this.setBet(newBet);
    }

    static setBet(amount) {
        this.currentBet = Math.max(10, amount);
        document.getElementById('betInput').value = this.currentBet;
        this.updateBetDisplay();
    }

    static updateBetDisplay() {
        document.getElementById('currentBet').textContent = this.currentBet.toLocaleString();
        document.getElementById('betAmount').textContent = this.currentBet.toLocaleString();
        
        const rollBtn = document.getElementById('rollBtn');
        if (rollBtn) {
            const canPlay = window.gamesManager.hasEnoughCoins(this.currentBet);
            rollBtn.disabled = !canPlay;
            rollBtn.style.opacity = canPlay ? '1' : '0.6';
        }
    }

    static renderDice() {
        const dice = document.getElementById('dice3d');
        if (!dice) return;

        // Создаем 3D куб
        dice.innerHTML = '';
        const cube = document.createElement('div');
        cube.className = 'cube';
        
        // 6 сторон куба
        const sides = [
            { value: 1, dots: [[0, 0]] },
            { value: 2, dots: [[-1, -1], [1, 1]] },
            { value: 3, dots: [[-1, -1], [0, 0], [1, 1]] },
            { value: 4, dots: [[-1, -1], [1, -1], [-1, 1], [1, 1]] },
            { value: 5, dots: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]] },
            { value: 6, dots: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }
        ];

        sides.forEach((side, index) => {
            const face = document.createElement('div');
            face.className = `face face-${index + 1}`;
            
            // Создаем точки на грани
            side.dots.forEach(dot => {
                const dotEl = document.createElement('div');
                dotEl.className = 'dot';
                dotEl.style.left = `${50 + dot[0] * 25}%`;
                dotEl.style.top = `${50 + dot[1] * 25}%`;
                face.appendChild(dotEl);
            });
            
            cube.appendChild(face);
        });
        
        dice.appendChild(cube);
    }

    static rollDice() {
        if (this.isRolling || !window.gamesManager.hasEnoughCoins(this.currentBet)) return;

        // Списание ставки
        window.gamesManager.updateCoins(-this.currentBet);
        this.updateBetDisplay();

        // Начинаем вращение
        this.isRolling = true;
        const dice = document.querySelector('.cube');
        const resultDisplay = document.querySelector('.result-text');
        const rollBtn = document.getElementById('rollBtn');
        
        if (rollBtn) rollBtn.disabled = true;
        if (resultDisplay) resultDisplay.textContent = 'Крутим...';

        // Звук броска
        this.playRollSound();

        // Анимация вращения
        this.rotation += 360 * 5; // 5 полных оборотов
        dice.style.transition = 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        dice.style.transform = `rotateX(${this.rotation}deg) rotateY(${this.rotation * 0.7}deg) rotateZ(${this.rotation * 0.3}deg)`;

        // Определяем результат
        setTimeout(() => {
            this.diceValue = Math.floor(Math.random() * 6) + 1;
            this.showResult();
        }, 3000);
    }

    static showResult() {
        const cube = document.querySelector('.cube');
        const resultDisplay = document.querySelector('.result-text');
        const resultValue = document.querySelector('.result-value');
        const rollBtn = document.getElementById('rollBtn');
        
        // Останавливаем вращение и показываем нужную грань
        cube.style.transition = 'transform 0.5s ease-out';
        
        // Поворачиваем куб чтобы показать нужную грань
        switch(this.diceValue) {
            case 1: cube.style.transform = 'rotateX(0deg) rotateY(0deg)'; break;
            case 2: cube.style.transform = 'rotateX(0deg) rotateY(-90deg)'; break;
            case 3: cube.style.transform = 'rotateX(-90deg) rotateY(0deg)'; break;
            case 4: cube.style.transform = 'rotateX(90deg) rotateY(0deg)'; break;
            case 5: cube.style.transform = 'rotateX(0deg) rotateY(90deg)'; break;
            case 6: cube.style.transform = 'rotateX(180deg) rotateY(0deg)'; break;
        }

        // Показываем результат
        if (resultDisplay) resultDisplay.textContent = 'Результат:';
        if (resultValue) resultValue.textContent = this.diceValue;

        // Определяем выигрыш
        const isWin = [1, 3, 5].includes(this.diceValue);
        const winAmount = isWin ? this.currentBet * 2 : 0;
        
        setTimeout(() => {
            this.isRolling = false;
            if (rollBtn) rollBtn.disabled = false;
            
            // Показываем результат
            this.showResultMessage(isWin, winAmount);
            
            // Начисляем выигрыш
            if (isWin) {
                window.gamesManager.updateCoins(winAmount);
                this.updateBetDisplay();
            }
        }, 1000);
    }

    static showResultMessage(isWin, amount) {
        const resultDisplay = document.querySelector('.result-text');
        if (!resultDisplay) return;

        if (isWin) {
            resultDisplay.innerHTML = `<span style="color: #10b981;">ПОБЕДА! +${amount.toLocaleString()}</span>`;
            this.showNotification('🎉', `Вы выиграли ${amount.toLocaleString()} коинов!`, 'win');
        } else {
            resultDisplay.innerHTML = '<span style="color: #ef4444;">ПРОИГРЫШ</span>';
            this.showNotification('😔', 'Попробуйте еще раз!', 'lose');
        }
    }

    static playRollSound() {
        const sound = document.getElementById('diceSound');
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log("Dice sound error:", e));
        }
    }

    static showNotification(icon, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `dice-notification ${type}`;
        notification.innerHTML = `
            <div class="dice-notification-icon">${icon}</div>
            <div class="dice-notification-text">${message}</div>
        `;
        
        const gameArea = document.querySelector('.dice-game-area');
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
        if (this.rollInterval) {
            clearInterval(this.rollInterval);
            this.rollInterval = null;
        }
        
        if (this.resultTimeout) {
            clearTimeout(this.resultTimeout);
            this.resultTimeout = null;
        }
        
        this.isRolling = false;
    }

    // Добавляем стили для игры в кости
    static addStyles() {
        if (document.getElementById('diceStyles')) return;

        const style = document.createElement('style');
        style.id = 'diceStyles';
        style.textContent = `
            .dice-game-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
                height: 100%;
            }
            
            .dice-game-info {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .game-rules {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .game-rules h3 {
                color: #fbbf24;
                margin-bottom: 10px;
                font-size: 1.1rem;
            }
            
            .game-rules p {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin-bottom: 5px;
                line-height: 1.4;
            }
            
            .balance-info {
                display: flex;
                justify-content: space-between;
                gap: 15px;
            }
            
            .balance, .current-bet {
                flex: 1;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 12px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .balance span:first-child,
            .current-bet span:first-child {
                display: block;
                color: #94a3b8;
                font-size: 0.9rem;
                margin-bottom: 5px;
            }
            
            .balance-amount {
                color: #fbbf24;
                font-weight: bold;
                font-size: 1.2rem;
            }
            
            .bet-amount {
                color: #3b82f6;
                font-weight: bold;
                font-size: 1.2rem;
            }
            
            .dice-game-area {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }
            
            .dice-container {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 15px;
            }
            
            /* 3D куб */
            .dice {
                width: 150px;
                height: 150px;
                position: relative;
                perspective: 1000px;
            }
            
            .cube {
                width: 100%;
                height: 100%;
                position: relative;
                transform-style: preserve-3d;
                transform: rotateX(0deg) rotateY(0deg);
                transition: transform 0.5s;
            }
            
            .face {
                position: absolute;
                width: 100%;
                height: 100%;
                background: white;
                border: 2px solid #333;
                border-radius: 10px;
                display: flex;
                justify-content: center;
                align-items: center;
                box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.1);
            }
            
            .dot {
                position: absolute;
                width: 20px;
                height: 20px;
                background: #1e293b;
                border-radius: 50%;
                transform: translate(-50%, -50%);
            }
            
            /* Позиции граней куба */
            .face-1 { transform: translateZ(75px); }
            .face-2 { transform: rotateY(-90deg) translateZ(75px); }
            .face-3 { transform: rotateX(90deg) translateZ(75px); }
            .face-4 { transform: rotateX(-90deg) translateZ(75px); }
            .face-5 { transform: rotateY(90deg) translateZ(75px); }
            .face-6 { transform: rotateX(180deg) translateZ(75px); }
            
            .dice-result {
                text-align: center;
                padding: 10px 20px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 15px;
                border: 2px solid rgba(255, 255, 255, 0.2);
            }
            
            .result-text {
                display: block;
                font-size: 1rem;
                color: #cbd5e1;
                margin-bottom: 5px;
            }
            
            .result-value {
                font-size: 2rem;
                font-weight: bold;
                color: #fbbf24;
                display: block;
            }
            
            .bet-controls {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .bet-buttons {
                display: flex;
                align-items: center;
                gap: 5px;
                flex-wrap: wrap;
                justify-content: center;
            }
            
            .bet-btn {
                background: rgba(59, 130, 246, 0.2);
                border: 1px solid rgba(59, 130, 246, 0.3);
                color: #60a5fa;
                padding: 8px 12px;
                border-radius: 10px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                min-width: 50px;
            }
            
            .bet-btn:active {
                transform: scale(0.95);
                background: rgba(59, 130, 246, 0.3);
            }
            
            #betInput {
                background: rgba(255, 255, 255, 0.1);
                border: 2px solid #4f46e5;
                color: white;
                padding: 10px;
                border-radius: 10px;
                text-align: center;
                font-size: 1.1rem;
                font-weight: bold;
                width: 80px;
                -moz-appearance: textfield;
            }
            
            #betInput::-webkit-outer-spin-button,
            #betInput::-webkit-inner-spin-button {
                -webkit-appearance: none;
                margin: 0;
            }
            
            .quick-bets {
                display: flex;
                gap: 8px;
                justify-content: center;
                flex-wrap: wrap;
            }
            
            .quick-bet {
                background: rgba(245, 158, 11, 0.2);
                border: 1px solid rgba(245, 158, 11, 0.3);
                color: #fbbf24;
                padding: 8px 15px;
                border-radius: 20px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            
            .quick-bet:active {
                transform: scale(0.95);
                background: rgba(245, 158, 11, 0.3);
            }
            
            .roll-btn {
                background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
                border: none;
                color: white;
                padding: 20px;
                border-radius: 20px;
                font-size: 1.2rem;
                font-weight: bold;
                cursor: pointer;
                display: flex;
                justify-content: space-between;
                align-items: center;
                transition: all 0.3s ease;
                margin-top: 10px;
            }
            
            .roll-btn:disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.6;
            }
            
            .roll-btn:active:not(:disabled) {
                transform: scale(0.98);
                box-shadow: 0 2px 20px rgba(139, 92, 246, 0.4);
            }
            
            .btn-text {
                flex: 1;
                text-align: left;
            }
            
            .btn-icon {
                font-size: 1.8rem;
            }
            
            /* Уведомления */
            .dice-notification {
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
            
            .dice-notification.show {
                transform: translateX(-50%) translateY(0);
            }
            
            .dice-notification.win {
                border: 2px solid #10b981;
            }
            
            .dice-notification.lose {
                border: 2px solid #ef4444;
            }
            
            .dice-notification-icon {
                font-size: 1.8rem;
            }
            
            .dice-notification-text {
                flex: 1;
                font-weight: bold;
                font-size: 1rem;
            }
            
            .dice-notification.win .dice-notification-text {
                color: #10b981;
            }
            
            .dice-notification.lose .dice-notification-text {
                color: #ef4444;
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Добавляем стили при загрузке
document.addEventListener('DOMContentLoaded', () => {
    DiceGame.addStyles();
});