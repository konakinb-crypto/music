class BlackjackGame {
    static gameActive = false;
    static playerHand = [];
    static dealerHand = [];
    static deck = [];
    static currentBet = 100;
    static playerScore = 0;
    static dealerScore = 0;
    static gameResult = null; // 'win', 'lose', 'push', 'blackjack'
    static canDouble = false;
    static canSplit = false;

    // Масти карт
    static suits = ['♠️', '♥️', '♦️', '♣️'];
    static values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

    static init() {
        this.setupEventListeners();
        this.updateDisplay();
    }

    static render(container) {
        container.innerHTML = `
            <div class="blackjack-container">
                <div class="blackjack-header">
                    <div class="game-info">
                        <div class="info-item">
                            <span class="info-label">Ставка:</span>
                            <span class="info-value" id="currentBetBJ">100</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Баланс:</span>
                            <span class="info-value" id="balanceBJ">0</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Выигрыш:</span>
                            <span class="info-value" id="winAmountBJ">0</span>
                        </div>
                    </div>
                    
                    <div class="game-rules">
                        <p>🎯 <strong>Правила Блекджека:</strong></p>
                        <p>• Цель: набрать ближе к 21, чем дилер</p>
                        <p>• Карты: 2-10 = номинал, JQK = 10, A = 1 или 11</p>
                        <p>• Блекджек (21 с двумя картами) = ×1.5</p>
                        <p>• Перебор (>21) = проигрыш</p>
                    </div>
                </div>
                
                <div class="blackjack-main">
                    <div class="game-table">
                        <!-- Рука дилера -->
                        <div class="hand-section dealer-hand">
                            <div class="hand-label">
                                <span>Дилер</span>
                                <span class="hand-score" id="dealerScore">0</span>
                            </div>
                            <div class="hand-cards" id="dealerCards">
                                <!-- Карты дилера -->
                            </div>
                        </div>
                        
                        <!-- Статус игры -->
                        <div class="game-status" id="gameStatusBJ">
                            <div class="status-message">Сделайте ставку и нажмите "Раздать"</div>
                            <div class="status-actions" id="gameActions">
                                <!-- Кнопки действий -->
                            </div>
                        </div>
                        
                        <!-- Рука игрока -->
                        <div class="hand-section player-hand">
                            <div class="hand-label">
                                <span>Игрок</span>
                                <span class="hand-score" id="playerScore">0</span>
                            </div>
                            <div class="hand-cards" id="playerCards">
                                <!-- Карты игрока -->
                            </div>
                        </div>
                    </div>
                    
                    <div class="game-controls">
                        <div class="bet-controls">
                            <div class="bet-input-group">
                                <button class="bet-change-btn" id="decreaseBetBJ">-10</button>
                                <div class="bet-input-wrapper">
                                    <span class="bet-currency">₭</span>
                                    <input type="number" id="betInputBJ" value="100" min="10" step="10">
                                </div>
                                <button class="bet-change-btn" id="increaseBetBJ">+10</button>
                            </div>
                            
                            <div class="quick-bets">
                                <button class="quick-bet" data-bet="10">10</button>
                                <button class="quick-bet" data-bet="50">50</button>
                                <button class="quick-bet" data-bet="100">100</button>
                                <button class="quick-bet" data-bet="500">500</button>
                                <button class="quick-bet" data-bet="1000">1000</button>
                            </div>
                        </div>
                        
                        <div class="action-controls">
                            <div class="action-row">
                                <button class="action-btn deal-btn" id="dealBtn">
                                    <i class="fas fa-play"></i>
                                    Раздать (<span id="dealBetAmount">100</span> ₭)
                                </button>
                            </div>
                            
                            <div class="action-row" id="gameActionsRow" style="display: none;">
                                <button class="action-btn hit-btn" id="hitBtn">
                                    <i class="fas fa-plus"></i>
                                    Взять
                                </button>
                                <button class="action-btn stand-btn" id="standBtn">
                                    <i class="fas fa-hand-paper"></i>
                                    Хватит
                                </button>
                                <button class="action-btn double-btn" id="doubleBtn">
                                    <i class="fas fa-times-circle"></i>
                                    Удвоить
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="history-section">
                        <div class="history-title">Последние игры:</div>
                        <div class="history-list" id="historyListBJ">
                            <!-- История будет добавляться здесь -->
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    static setupEventListeners() {
        setTimeout(() => {
            // Кнопки изменения ставки
            const decreaseBtn = document.getElementById('decreaseBetBJ');
            const increaseBtn = document.getElementById('increaseBetBJ');
            const betInput = document.getElementById('betInputBJ');
            
            if (decreaseBtn) {
                decreaseBtn.addEventListener('click', () => this.changeBet(-10));
            }
            
            if (increaseBtn) {
                increaseBtn.addEventListener('click', () => this.changeBet(10));
            }
            
            if (betInput) {
                betInput.addEventListener('input', (e) => {
                    let value = parseInt(e.target.value) || 10;
                    value = Math.max(10, value);
                    value = Math.min(value, window.gamesManager.playerCoins);
                    this.setBet(value);
                });
            }

            // Быстрые ставки
            document.querySelectorAll('.quick-bet').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const bet = parseInt(e.target.dataset.bet);
                    this.setBet(bet);
                });
            });

            // Кнопка раздачи
            const dealBtn = document.getElementById('dealBtn');
            if (dealBtn) {
                dealBtn.addEventListener('click', () => this.dealCards());
            }

            // Кнопки действий во время игры
            const hitBtn = document.getElementById('hitBtn');
            if (hitBtn) {
                hitBtn.addEventListener('click', () => this.playerHit());
            }

            const standBtn = document.getElementById('standBtn');
            if (standBtn) {
                standBtn.addEventListener('click', () => this.playerStand());
            }

            const doubleBtn = document.getElementById('doubleBtn');
            if (doubleBtn) {
                doubleBtn.addEventListener('click', () => this.playerDouble());
            }
        }, 10);
    }

    static changeBet(amount) {
        let newBet = this.currentBet + amount;
        newBet = Math.max(10, newBet);
        newBet = Math.min(newBet, window.gamesManager.playerCoins);
        this.setBet(newBet);
    }

    static setBet(amount) {
        this.currentBet = Math.max(10, Math.floor(amount)); // Только целые числа
        
        // Обновляем UI
        const betInput = document.getElementById('betInputBJ');
        if (betInput) betInput.value = this.currentBet;
        
        const currentBetEl = document.getElementById('currentBetBJ');
        if (currentBetEl) currentBetEl.textContent = this.currentBet.toLocaleString();
        
        const dealBetAmount = document.getElementById('dealBetAmount');
        if (dealBetAmount) dealBetAmount.textContent = this.currentBet;
        
        const balanceEl = document.getElementById('balanceBJ');
        if (balanceEl) balanceEl.textContent = window.gamesManager.playerCoins.toLocaleString();
        
        // Проверяем, хватает ли денег
        this.updateDealButton();
    }

    static updateDealButton() {
        const dealBtn = document.getElementById('dealBtn');
        if (!dealBtn) return;

        const canDeal = window.gamesManager.hasEnoughCoins(this.currentBet) && !this.gameActive;
        dealBtn.disabled = !canDeal;
        dealBtn.style.opacity = canDeal ? '1' : '0.6';
    }

    static updateDisplay() {
        const balanceEl = document.getElementById('balanceBJ');
        if (balanceEl) balanceEl.textContent = window.gamesManager.playerCoins.toLocaleString();
        
        this.updateDealButton();
    }

    static createDeck() {
        this.deck = [];
        
        for (const suit of this.suits) {
            for (const value of this.values) {
                this.deck.push({
                    suit: suit,
                    value: value,
                    hidden: false
                });
            }
        }
        
        // Перемешиваем колоду
        this.shuffleDeck();
    }

    static shuffleDeck() {
        for (let i = this.deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
        }
    }

    static dealCards() {
        if (this.gameActive || !window.gamesManager.hasEnoughCoins(this.currentBet)) {
            return;
        }

        // Списание ставки
        window.gamesManager.updateCoins(-this.currentBet);
        this.updateDisplay();

        // Инициализация игры
        this.gameActive = true;
        this.playerHand = [];
        this.dealerHand = [];
        this.gameResult = null;
        
        // Создаем и перемешиваем колоду
        this.createDeck();
        
        // Раздаем карты: игроку 2, дилеру 2 (одна скрыта)
        this.playerHand.push(this.deck.pop());
        this.dealerHand.push(this.deck.pop());
        this.playerHand.push(this.deck.pop());
        
        const dealerSecondCard = this.deck.pop();
        dealerSecondCard.hidden = true;
        this.dealerHand.push(dealerSecondCard);
        
        // Рассчитываем очки
        this.playerScore = this.calculateHandValue(this.playerHand);
        this.dealerScore = this.calculateHandValue(this.dealerHand);
        
        // Проверяем возможность удвоения и сплита
        this.canDouble = this.playerHand.length === 2 && window.gamesManager.hasEnoughCoins(this.currentBet);
        this.canSplit = this.playerHand.length === 2 && 
                       this.playerHand[0].value === this.playerHand[1].value &&
                       window.gamesManager.hasEnoughCoins(this.currentBet);
        
        // Обновляем UI
        this.updateGameUI();
        
        // Проверяем блекджек
        if (this.playerScore === 21) {
            setTimeout(() => {
                this.dealerTurn();
            }, 1000);
        }
        
        // Показываем кнопки действий
        document.getElementById('gameActionsRow').style.display = 'flex';
        document.getElementById('dealBtn').disabled = true;
        
        this.showNotification('🎴', 'Карты разданы! Ваш ход.', 'info');
    }

    static calculateHandValue(hand) {
        let value = 0;
        let aces = 0;
        
        // Считаем все карты кроме тузов
        for (const card of hand) {
            if (!card.hidden) {
                if (card.value === 'A') {
                    aces++;
                } else if (['J', 'Q', 'K'].includes(card.value)) {
                    value += 10;
                } else {
                    value += parseInt(card.value);
                }
            }
        }
        
        // Добавляем тузы
        for (let i = 0; i < aces; i++) {
            if (value + 11 <= 21) {
                value += 11;
            } else {
                value += 1;
            }
        }
        
        return value;
    }

    static playerHit() {
        if (!this.gameActive) return;
        
        // Игрок берет карту
        this.playerHand.push(this.deck.pop());
        this.playerScore = this.calculateHandValue(this.playerHand);
        
        // Обновляем UI
        this.updateGameUI();
        
        // Проверяем перебор
        if (this.playerScore > 21) {
            this.endGame('lose', 'Перебор!');
        }
        
        // После взятия карты нельзя удваивать
        this.canDouble = false;
    }

    static playerStand() {
        if (!this.gameActive) return;
        
        // Ход дилера
        this.dealerTurn();
    }

    static playerDouble() {
        if (!this.gameActive || !this.canDouble || !window.gamesManager.hasEnoughCoins(this.currentBet)) {
            return;
        }
        
        // Удваиваем ставку
        window.gamesManager.updateCoins(-this.currentBet);
        this.currentBet *= 2;
        
        // Игрок берет одну карту
        this.playerHand.push(this.deck.pop());
        this.playerScore = this.calculateHandValue(this.playerHand);
        
        // Обновляем UI
        this.updateGameUI();
        
        // Ход дилера
        this.dealerTurn();
    }

    static dealerTurn() {
        if (!this.gameActive) return;
        
        // Открываем скрытую карту дилера
        if (this.dealerHand[1].hidden) {
            this.dealerHand[1].hidden = false;
            this.dealerScore = this.calculateHandValue(this.dealerHand);
            this.updateGameUI();
        }
        
        // Дилер берет карты, пока у него меньше 17
        const dealerInterval = setInterval(() => {
            if (this.dealerScore < 17) {
                this.dealerHand.push(this.deck.pop());
                this.dealerScore = this.calculateHandValue(this.dealerHand);
                this.updateGameUI();
                
                // Проверяем перебор дилера
                if (this.dealerScore > 21) {
                    clearInterval(dealerInterval);
                    this.endGame('win', 'Дилер перебрал!');
                }
            } else {
                clearInterval(dealerInterval);
                this.compareHands();
            }
        }, 1000);
    }

    static compareHands() {
        if (!this.gameActive) return;
        
        let result = '';
        let message = '';
        
        if (this.playerScore > 21) {
            result = 'lose';
            message = 'Вы перебрали!';
        } else if (this.dealerScore > 21) {
            result = 'win';
            message = 'Дилер перебрал!';
        } else if (this.playerScore > this.dealerScore) {
            result = 'win';
            message = 'Вы выиграли!';
        } else if (this.playerScore < this.dealerScore) {
            result = 'lose';
            message = 'Дилер выиграл!';
        } else {
            result = 'push';
            message = 'Ничья!';
        }
        
        // Проверяем блекджек
        const playerBlackjack = this.playerHand.length === 2 && this.playerScore === 21;
        const dealerBlackjack = this.dealerHand.length === 2 && this.dealerScore === 21;
        
        if (playerBlackjack && !dealerBlackjack) {
            result = 'blackjack';
            message = 'Блекджек!';
        } else if (dealerBlackjack && !playerBlackjack) {
            result = 'lose';
            message = 'У дилера блекджек!';
        } else if (playerBlackjack && dealerBlackjack) {
            result = 'push';
            message = 'Оба имеют блекджек! Ничья.';
        }
        
        this.endGame(result, message);
    }

    static endGame(result, message) {
        this.gameActive = false;
        this.gameResult = result;
        
        let winAmount = 0;
        
        switch(result) {
            case 'win':
                winAmount = this.currentBet * 2;
                break;
            case 'blackjack':
                winAmount = Math.floor(this.currentBet * 2.5); // 1.5 к 1
                break;
            case 'push':
                winAmount = this.currentBet; // Возвращаем ставку
                break;
            case 'lose':
                winAmount = 0;
                break;
        }
        
        // Начисляем выигрыш
        if (winAmount > 0) {
            window.gamesManager.updateCoins(winAmount);
        }
        
        // Обновляем UI
        this.updateGameUI();
        
        // Показываем результат
        const statusMessage = document.getElementById('gameStatusBJ').querySelector('.status-message');
        if (statusMessage) {
            statusMessage.textContent = message;
            
            if (winAmount > 0) {
                statusMessage.innerHTML += ` <span style="color: #10b981;">+${winAmount.toLocaleString()} ₭</span>`;
            }
        }
        
        // Скрываем кнопки действий
        document.getElementById('gameActionsRow').style.display = 'none';
        document.getElementById('dealBtn').disabled = false;
        
        // Обновляем дисплей выигрыша
        const winAmountEl = document.getElementById('winAmountBJ');
        if (winAmountEl) winAmountEl.textContent = winAmount.toLocaleString();
        
        // Добавляем в историю
        this.addToHistory(result, winAmount);
        
        // Показываем уведомление
        const notificationIcon = result === 'win' || result === 'blackjack' ? '💰' : 
                               result === 'lose' ? '😔' : '🤝';
        const notificationType = result === 'win' || result === 'blackjack' ? 'win' : 
                               result === 'lose' ? 'error' : 'info';
        
        this.showNotification(notificationIcon, `${message} ${winAmount > 0 ? '+'+winAmount.toLocaleString()+' ₭' : ''}`, notificationType);
        
        // Обновляем баланс
        this.updateDisplay();
    }

    static updateGameUI() {
        // Обновляем карты игрока
        const playerCardsEl = document.getElementById('playerCards');
        if (playerCardsEl) {
            playerCardsEl.innerHTML = '';
            this.playerHand.forEach(card => {
                const cardEl = this.createCardElement(card);
                playerCardsEl.appendChild(cardEl);
            });
        }
        
        // Обновляем карты дилера
        const dealerCardsEl = document.getElementById('dealerCards');
        if (dealerCardsEl) {
            dealerCardsEl.innerHTML = '';
            this.dealerHand.forEach(card => {
                const cardEl = this.createCardElement(card);
                dealerCardsEl.appendChild(cardEl);
            });
        }
        
        // Обновляем очки
        const playerScoreEl = document.getElementById('playerScore');
        if (playerScoreEl) {
            playerScoreEl.textContent = this.playerScore;
            playerScoreEl.className = 'hand-score';
            if (this.playerScore > 21) {
                playerScoreEl.classList.add('bust');
            }
        }
        
        const dealerScoreEl = document.getElementById('dealerScore');
        if (dealerScoreEl) {
            // Если игра активна и есть скрытая карта, показываем только первую карту
            if (this.gameActive && this.dealerHand[1]?.hidden) {
                const visibleHand = [this.dealerHand[0]];
                dealerScoreEl.textContent = this.calculateHandValue(visibleHand);
            } else {
                dealerScoreEl.textContent = this.dealerScore;
                dealerScoreEl.className = 'hand-score';
                if (this.dealerScore > 21) {
                    dealerScoreEl.classList.add('bust');
                }
            }
        }
        
        // Обновляем кнопки действий
        this.updateActionButtons();
    }

    static createCardElement(card) {
        const cardEl = document.createElement('div');
        cardEl.className = 'playing-card';
        
        if (card.hidden) {
            cardEl.classList.add('hidden-card');
            cardEl.innerHTML = '🎴';
        } else {
            // Определяем цвет карты
            const isRed = card.suit === '♥️' || card.suit === '♦️';
            cardEl.classList.add(isRed ? 'red-card' : 'black-card');
            
            cardEl.innerHTML = `
                <div class="card-corner top-left">
                    <div class="card-value">${card.value}</div>
                    <div class="card-suit">${card.suit}</div>
                </div>
                <div class="card-center">${card.suit}</div>
                <div class="card-corner bottom-right">
                    <div class="card-value">${card.value}</div>
                    <div class="card-suit">${card.suit}</div>
                </div>
            `;
        }
        
        return cardEl;
    }

    static updateActionButtons() {
        const hitBtn = document.getElementById('hitBtn');
        const standBtn = document.getElementById('standBtn');
        const doubleBtn = document.getElementById('doubleBtn');
        
        if (!hitBtn || !standBtn || !doubleBtn) return;
        
        const canHit = this.gameActive && this.playerScore < 21;
        const canStand = this.gameActive;
        const canDouble = this.gameActive && this.canDouble && window.gamesManager.hasEnoughCoins(this.currentBet);
        
        hitBtn.disabled = !canHit;
        standBtn.disabled = !canStand;
        doubleBtn.disabled = !canDouble;
        
        hitBtn.style.opacity = canHit ? '1' : '0.6';
        standBtn.style.opacity = canStand ? '1' : '0.6';
        doubleBtn.style.opacity = canDouble ? '1' : '0.6';
    }

    static addToHistory(result, winAmount) {
        const historyList = document.getElementById('historyListBJ');
        if (!historyList) return;

        const historyItem = document.createElement('div');
        historyItem.className = `history-item ${result}`;
        
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const resultText = result === 'win' ? 'Победа' : 
                         result === 'blackjack' ? 'Блекджек' :
                         result === 'lose' ? 'Проигрыш' : 'Ничья';
        
        historyItem.innerHTML = `
            <div class="history-result">${resultText}</div>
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
        notification.className = `blackjack-notification ${type}`;
        notification.innerHTML = `
            <div class="blackjack-notification-icon">${icon}</div>
            <div class="blackjack-notification-text">${message}</div>
        `;
        
        const gameArea = document.querySelector('.blackjack-main');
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
    }

    static addStyles() {
        if (document.getElementById('blackjackStyles')) return;

        const style = document.createElement('style');
        style.id = 'blackjackStyles';
        style.textContent = `
            .blackjack-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
                height: 100%;
            }
            
            .blackjack-header {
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
                background: rgba(34, 197, 94, 0.1);
                border-radius: 15px;
                padding: 12px;
                border: 1px solid rgba(34, 197, 94, 0.3);
            }
            
            .game-rules p {
                color: #4ade80;
                font-size: 0.9rem;
                margin-bottom: 5px;
                line-height: 1.4;
            }
            
            .game-rules p:first-child {
                font-weight: bold;
                color: #22c55e;
                font-size: 0.95rem;
                margin-bottom: 8px;
            }
            
            .blackjack-main {
                display: flex;
                flex-direction: column;
                gap: 20px;
                flex: 1;
            }
            
            .game-table {
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%);
                border-radius: 20px;
                padding: 20px;
                border: 2px solid rgba(251, 191, 36, 0.3);
                display: flex;
                flex-direction: column;
                gap: 30px;
                min-height: 300px;
                position: relative;
                overflow: hidden;
            }
            
            .game-table::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: 
                    radial-gradient(circle at 30% 20%, rgba(251, 191, 36, 0.1) 0%, transparent 50%),
                    radial-gradient(circle at 70% 80%, rgba(34, 197, 94, 0.1) 0%, transparent 50%);
                pointer-events: none;
            }
            
            .hand-section {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            
            .dealer-hand {
                align-items: flex-start;
            }
            
            .player-hand {
                align-items: flex-end;
            }
            
            .hand-label {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 5px 15px;
                background: rgba(0, 0, 0, 0.3);
                border-radius: 10px;
                font-weight: bold;
            }
            
            .hand-label span:first-child {
                color: #cbd5e1;
                font-size: 1rem;
            }
            
            .hand-score {
                color: #fbbf24;
                font-size: 1.2rem;
                font-weight: bold;
                min-width: 30px;
                text-align: center;
            }
            
            .hand-score.bust {
                color: #ef4444;
                animation: pulse 1s infinite;
            }
            
            @keyframes pulse {
                0% { opacity: 1; }
                50% { opacity: 0.5; }
                100% { opacity: 1; }
            }
            
            .hand-cards {
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
            }
            
            .playing-card {
                width: 70px;
                height: 100px;
                background: white;
                border-radius: 8px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                padding: 5px;
                position: relative;
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
                animation: dealCard 0.5s ease;
            }
            
            @keyframes dealCard {
                0% { transform: translateY(-20px) rotate(-10deg); opacity: 0; }
                100% { transform: translateY(0) rotate(0); opacity: 1; }
            }
            
            .playing-card.black-card {
                color: #1e293b;
            }
            
            .playing-card.red-card {
                color: #ef4444;
            }
            
            .card-corner {
                display: flex;
                flex-direction: column;
                align-items: center;
                font-size: 0.8rem;
                line-height: 1;
            }
            
            .card-corner.top-left {
                align-self: flex-start;
            }
            
            .card-corner.bottom-right {
                align-self: flex-end;
                transform: rotate(180deg);
            }
            
            .card-center {
                font-size: 2rem;
                text-align: center;
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .hidden-card {
                background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2rem;
            }
            
            .game-status {
                text-align: center;
                padding: 15px;
                background: rgba(0, 0, 0, 0.3);
                border-radius: 15px;
                margin: 0 auto;
                min-width: 250px;
            }
            
            .status-message {
                color: #fbbf24;
                font-size: 1.1rem;
                font-weight: bold;
                margin-bottom: 10px;
                min-height: 25px;
            }
            
            .status-actions {
                display: flex;
                gap: 10px;
                justify-content: center;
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
            
            .bet-controls {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .bet-input-group {
                display: flex;
                align-items: center;
                justify-content: center;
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
            
            #betInputBJ {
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
            
            #betInputBJ::-webkit-outer-spin-button,
            #betInputBJ::-webkit-inner-spin-button {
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
            
            .action-controls {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            
            .action-row {
                display: flex;
                gap: 10px;
                justify-content: center;
            }
            
            .action-btn {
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
                justify-content: center;
                max-width: 200px;
            }
            
            .action-btn:disabled {
                opacity: 0.6;
                cursor: not-allowed;
                transform: none !important;
            }
            
            .action-btn:active:not(:disabled) {
                transform: scale(0.95);
            }
            
            .deal-btn {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                color: white;
            }
            
            .hit-btn {
                background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
                color: white;
            }
            
            .stand-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                color: white;
            }
            
            .double-btn {
                background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
                color: white;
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
            
            .history-item.win, .history-item.blackjack {
                border-left-color: #10b981;
                background: rgba(16, 185, 129, 0.1);
            }
            
            .history-item.lose {
                border-left-color: #ef4444;
                background: rgba(239, 68, 68, 0.1);
            }
            
            .history-item.push {
                border-left-color: #fbbf24;
                background: rgba(251, 191, 36, 0.1);
            }
            
            .history-result {
                font-weight: bold;
                font-size: 0.9rem;
            }
            
            .history-item.win .history-result,
            .history-item.blackjack .history-result {
                color: #10b981;
            }
            
            .history-item.lose .history-result {
                color: #ef4444;
            }
            
            .history-item.push .history-result {
                color: #fbbf24;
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
            .blackjack-notification {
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
            
            .blackjack-notification.show {
                transform: translateX(-50%) translateY(0);
            }
            
            .blackjack-notification.win {
                border: 2px solid #10b981;
            }
            
            .blackjack-notification.error {
                border: 2px solid #ef4444;
            }
            
            .blackjack-notification.info {
                border: 2px solid #3b82f6;
            }
            
            .blackjack-notification-icon {
                font-size: 1.8rem;
            }
            
            .blackjack-notification-text {
                flex: 1;
                font-weight: bold;
                font-size: 1rem;
            }
            
            .blackjack-notification.win .blackjack-notification-text {
                color: #10b981;
            }
            
            .blackjack-notification.error .blackjack-notification-text {
                color: #ef4444;
            }
            
            .blackjack-notification.info .blackjack-notification-text {
                color: #3b82f6;
            }
            
            @media (max-width: 500px) {
                .playing-card {
                    width: 60px;
                    height: 85px;
                }
                
                .card-center {
                    font-size: 1.5rem;
                }
                
                .action-row {
                    flex-wrap: wrap;
                }
                
                .action-btn {
                    max-width: none;
                    padding: 10px 15px;
                    font-size: 0.9rem;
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
                .playing-card {
                    width: 50px;
                    height: 75px;
                }
                
                .card-center {
                    font-size: 1.2rem;
                }
                
                .hand-cards {
                    gap: 5px;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Добавляем стили при загрузке
document.addEventListener('DOMContentLoaded', () => {
    BlackjackGame.addStyles();
});