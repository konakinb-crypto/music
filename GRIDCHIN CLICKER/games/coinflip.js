class CoinFlipGame {
    static gameActive = false;
    static isFlipping = false;
    static currentBet = 10;
    static playerChoice = null; // 'heads' или 'tails'
    static coinValue = null; // 'heads' или 'tails'
    static coinRotation = 0;
    static flipTimeout = null;
    static lastResults = [];

    // Конфигурация
    static minBet = 10;
    static maxBet = 10000;
    static winMultiplier = 1.9; // Выигрыш x1.9 (с учетом небольшого преимущества казино)

    static init() {
        this.setupEventListeners();
        this.updateDisplay();
        this.renderCoin(); // Рендерим 3D монету
        this.updateHistory();
    }

    static render(container) {
        container.innerHTML = `
            <div class="coinflip-container">
                <div class="coinflip-header">
                    <div class="game-info">
                        <div class="info-item">
                            <span class="info-label">Баланс:</span>
                            <span class="info-value" id="coinBalance">${window.gamesManager.playerCoins.toLocaleString()}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Ставка:</span>
                            <span class="info-value" id="currentBetCoin">${this.currentBet.toLocaleString()}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Выигрыш:</span>
                            <span class="info-value" id="lastWinCoin">0</span>
                        </div>
                    </div>
                    
                    <div class="game-rules">
                        <p>🪙 <strong>Орёл или решка:</strong></p>
                        <p>• Выберите сторону монеты (орёл или решка)</p>
                        <p>• Сделайте ставку и нажмите "Бросить"</p>
                        <p>• При выигрыше: ×${this.winMultiplier}</p>
                        <p>• Минимальная ставка: ${this.minBet} коинов</p>
                    </div>
                </div>
                
                <div class="coinflip-main">
                    <div class="coin-game-area">
                        <!-- 3D Монета -->
                        <div class="coin-container">
                            <div class="coin" id="coin3d">
                                <!-- 3D монета будет создана через JS -->
                            </div>
                            
                            <div class="coin-result" id="coinResult">
                                <div class="result-text">Выберите сторону и ставку</div>
                                <div class="result-value" id="resultValueCoin">-</div>
                            </div>
                        </div>
                        
                        <!-- Выбор стороны -->
                        <div class="side-selection">
                            <div class="selection-title">Выберите сторону:</div>
                            <div class="side-buttons">
                                <button class="side-btn heads-btn ${this.playerChoice === 'heads' ? 'active' : ''}" data-side="heads">
                                    <div class="side-icon">👑</div>
                                    <div class="side-label">Орёл</div>
                                </button>
                                
                                <button class="side-btn tails-btn ${this.playerChoice === 'tails' ? 'active' : ''}" data-side="tails">
                                    <div class="side-icon">🏛️</div>
                                    <div class="side-label">Решка</div>
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Управление ставкой -->
                    <div class="bet-controls">
                        <div class="bet-amount-control">
                            <div class="bet-label">Сумма ставки:</div>
                            <div class="bet-input-group">
                                <button class="bet-change-btn" id="decreaseBetCoin">-10</button>
                                <div class="bet-input-wrapper">
                                    <span class="bet-currency">₭</span>
                                    <input type="number" id="betInputCoin" value="${this.currentBet}" 
                                           min="${this.minBet}" max="${this.maxBet}" step="10">
                                </div>
                                <button class="bet-change-btn" id="increaseBetCoin">+10</button>
                            </div>
                        </div>
                        
                        <div class="quick-bets">
                            <button class="quick-bet" data-bet="10">10</button>
                            <button class="quick-bet" data-bet="50">50</button>
                            <button class="quick-bet" data-bet="100">100</button>
                            <button class="quick-bet" data-bet="500">500</button>
                            <button class="quick-bet" data-bet="1000">1000</button>
                        </div>
                    </div>
                    
                    <!-- Кнопка броска -->
                    <div class="game-controls">
                        <button class="flip-btn" id="flipBtn">
                            <span class="flip-btn-icon">🪙</span>
                            <span class="flip-btn-text">
                                <span id="flipBtnText">Бросить монету</span>
                                <span class="flip-bet-amount">(<span id="flipBetAmount">${this.currentBet}</span> ₭)</span>
                            </span>
                        </button>
                    </div>
                    
                    <!-- История -->
                    <div class="history-section">
                        <div class="history-title">Последние результаты:</div>
                        <div class="history-list" id="historyListCoin">
                            <!-- История будет добавляться здесь -->
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.renderCoin();
        this.updateHistory();
    }

    static renderCoin() {
        const coin = document.getElementById('coin3d');
        if (!coin) return;

        // Очищаем контейнер
        coin.innerHTML = '';
        
        // Создаем 3D монету
        const coin3d = document.createElement('div');
        coin3d.className = 'coin-3d';
        
        // Передняя сторона (орёл)
        const headsSide = document.createElement('div');
        headsSide.className = 'coin-side heads-side';
        headsSide.innerHTML = `
            <div class="coin-design">
                <div class="coin-icon">👑</div>
                <div class="coin-text">ОРЁЛ</div>
            </div>
        `;
        
        // Задняя сторона (решка)
        const tailsSide = document.createElement('div');
        tailsSide.className = 'coin-side tails-side';
        tailsSide.innerHTML = `
            <div class="coin-design">
                <div class="coin-icon">🏛️</div>
                <div class="coin-text">РЕШКА</div>
            </div>
        `;
        
        coin3d.appendChild(headsSide);
        coin3d.appendChild(tailsSide);
        coin.appendChild(coin3d);
    }

    static setupEventListeners() {
        setTimeout(() => {
            // Кнопки выбора стороны
            document.querySelectorAll('.side-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const side = e.currentTarget.dataset.side;
                    this.selectSide(side);
                });
            });

            // Кнопки изменения ставки
            const decreaseBtn = document.getElementById('decreaseBetCoin');
            const increaseBtn = document.getElementById('increaseBetCoin');
            const betInput = document.getElementById('betInputCoin');
            
            if (decreaseBtn) {
                decreaseBtn.addEventListener('click', () => this.changeBet(-10));
            }
            
            if (increaseBtn) {
                increaseBtn.addEventListener('click', () => this.changeBet(10));
            }
            
            if (betInput) {
                betInput.addEventListener('input', (e) => {
                    let value = parseInt(e.target.value) || this.minBet;
                    value = Math.max(this.minBet, Math.min(value, this.maxBet));
                    this.setBet(value);
                });
                
                betInput.addEventListener('blur', (e) => {
                    let value = parseInt(e.target.value) || this.minBet;
                    value = Math.max(this.minBet, Math.min(value, this.maxBet));
                    this.setBet(value);
                });
            }

            // Быстрые ставки
            document.querySelectorAll('.quick-bet').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const bet = parseInt(e.currentTarget.dataset.bet);
                    this.setBet(bet);
                });
            });

            // Кнопка броска
            const flipBtn = document.getElementById('flipBtn');
            if (flipBtn) {
                flipBtn.addEventListener('click', () => this.flipCoin());
            }
        }, 10);
    }

    static selectSide(side) {
        if (this.isFlipping) return;
        
        this.playerChoice = side;
        
        // Обновляем UI
        document.querySelectorAll('.side-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const selectedBtn = document.querySelector(`.side-btn[data-side="${side}"]`);
        if (selectedBtn) {
            selectedBtn.classList.add('active');
        }
        
        this.updateFlipButton();
    }

    static changeBet(amount) {
        let newBet = this.currentBet + amount;
        newBet = Math.max(this.minBet, Math.min(newBet, this.maxBet));
        this.setBet(newBet);
    }

    static setBet(amount) {
        this.currentBet = Math.max(this.minBet, Math.min(amount, this.maxBet));
        
        // Обновляем UI
        const betInput = document.getElementById('betInputCoin');
        if (betInput) betInput.value = this.currentBet;
        
        const currentBetEl = document.getElementById('currentBetCoin');
        if (currentBetEl) currentBetEl.textContent = this.currentBet.toLocaleString();
        
        const flipBetAmount = document.getElementById('flipBetAmount');
        if (flipBetAmount) flipBetAmount.textContent = this.currentBet.toLocaleString();
        
        // Проверяем, хватает ли денег
        this.updateFlipButton();
    }

    static updateFlipButton() {
        const flipBtn = document.getElementById('flipBtn');
        if (!flipBtn) return;

        const canFlip = window.gamesManager.hasEnoughCoins(this.currentBet) && 
                       this.playerChoice !== null && 
                       !this.isFlipping;
        
        flipBtn.disabled = !canFlip;
        flipBtn.style.opacity = canFlip ? '1' : '0.6';
        flipBtn.style.cursor = canFlip ? 'pointer' : 'not-allowed';
        
        // Обновляем текст кнопки
        const flipBtnText = document.getElementById('flipBtnText');
        if (flipBtnText) {
            if (!window.gamesManager.hasEnoughCoins(this.currentBet)) {
                flipBtnText.textContent = 'Недостаточно коинов';
            } else if (this.playerChoice === null) {
                flipBtnText.textContent = 'Выберите сторону';
            } else if (this.isFlipping) {
                flipBtnText.textContent = 'Монета крутится...';
            } else {
                flipBtnText.textContent = 'Бросить монету';
            }
        }
    }

    static updateDisplay() {
        const balanceEl = document.getElementById('coinBalance');
        if (balanceEl) {
            balanceEl.textContent = window.gamesManager.playerCoins.toLocaleString();
        }
        
        this.updateFlipButton();
    }

    static flipCoin() {
        if (this.isFlipping || !window.gamesManager.hasEnoughCoins(this.currentBet) || !this.playerChoice) {
            return;
        }

        // Списание ставки
        window.gamesManager.updateCoins(-this.currentBet);
        this.updateDisplay();

        // Начинаем анимацию
        this.isFlipping = true;
        
        // Блокируем кнопки
        const flipBtn = document.getElementById('flipBtn');
        if (flipBtn) {
            flipBtn.disabled = true;
            const flipBtnText = document.getElementById('flipBtnText');
            if (flipBtnText) flipBtnText.textContent = 'Монета крутится...';
        }
        
        // Обновляем результат
        const resultText = document.querySelector('.result-text');
        if (resultText) resultText.textContent = 'Монета крутится...';
        
        const resultValue = document.getElementById('resultValueCoin');
        if (resultValue) resultValue.textContent = '?';

        // Определяем результат (50/50 шанс)
        this.coinValue = Math.random() < 0.5 ? 'heads' : 'tails';
        
        // Анимация вращения монеты
        this.startCoinAnimation();
        
        // Задержка перед показом результата
        setTimeout(() => {
            this.showResult();
        }, 2000);
    }

    static startCoinAnimation() {
        const coin3d = document.querySelector('.coin-3d');
        if (!coin3d) return;

        // Сбрасываем предыдущие анимации
        coin3d.style.animation = 'none';
        coin3d.style.transform = 'rotateY(0deg)';
        
        // Даем время для сброса
        setTimeout(() => {
            // Запускаем анимацию вращения
            coin3d.style.animation = 'flipCoin 2s cubic-bezier(0.4, 2.1, 0.75, 0.9)';
            
            // После анимации показываем результат
            setTimeout(() => {
                if (this.coinValue === 'heads') {
                    coin3d.style.transform = 'rotateY(0deg)';
                } else {
                    coin3d.style.transform = 'rotateY(180deg)';
                }
            }, 2000);
        }, 10);
    }

    static showResult() {
        this.isFlipping = false;
        
        // Определяем, выиграл ли игрок
        const isWin = this.playerChoice === this.coinValue;
        const winAmount = isWin ? Math.floor(this.currentBet * this.winMultiplier) : 0;
        
        // Обновляем UI результата
        const resultText = document.querySelector('.result-text');
        const resultValue = document.getElementById('resultValueCoin');
        
        if (resultText && resultValue) {
            const sideName = this.coinValue === 'heads' ? 'Орёл 👑' : 'Решка 🏛️';
            
            if (isWin) {
                resultText.innerHTML = '<span style="color: #10b981;">🎉 ПОБЕДА!</span>';
                resultValue.textContent = `${sideName} +${winAmount.toLocaleString()} ₭`;
                
                // Начисляем выигрыш
                window.gamesManager.updateCoins(winAmount);
                
                this.showNotification('💰', `Вы выиграли ${winAmount.toLocaleString()} коинов!`, 'win');
            } else {
                resultText.innerHTML = '<span style="color: #ef4444;">😔 ПРОИГРЫШ</span>';
                resultValue.textContent = `${sideName} (-${this.currentBet.toLocaleString()} ₭)`;
                
                this.showNotification('🔄', 'Повезёт в следующий раз!', 'error');
            }
        }
        
        // Добавляем в историю
        this.addToHistory(isWin, winAmount);
        
        // Обновляем дисплей
        const lastWinEl = document.getElementById('lastWinCoin');
        if (lastWinEl) lastWinEl.textContent = winAmount > 0 ? winAmount.toLocaleString() : '0';
        
        // Разблокируем кнопку
        this.updateDisplay();
        this.updateHistory();
    }

    static addToHistory(isWin, winAmount) {
        // Сохраняем последние 10 результатов
        const result = {
            side: this.coinValue,
            win: isWin,
            amount: winAmount,
            time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        };
        
        this.lastResults.unshift(result);
        if (this.lastResults.length > 10) {
            this.lastResults.pop();
        }
        
        this.updateHistory();
    }

    static updateHistory() {
        const historyList = document.getElementById('historyListCoin');
        if (!historyList) return;

        historyList.innerHTML = '';
        
        this.lastResults.forEach(result => {
            const historyItem = document.createElement('div');
            historyItem.className = `history-item ${result.win ? 'win' : 'lose'}`;
            
            const sideIcon = result.side === 'heads' ? '👑' : '🏛️';
            const sideText = result.side === 'heads' ? 'Орёл' : 'Решка';
            
            historyItem.innerHTML = `
                <div class="history-side">
                    <span class="history-icon">${sideIcon}</span>
                    <span class="history-text">${sideText}</span>
                </div>
                <div class="history-details">
                    <span class="history-time">${result.time}</span>
                    <span class="history-amount ${result.win ? 'win' : 'lose'}">
                        ${result.win ? '+' + result.amount.toLocaleString() : '0'}
                    </span>
                </div>
            `;
            
            historyList.appendChild(historyItem);
        });
    }

    static showNotification(icon, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `coinflip-notification ${type}`;
        notification.innerHTML = `
            <div class="coinflip-notification-icon">${icon}</div>
            <div class="coinflip-notification-text">${message}</div>
        `;
        
        const gameArea = document.querySelector('.coinflip-main');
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
        this.isFlipping = false;
        
        if (this.flipTimeout) {
            clearTimeout(this.flipTimeout);
            this.flipTimeout = null;
        }
    }

    static addStyles() {
        if (document.getElementById('coinflipStyles')) return;

        const style = document.createElement('style');
        style.id = 'coinflipStyles';
        style.textContent = `
            .coinflip-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
                height: 100%;
            }
            
            .coinflip-header {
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
                background: rgba(234, 179, 8, 0.1);
                border-radius: 15px;
                padding: 12px;
                border: 1px solid rgba(234, 179, 8, 0.3);
            }
            
            .game-rules p {
                color: #fbbf24;
                font-size: 0.9rem;
                margin-bottom: 5px;
                line-height: 1.4;
            }
            
            .game-rules p:first-child {
                font-weight: bold;
                color: #eab308;
                font-size: 0.95rem;
                margin-bottom: 8px;
            }
            
            .coinflip-main {
                display: flex;
                flex-direction: column;
                gap: 20px;
                flex: 1;
            }
            
            .coin-game-area {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                flex-direction: column;
                gap: 20px;
                align-items: center;
            }
            
            .coin-container {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 15px;
                width: 100%;
            }
            
            .coin {
                width: 150px;
                height: 150px;
                perspective: 1000px;
            }
            
            .coin-3d {
                width: 100%;
                height: 100%;
                position: relative;
                transform-style: preserve-3d;
                transition: transform 0.5s ease-out;
            }
            
            .coin-side {
                position: absolute;
                width: 100%;
                height: 100%;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                backface-visibility: hidden;
                border: 8px solid #fbbf24;
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                box-shadow: 
                    inset 0 0 20px rgba(0, 0, 0, 0.1),
                    0 10px 30px rgba(0, 0, 0, 0.3);
            }
            
            .heads-side {
                transform: rotateY(0deg);
            }
            
            .tails-side {
                transform: rotateY(180deg);
            }
            
            .coin-design {
                text-align: center;
                padding: 10px;
            }
            
            .coin-icon {
                font-size: 3.5rem;
                margin-bottom: 10px;
            }
            
            .coin-text {
                font-size: 1.2rem;
                font-weight: bold;
                color: #1e293b;
                text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.5);
            }
            
            @keyframes flipCoin {
                0% {
                    transform: rotateY(0deg) rotateX(0deg);
                }
                25% {
                    transform: rotateY(90deg) rotateX(180deg);
                }
                50% {
                    transform: rotateY(180deg) rotateX(0deg);
                }
                75% {
                    transform: rotateY(270deg) rotateX(180deg);
                }
                100% {
                    transform: rotateY(360deg) rotateX(0deg);
                }
            }
            
            .coin-result {
                text-align: center;
                padding: 15px 20px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 15px;
                border: 2px solid rgba(255, 255, 255, 0.2);
                min-width: 200px;
            }
            
            .result-text {
                font-size: 1.1rem;
                font-weight: bold;
                margin-bottom: 8px;
                min-height: 25px;
            }
            
            .result-value {
                font-size: 1.2rem;
                color: #fbbf24;
                font-weight: bold;
            }
            
            .side-selection {
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: center;
                width: 100%;
            }
            
            .selection-title {
                color: #cbd5e1;
                font-size: 1rem;
                font-weight: 600;
            }
            
            .side-buttons {
                display: flex;
                gap: 20px;
                justify-content: center;
                width: 100%;
            }
            
            .side-btn {
                flex: 1;
                max-width: 150px;
                background: rgba(255, 255, 255, 0.05);
                border: 2px solid rgba(255, 255, 255, 0.1);
                border-radius: 15px;
                padding: 15px;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 10px;
            }
            
            .side-btn:hover {
                background: rgba(255, 255, 255, 0.08);
                transform: translateY(-2px);
            }
            
            .side-btn:active {
                transform: scale(0.95);
            }
            
            .side-btn.active {
                transform: scale(1.05);
                box-shadow: 0 5px 20px rgba(251, 191, 36, 0.3);
            }
            
            .heads-btn.active {
                background: linear-gradient(135deg, rgba(251, 191, 36, 0.2) 0%, rgba(245, 158, 11, 0.1) 100%);
                border-color: #fbbf24;
            }
            
            .tails-btn.active {
                background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(29, 78, 216, 0.1) 100%);
                border-color: #3b82f6;
            }
            
            .side-icon {
                font-size: 2.5rem;
            }
            
            .side-label {
                font-weight: bold;
                font-size: 1.1rem;
            }
            
            .heads-btn .side-label {
                color: #fbbf24;
            }
            
            .tails-btn .side-label {
                color: #3b82f6;
            }
            
            .bet-controls {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .bet-amount-control {
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: center;
            }
            
            .bet-label {
                color: #cbd5e1;
                font-size: 1rem;
                font-weight: 600;
            }
            
            .bet-input-group {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .bet-change-btn {
                background: rgba(59, 130, 246, 0.2);
                border: 1px solid rgba(59, 130, 246, 0.3);
                color: #60a5fa;
                padding: 8px 12px;
                border-radius: 8px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 0.9rem;
                min-width: 60px;
            }
            
            .bet-change-btn:active {
                transform: scale(0.95);
                background: rgba(59, 130, 246, 0.3);
            }
            
            .bet-input-wrapper {
                position: relative;
            }
            
            .bet-currency {
                position: absolute;
                left: 12px;
                top: 50%;
                transform: translateY(-50%);
                color: #fbbf24;
                font-weight: bold;
                font-size: 1.1rem;
            }
            
            #betInputCoin {
                background: rgba(255, 255, 255, 0.1);
                border: 2px solid #8b5cf6;
                color: white;
                padding: 8px 8px 8px 30px;
                border-radius: 8px;
                text-align: center;
                font-size: 1.1rem;
                font-weight: bold;
                width: 120px;
                -moz-appearance: textfield;
            }
            
            #betInputCoin::-webkit-outer-spin-button,
            #betInputCoin::-webkit-inner-spin-button {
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
                background: rgba(139, 92, 246, 0.2);
                border: 1px solid rgba(139, 92, 246, 0.3);
                color: #a78bfa;
                padding: 8px 12px;
                border-radius: 12px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 0.9rem;
                min-width: 60px;
            }
            
            .quick-bet:active {
                transform: scale(0.95);
                background: rgba(139, 92, 246, 0.3);
            }
            
            .game-controls {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .flip-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                border: none;
                color: white;
                padding: 18px;
                border-radius: 15px;
                font-size: 1.2rem;
                font-weight: bold;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 12px;
                transition: all 0.3s ease;
                width: 100%;
            }
            
            .flip-btn:disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.6;
            }
            
            .flip-btn:active:not(:disabled) {
                transform: scale(0.98);
                box-shadow: 0 2px 20px rgba(245, 158, 11, 0.4);
            }
            
            .flip-btn-text {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 2px;
                font-size: 1rem;
            }
            
            .flip-bet-amount {
                font-size: 0.9rem;
                opacity: 0.9;
            }
            
            .flip-btn-icon {
                font-size: 1.8rem;
            }
            
            .history-section {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            
            .history-title {
                color: #cbd5e1;
                font-size: 0.95rem;
                font-weight: 600;
            }
            
            .history-list {
                display: flex;
                flex-direction: column;
                gap: 6px;
                max-height: 120px;
                overflow-y: auto;
                padding-right: 5px;
            }
            
            .history-list::-webkit-scrollbar {
                width: 4px;
            }
            
            .history-list::-webkit-scrollbar-track {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
            }
            
            .history-list::-webkit-scrollbar-thumb {
                background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
                border-radius: 10px;
            }
            
            .history-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 8px;
                padding: 8px 10px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-left: 3px solid #64748b;
            }
            
            .history-item.win {
                border-left-color: #10b981;
                background: rgba(16, 185, 129, 0.1);
            }
            
            .history-item.lose {
                border-left-color: #ef4444;
                background: rgba(239, 68, 68, 0.1);
            }
            
            .history-side {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .history-icon {
                font-size: 1.2rem;
            }
            
            .history-text {
                font-weight: bold;
                font-size: 0.9rem;
            }
            
            .history-item.win .history-text {
                color: #10b981;
            }
            
            .history-item.lose .history-text {
                color: #ef4444;
            }
            
            .history-details {
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 2px;
            }
            
            .history-time {
                color: #94a3b8;
                font-size: 0.75rem;
            }
            
            .history-amount {
                font-weight: bold;
                font-size: 0.85rem;
            }
            
            .history-amount.win {
                color: #10b981;
            }
            
            .history-amount.lose {
                color: #ef4444;
            }
            
            /* Уведомления */
            .coinflip-notification {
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
                min-width: 280px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .coinflip-notification.show {
                transform: translateX(-50%) translateY(0);
            }
            
            .coinflip-notification.win {
                border: 2px solid #10b981;
            }
            
            .coinflip-notification.error {
                border: 2px solid #ef4444;
            }
            
            .coinflip-notification.info {
                border: 2px solid #3b82f6;
            }
            
            .coinflip-notification-icon {
                font-size: 1.8rem;
            }
            
            .coinflip-notification-text {
                flex: 1;
                font-weight: bold;
                font-size: 1rem;
            }
            
            .coinflip-notification.win .coinflip-notification-text {
                color: #10b981;
            }
            
            .coinflip-notification.error .coinflip-notification-text {
                color: #ef4444;
            }
            
            .coinflip-notification.info .coinflip-notification-text {
                color: #3b82f6;
            }
            
            @media (max-width: 500px) {
                .coin {
                    width: 120px;
                    height: 120px;
                }
                
                .coin-icon {
                    font-size: 2.5rem;
                }
                
                .coin-text {
                    font-size: 1rem;
                }
                
                .side-buttons {
                    flex-direction: column;
                    align-items: center;
                }
                
                .side-btn {
                    max-width: 200px;
                    width: 100%;
                }
                
                .flip-btn {
                    padding: 15px;
                    font-size: 1rem;
                }
                
                .quick-bets {
                    gap: 5px;
                }
                
                .quick-bet {
                    min-width: 55px;
                    padding: 6px 8px;
                    font-size: 0.85rem;
                }
            }
            
            @media (max-width: 400px) {
                .coin {
                    width: 100px;
                    height: 100px;
                }
                
                .coin-icon {
                    font-size: 2rem;
                }
                
                .bet-change-btn {
                    min-width: 50px;
                    padding: 6px 8px;
                    font-size: 0.8rem;
                }
                
                #betInputCoin {
                    width: 100px;
                    font-size: 1rem;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Добавляем стили при загрузке
document.addEventListener('DOMContentLoaded', () => {
    CoinFlipGame.addStyles();
});