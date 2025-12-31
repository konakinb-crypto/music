class SlotsGame {
    static gameActive = false;
    static isSpinning = false;
    static currentBet = 100;
    static minBet = 10;
    static maxBet = 10000;
    static balance = 0;
    static symbols = ['🍋', '🍒', '🍊', '🍇', '🍉', '⭐', '7️⃣'];
    static results = [null, null, null];
    static spinDuration = 1500;

    // Множители выигрыша
    static multipliers = {
        'three_of_a_kind': 2,      // Три одинаковых
        'two_of_a_kind': 1.5,      // Два одинаковых
        'three_sevens': 3,         // Три семерки
        'no_win': 0                // Проигрыш
    };

    static init() {
        this.balance = window.gamesManager.playerCoins;
        this.setupEventListeners();
        this.updateDisplay();
        this.showInitialSymbols();
    }

    static render(container) {
        container.innerHTML = `
            <div class="slots-game-container">
                <div class="slots-game-header">
                    <div class="game-info">
                        <div class="info-item">
                            <span class="info-label">Баланс:</span>
                            <span class="info-value" id="slotsBalance">${this.balance.toLocaleString()}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Ставка:</span>
                            <span class="info-value" id="currentBetAmount">${this.currentBet}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Выигрыш:</span>
                            <span class="info-value" id="lastWin">0</span>
                        </div>
                    </div>
                    
                    <div class="game-rules">
                        <p>🎰 <strong>Правила:</strong></p>
                        <p>• 3 разных = проигрыш</p>
                        <p>• 2 одинаковых = ×1.5</p>
                        <p>• 3 одинаковых = ×2</p>
                        <p>• 3 семёрки (7️⃣) = ×3</p>
                    </div>
                </div>
                
                <div class="slots-game-main">
                    <div class="slot-machine">
                        <div class="slot-frame">
                            <div class="reels-container">
                                <div class="reel" id="reel1">
                                    <div class="slot-symbol">🍒</div>
                                </div>
                                <div class="reel" id="reel2">
                                    <div class="slot-symbol">🍊</div>
                                </div>
                                <div class="reel" id="reel3">
                                    <div class="slot-symbol">🍇</div>
                                </div>
                            </div>
                            <div class="win-line"></div>
                        </div>
                        
                        <div class="slot-result">
                            <div class="result-message" id="resultMessage">Сделайте ставку и крутите!</div>
                            <div class="result-win" id="resultWin">Выигрыш: 0</div>
                        </div>
                    </div>
                    
                    <div class="bet-controls">
                        <div class="bet-amount-control">
                            <div class="bet-label">Ставка:</div>
                            <div class="bet-input-group">
                                <button class="bet-change-btn" id="decreaseBet">-10</button>
                                <input type="number" id="betInput" value="${this.currentBet}" 
                                       min="${this.minBet}" max="${this.maxBet}" step="10">
                                <button class="bet-change-btn" id="increaseBet">+10</button>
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
                    
                    <div class="game-controls">
                        <button class="spin-btn" id="spinBtn">
                            <span class="spin-btn-icon">🎰</span>
                            <span class="spin-btn-text">КРУТИТЬ (<span id="spinBetAmount">${this.currentBet}</span> коинов)</span>
                        </button>
                    </div>
                    
                    <div class="history-section">
                        <div class="history-title">Последние игры:</div>
                        <div class="history-list" id="historyList">
                            <!-- История будет добавляться здесь -->
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.showInitialSymbols();
    }

    static setupEventListeners() {
        setTimeout(() => {
            // Кнопка спина
            const spinBtn = document.getElementById('spinBtn');
            if (spinBtn) {
                spinBtn.addEventListener('click', () => this.spin());
            }

            // Изменение ставки
            const betInput = document.getElementById('betInput');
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

            // Кнопки изменения ставки
            document.getElementById('decreaseBet')?.addEventListener('click', () => {
                this.changeBet(-10);
            });
            
            document.getElementById('increaseBet')?.addEventListener('click', () => {
                this.changeBet(10);
            });

            // Быстрые ставки
            document.querySelectorAll('.quick-bet').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const bet = parseInt(e.target.dataset.bet);
                    this.setBet(bet);
                });
            });
        }, 10);
    }

    static showInitialSymbols() {
        // Показываем случайные символы при загрузке
        const reels = document.querySelectorAll('.reel .slot-symbol');
        reels.forEach((symbol, index) => {
            const randomSymbol = this.symbols[Math.floor(Math.random() * this.symbols.length)];
            symbol.textContent = randomSymbol;
            this.results[index] = randomSymbol;
        });
    }

    static changeBet(amount) {
        let newBet = this.currentBet + amount;
        newBet = Math.max(this.minBet, Math.min(newBet, this.maxBet));
        this.setBet(newBet);
    }

    static setBet(amount) {
        this.currentBet = amount;
        
        // Обновляем UI
        const betInput = document.getElementById('betInput');
        if (betInput) betInput.value = this.currentBet;
        
        const currentBetAmount = document.getElementById('currentBetAmount');
        if (currentBetAmount) currentBetAmount.textContent = this.currentBet.toLocaleString();
        
        const spinBetAmount = document.getElementById('spinBetAmount');
        if (spinBetAmount) spinBetAmount.textContent = this.currentBet.toLocaleString();
        
        // Проверяем, хватает ли денег
        this.updateSpinButton();
    }

    static updateSpinButton() {
        const spinBtn = document.getElementById('spinBtn');
        if (!spinBtn) return;

        const canSpin = window.gamesManager.hasEnoughCoins(this.currentBet);
        spinBtn.disabled = !canSpin || this.isSpinning;
        spinBtn.style.opacity = canSpin ? '1' : '0.6';
        spinBtn.style.cursor = canSpin && !this.isSpinning ? 'pointer' : 'not-allowed';
    }

    static updateDisplay() {
        this.balance = window.gamesManager.playerCoins;
        
        const balanceEl = document.getElementById('slotsBalance');
        if (balanceEl) {
            balanceEl.textContent = this.balance.toLocaleString();
        }
        
        this.updateSpinButton();
    }

    static spin() {
        if (this.isSpinning || !window.gamesManager.hasEnoughCoins(this.currentBet)) {
            return;
        }

        // Списание ставки
        window.gamesManager.updateCoins(-this.currentBet);
        this.updateDisplay();

        // Начинаем вращение
        this.isSpinning = true;
        
        // Генерируем результаты ДО начала анимации
        this.results = [
            this.symbols[Math.floor(Math.random() * this.symbols.length)],
            this.symbols[Math.floor(Math.random() * this.symbols.length)],
            this.symbols[Math.floor(Math.random() * this.symbols.length)]
        ];
        
        // Блокируем кнопку
        const spinBtn = document.getElementById('spinBtn');
        if (spinBtn) {
            spinBtn.disabled = true;
            spinBtn.innerHTML = '<span class="spin-btn-icon">🌀</span><span class="spin-btn-text">КРУТИТСЯ...</span>';
        }

        // Очищаем результат
        const resultMessage = document.getElementById('resultMessage');
        if (resultMessage) resultMessage.textContent = 'Крутим...';
        
        const resultWin = document.getElementById('resultWin');
        if (resultWin) resultWin.textContent = 'Выигрыш: 0';

        // Анимация вращения
        this.startSpinAnimation();

        // Через заданное время останавливаем и показываем результат
        setTimeout(() => {
            this.stopSpinAnimation();
            this.calculateResult();
        }, this.spinDuration);
    }

    static startSpinAnimation() {
        const reels = document.querySelectorAll('.reel .slot-symbol');
        
        // Запускаем анимацию для каждого барабана
        reels.forEach((symbol, index) => {
            // Сначала быстро меняем символы для эффекта вращения
            let spinCount = 0;
            const maxSpins = 20 + index * 3; // Каждый следующий барабан крутится дольше
            
            const spinInterval = setInterval(() => {
                const randomSymbol = this.symbols[Math.floor(Math.random() * this.symbols.length)];
                symbol.textContent = randomSymbol;
                symbol.classList.add('spinning');
                
                spinCount++;
                
                if (spinCount >= maxSpins) {
                    clearInterval(spinInterval);
                    symbol.classList.remove('spinning');
                    
                    // Устанавливаем ПРЕДВАРИТЕЛЬНО сгенерированный результат
                    const finalSymbol = this.results[index];
                    
                    // Небольшая задержка перед показом финального символа
                    setTimeout(() => {
                        symbol.textContent = finalSymbol;
                        symbol.classList.add('stopped');
                        
                        // Убираем класс через секунду
                        setTimeout(() => {
                            symbol.classList.remove('stopped');
                        }, 1000);
                    }, 100);
                }
            }, 50 + index * 20); // Разная скорость для каждого барабана
        });
    }

    static stopSpinAnimation() {
        // Уже обработано в startSpinAnimation
    }

    static calculateResult() {
        const [a, b, c] = this.results;
        let multiplier = 0;
        let message = '';
        let winType = 'no_win';

        // Проверяем комбинации
        if (a === '7️⃣' && b === '7️⃣' && c === '7️⃣') {
            // Три семерки
            multiplier = this.multipliers.three_sevens;
            message = '🎉 ДЖЕКПОТ! Три семёрки! 🎉';
            winType = 'three_sevens';
        } else if (a === b && b === c) {
            // Три одинаковых
            multiplier = this.multipliers.three_of_a_kind;
            message = `✨ Три одинаковых (${a})! ✨`;
            winType = 'three_of_a_kind';
        } else if (a === b || b === c || a === c) {
            // Два одинаковых
            multiplier = this.multipliers.two_of_a_kind;
            const sameSymbol = a === b ? a : b === c ? b : a;
            message = `👍 Два одинаковых (${sameSymbol})!`;
            winType = 'two_of_a_kind';
        } else {
            // Проигрыш
            multiplier = this.multipliers.no_win;
            message = '😔 Увы, повезёт в следующий раз!';
            winType = 'no_win';
        }

        // Вычисляем выигрыш
        const winAmount = Math.floor(this.currentBet * multiplier);
        
        // Начисляем выигрыш ТОЛЬКО если есть выигрыш
        if (winAmount > 0) {
            window.gamesManager.updateCoins(winAmount);
        }
        // Если проигрыш, ставка уже списана в методе spin()

        // Обновляем UI
        const resultMessage = document.getElementById('resultMessage');
        if (resultMessage) resultMessage.textContent = message;
        
        const resultWin = document.getElementById('resultWin');
        if (resultWin) resultWin.textContent = `Выигрыш: ${winAmount.toLocaleString()}`;
        
        const lastWin = document.getElementById('lastWin');
        if (lastWin) lastWin.textContent = winAmount.toLocaleString();

        // Подсвечиваем выигрышные символы только при выигрыше
        if (winAmount > 0) {
            this.highlightWinningSymbols();
        }

        // Добавляем в историю
        this.addToHistory(this.results, winAmount, winType);

        // Разблокируем кнопку
        this.isSpinning = false;
        const spinBtn = document.getElementById('spinBtn');
        if (spinBtn) {
            spinBtn.disabled = false;
            spinBtn.innerHTML = '<span class="spin-btn-icon">🎰</span><span class="spin-btn-text">КРУТИТЬ (<span id="spinBetAmount">' + this.currentBet + '</span> коинов)</span>';
        }
        
        // Обновляем баланс
        this.updateDisplay();

        // Показываем уведомление
        if (winAmount > 0) {
            this.showNotification('💰', `Выигрыш: ${winAmount.toLocaleString()} коинов!`, 'win');
        } else {
            this.showNotification('😔', `Проигрыш: ${this.currentBet.toLocaleString()} коинов`, 'error');
        }
    }

    static highlightWinningSymbols() {
        const symbols = document.querySelectorAll('.slot-symbol');
        symbols.forEach(symbol => {
            symbol.classList.add('win');
        });
        
        // Убираем подсветку через 2 секунды
        setTimeout(() => {
            symbols.forEach(symbol => {
                symbol.classList.remove('win');
            });
        }, 2000);
    }

    static addToHistory(results, winAmount, winType) {
        const historyList = document.getElementById('historyList');
        if (!historyList) return;

        const historyItem = document.createElement('div');
        historyItem.className = `history-item ${winType}`;
        
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const symbols = results.join(' ');
        
        historyItem.innerHTML = `
            <div class="history-symbols">${symbols}</div>
            <div class="history-details">
                <span class="history-time">${time}</span>
                <span class="history-amount ${winAmount > 0 ? 'win' : 'lose'}">
                    ${winAmount > 0 ? '+' + winAmount.toLocaleString() : '0'}
                </span>
            </div>
        `;
        
        // Добавляем в начало
        historyList.insertBefore(historyItem, historyList.firstChild);
        
        // Ограничиваем историю 5 последними записями
        const items = historyList.querySelectorAll('.history-item');
        if (items.length > 5) {
            items[items.length - 1].remove();
        }
    }

    static showNotification(icon, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `slots-notification ${type}`;
        notification.innerHTML = `
            <div class="slots-notification-icon">${icon}</div>
            <div class="slots-notification-text">${message}</div>
        `;
        
        const gameArea = document.querySelector('.slots-game-main');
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
        this.isSpinning = false;
    }

    // Добавляем стили для игры
    static addStyles() {
        if (document.getElementById('slotsStyles')) return;

        const style = document.createElement('style');
        style.id = 'slotsStyles';
        style.textContent = `
            .slots-game-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
                height: 100%;
            }
            
            .slots-game-header {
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
                min-width: 110px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 12px;
                padding: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                text-align: center;
            }
            
            .info-label {
                display: block;
                color: #94a3b8;
                font-size: 0.8rem;
                margin-bottom: 4px;
            }
            
            .info-value {
                display: block;
                color: #fbbf24;
                font-weight: bold;
                font-size: 1rem;
            }
            
            .game-rules {
                background: rgba(16, 185, 129, 0.1);
                border-radius: 12px;
                padding: 12px;
                border: 1px solid rgba(16, 185, 129, 0.3);
            }
            
            .game-rules p {
                color: #34d399;
                font-size: 0.85rem;
                margin-bottom: 4px;
                line-height: 1.3;
            }
            
            .game-rules p:first-child {
                font-weight: bold;
                color: #10b981;
                font-size: 0.9rem;
                margin-bottom: 6px;
            }
            
            .slots-game-main {
                display: flex;
                flex-direction: column;
                gap: 20px;
                flex: 1;
            }
            
            .slot-machine {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 20px;
            }
            
            .slot-frame {
                position: relative;
                background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
                border-radius: 15px;
                padding: 25px 20px;
                border: 3px solid #8b5cf6;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                width: 100%;
                max-width: 350px;
            }
            
            .reels-container {
                display: flex;
                justify-content: center;
                gap: 15px;
                position: relative;
            }
            
            .reel {
                flex: 1;
                background: rgba(0, 0, 0, 0.3);
                border-radius: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 100px;
                max-width: 100px;
                border: 2px solid rgba(255, 255, 255, 0.2);
                overflow: hidden;
                position: relative;
            }
            
            .slot-symbol {
                font-size: 3.5rem;
                transition: all 0.2s ease;
                text-align: center;
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .slot-symbol.spinning {
                animation: spin 0.1s infinite;
            }
            
            .slot-symbol.stopped {
                transform: scale(1.2);
            }
            
            .slot-symbol.win {
                animation: winPulse 0.5s infinite alternate;
            }
            
            .win-line {
                position: absolute;
                top: 50%;
                left: 10px;
                right: 10px;
                height: 4px;
                background: linear-gradient(90deg, 
                    transparent, 
                    #f59e0b, 
                    #f59e0b, 
                    #f59e0b,
                    transparent);
                transform: translateY(-50%);
                z-index: 2;
                pointer-events: none;
                box-shadow: 0 0 10px rgba(245, 158, 11, 0.5);
            }
            
            .slot-result {
                background: rgba(255, 255, 255, 0.1);
                border-radius: 12px;
                padding: 15px;
                text-align: center;
                width: 100%;
                max-width: 350px;
            }
            
            .result-message {
                color: #fbbf24;
                font-size: 1.1rem;
                font-weight: bold;
                margin-bottom: 8px;
                min-height: 25px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .result-win {
                color: #10b981;
                font-size: 1.2rem;
                font-weight: bold;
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
            
            #betInput {
                background: rgba(255, 255, 255, 0.1);
                border: 2px solid #8b5cf6;
                color: white;
                padding: 8px;
                border-radius: 8px;
                text-align: center;
                font-size: 1.1rem;
                font-weight: bold;
                width: 100px;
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
            
            .spin-btn {
                background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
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
            
            .spin-btn:disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.6;
            }
            
            .spin-btn:active:not(:disabled) {
                transform: scale(0.98);
                box-shadow: 0 2px 20px rgba(239, 68, 68, 0.4);
            }
            
            .spin-btn-text {
                font-size: 1.1rem;
            }
            
            .spin-btn-icon {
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
            
            .history-item.three_sevens {
                border-left-color: #f59e0b;
                background: rgba(245, 158, 11, 0.1);
            }
            
            .history-item.three_of_a_kind {
                border-left-color: #8b5cf6;
                background: rgba(139, 92, 246, 0.1);
            }
            
            .history-item.two_of_a_kind {
                border-left-color: #3b82f6;
                background: rgba(59, 130, 246, 0.1);
            }
            
            .history-item.no_win {
                border-left-color: #ef4444;
                background: rgba(239, 68, 68, 0.1);
            }
            
            .history-symbols {
                font-size: 1.1rem;
                letter-spacing: 3px;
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
            
            .history-item.three_sevens .history-amount,
            .history-item.three_of_a_kind .history-amount,
            .history-item.two_of_a_kind .history-amount,
            .history-amount.win {
                color: #10b981;
            }
            
            .history-item.no_win .history-amount,
            .history-amount.lose {
                color: #ef4444;
            }
            
            /* Анимации */
            @keyframes spin {
                0% { transform: translateY(-10px); opacity: 0.8; }
                50% { transform: translateY(0); opacity: 1; }
                100% { transform: translateY(10px); opacity: 0.8; }
            }
            
            @keyframes winPulse {
                0% { transform: scale(1); box-shadow: 0 0 0 rgba(245, 158, 11, 0.4); }
                100% { transform: scale(1.1); box-shadow: 0 0 20px rgba(245, 158, 11, 0.8); }
            }
            
            /* Уведомления */
            .slots-notification {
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
            
            .slots-notification.show {
                transform: translateX(-50%) translateY(0);
            }
            
            .slots-notification.win {
                border: 2px solid #10b981;
            }
            
            .slots-notification.error {
                border: 2px solid #ef4444;
            }
            
            .slots-notification.info {
                border: 2px solid #3b82f6;
            }
            
            .slots-notification-icon {
                font-size: 1.8rem;
            }
            
            .slots-notification-text {
                flex: 1;
                font-weight: bold;
                font-size: 1rem;
            }
            
            .slots-notification.win .slots-notification-text {
                color: #10b981;
            }
            
            .slots-notification.error .slots-notification-text {
                color: #ef4444;
            }
            
            .slots-notification.info .slots-notification-text {
                color: #3b82f6;
            }
            
            @media (max-width: 500px) {
                .slot-frame {
                    max-width: 320px;
                    padding: 20px 15px;
                }
                
                .reel {
                    min-height: 90px;
                    max-width: 90px;
                }
                
                .slot-symbol {
                    font-size: 3rem;
                }
                
                .quick-bets {
                    gap: 5px;
                }
                
                .quick-bet {
                    min-width: 55px;
                    padding: 6px 8px;
                    font-size: 0.85rem;
                }
                
                .spin-btn {
                    padding: 15px;
                    font-size: 1.1rem;
                }
                
                .history-symbols {
                    font-size: 1rem;
                    letter-spacing: 2px;
                }
            }
            
            @media (max-width: 400px) {
                .slot-frame {
                    max-width: 300px;
                    padding: 15px 10px;
                }
                
                .reels-container {
                    gap: 10px;
                }
                
                .reel {
                    min-height: 80px;
                    max-width: 80px;
                }
                
                .slot-symbol {
                    font-size: 2.5rem;
                }
                
                .bet-change-btn {
                    min-width: 50px;
                    padding: 6px 8px;
                    font-size: 0.8rem;
                }
                
                #betInput {
                    width: 80px;
                    font-size: 1rem;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Добавляем стили при загрузке
document.addEventListener('DOMContentLoaded', () => {
    SlotsGame.addStyles();
});