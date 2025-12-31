class GamesManager {
    constructor() {
        this.currentGame = null;
        this.playerCoins = 0;
        this.playerChips = 0;
        this.lastDailyReset = null;
        this.currentCategory = 'arcade';
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.checkDailyReset();
        this.updateDisplay();
        this.setupTabs();
        this.setupChipsModal();
    }

    loadData() {
        // Загружаем коины из основной игры
        const mainGameData = localStorage.getItem('gridchinClicker');
        if (mainGameData) {
            try {
                const data = JSON.parse(mainGameData);
                this.playerCoins = data.coins || 0;
            } catch (e) {
                console.error('Error parsing main game data:', e);
            }
        }
        
        // Загружаем данные мини-игр
        const miniGamesData = localStorage.getItem('gridchinClickerGames');
        if (miniGamesData) {
            try {
                const data = JSON.parse(miniGamesData);
                this.playerChips = data.chips || 0;
                this.lastDailyReset = data.lastDailyReset || null;
            } catch (e) {
                console.error('Error parsing mini games data:', e);
                this.resetMiniGamesData();
            }
        } else {
            this.resetMiniGamesData();
        }
    }

    resetMiniGamesData() {
        this.playerChips = 0;
        this.lastDailyReset = null;
        this.checkDailyReset();
        this.saveMiniGamesData();
    }

    saveMiniGamesData() {
        const miniGamesData = {
            chips: this.playerChips,
            lastDailyReset: this.lastDailyReset
        };
        localStorage.setItem('gridchinClickerGames', JSON.stringify(miniGamesData));
    }

    saveMainGameData() {
        const mainGameData = localStorage.getItem('gridchinClicker');
        let data = {};
        
        if (mainGameData) {
            try {
                data = JSON.parse(mainGameData);
            } catch (e) {
                console.error('Error parsing main game data for saving:', e);
            }
        }
        
        data.coins = this.playerCoins;
        localStorage.setItem('gridchinClicker', JSON.stringify(data));
    }

    checkDailyReset() {
        const now = new Date();
        const today = now.toDateString();
        
        if (!this.lastDailyReset || this.lastDailyReset !== today) {
            this.playerChips = Math.min(this.playerChips + 5, 20);
            this.lastDailyReset = today;
            this.saveMiniGamesData();
            
            if (this.playerChips > 0) {
                this.showChipsNotification('🎁', `Получено 5 дневных фишек! Всего: ${this.playerChips}`, 'info');
            }
        }
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target && e.target.classList.contains('play-btn')) {
                const game = e.target.closest('.game-card').dataset.game;
                this.openGame(game);
            }
        });

        const closeBtn = document.querySelector('.close-game-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeGame();
            });
        }

        const modal = document.getElementById('gameModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === e.currentTarget) {
                    this.closeGame();
                }
            });
        }
    }

    setupChipsModal() {
        const addChipsBtn = document.getElementById('addChipsBtn');
        if (addChipsBtn) {
            addChipsBtn.addEventListener('click', () => {
                this.openChipsModal();
            });
        }

        const closeChipsBtn = document.querySelector('.close-chips-btn');
        if (closeChipsBtn) {
            closeChipsBtn.addEventListener('click', () => {
                this.closeChipsModal();
            });
        }

        const chipsModal = document.getElementById('chipsModal');
        if (chipsModal) {
            chipsModal.addEventListener('click', (e) => {
                if (e.target === e.currentTarget) {
                    this.closeChipsModal();
                }
            });
        }

        document.addEventListener('click', (e) => {
            if (e.target && e.target.classList.contains('buy-btn')) {
                const amount = parseInt(e.target.dataset.amount);
                this.buyChips(amount);
            }
        });
    }

    openChipsModal() {
        const modal = document.getElementById('chipsModal');
        if (modal) {
            document.getElementById('modalChipsCount').textContent = this.playerChips;
            document.getElementById('modalCoinsCount').textContent = this.playerCoins.toLocaleString();
            
            modal.style.display = 'block';
        }
    }

    closeChipsModal() {
        const modal = document.getElementById('chipsModal');
        if (modal) modal.style.display = 'none';
    }

    buyChips(amount) {
        const prices = {
            1: 1000,
            5: 4000,
            10: 7000,
            15: 10000
        };
        
        const price = prices[amount];
        
        if (!price) {
            console.error('Неизвестное количество фишек:', amount);
            return;
        }
        
        if (!this.hasEnoughCoins(price)) {
            this.showChipsNotification('⚠️', 'Недостаточно коинов!', 'error');
            return;
        }
        
        const newChipsCount = this.playerChips + amount;
        if (newChipsCount > 20) {
            this.showChipsNotification('⚠️', 'Максимум 20 фишек!', 'error');
            return;
        }
        
        this.updateCoins(-price);
        this.playerChips = newChipsCount;
        this.saveMiniGamesData();
        this.updateDisplay();
        
        document.getElementById('modalChipsCount').textContent = this.playerChips;
        document.getElementById('modalCoinsCount').textContent = this.playerCoins.toLocaleString();
        
        this.showChipsNotification('🪙', `Куплено ${amount} фишек за ${price.toLocaleString()} коинов!`, 'success');
    }

    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        
        tabButtons.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const category = e.target.closest('.tab-btn').dataset.category;
                this.switchCategory(category);
            });
        });
        
        this.switchCategory('arcade');
    }

    switchCategory(category) {
        this.currentCategory = category;
        
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.category === category) {
                tab.classList.add('active');
            }
        });
        
        document.querySelectorAll('.games-list').forEach(list => {
            list.classList.remove('active');
        });
        
        const targetList = document.getElementById(category + 'Games');
        if (targetList) {
            targetList.classList.add('active');
        }
    }

    openGame(gameName) {
        const arcadeGames = ['tetris', 'xzero', '2048'];
        const isArcadeGame = arcadeGames.includes(gameName);
        
        if (isArcadeGame && this.playerChips < 1) {
            this.showChipsNotification('⚠️', 'Недостаточно фишек для игры!', 'error');
            this.openChipsModal();
            return;
        }
        
        this.currentGame = gameName;
        const modal = document.getElementById('gameModal');
        const body = document.getElementById('gameModalBody');
        const title = document.getElementById('modalGameTitle');
        
        if (modal) modal.style.display = 'block';
        
        if (title) {
            switch(gameName) {
                case 'dice': title.textContent = '🎲 Кости'; break;
                case 'tetris': title.textContent = '🧩 Тетрис'; break;
                case 'xzero': title.textContent = '❌⭕ Крестики-Нолики'; break;
                case 'slots': title.textContent = '🎰 Слоты'; break;
                case '2048': title.textContent = '🔢 2048'; break;
                case 'blackjack': title.textContent = '🃏 Блекджек'; break;
                case 'coinflip': title.textContent = '🪙 Орёл или Решка'; break;
                default: title.textContent = 'Игра';
            }
        }
        
        if (body) body.innerHTML = '';
        
        setTimeout(() => {
            switch(gameName) {
                case 'dice':
                    if (typeof DiceGame !== 'undefined') {
                        DiceGame.render(body);
                        setTimeout(() => DiceGame.init(), 50);
                    }
                    break;
                case 'tetris':
                    if (typeof TetrisGame !== 'undefined') {
                        TetrisGame.render(body);
                        setTimeout(() => TetrisGame.init(), 50);
                    }
                    break;
                case 'xzero':
                    if (typeof XZeroGame !== 'undefined') {
                        XZeroGame.render(body);
                        setTimeout(() => XZeroGame.init(), 50);
                    }
                    break;
                case 'slots':
                    if (typeof SlotsGame !== 'undefined') {
                        SlotsGame.render(body);
                        setTimeout(() => SlotsGame.init(), 50);
                    }
                    break;
                case '2048':
                    if (typeof Game2048 !== 'undefined') {
                        Game2048.render(body);
                        setTimeout(() => Game2048.init(), 50);
                    }
                    break;
                case 'blackjack':
                    if (typeof BlackjackGame !== 'undefined') {
                        BlackjackGame.render(body);
                        setTimeout(() => BlackjackGame.init(), 50);
                    }
                    break;
                case 'coinflip':
                    if (typeof CoinFlipGame !== 'undefined') {
                        CoinFlipGame.render(body);
                        setTimeout(() => CoinFlipGame.init(), 50);
                    }
                    break;
            }
        }, 10);
    }

    closeGame() {
        const modal = document.getElementById('gameModal');
        if (modal) modal.style.display = 'none';
        
        if (this.currentGame === 'dice' && typeof DiceGame !== 'undefined') {
            DiceGame.cleanup();
        } else if (this.currentGame === 'tetris' && typeof TetrisGame !== 'undefined') {
            TetrisGame.cleanup();
        } else if (this.currentGame === 'xzero' && typeof XZeroGame !== 'undefined') {
            XZeroGame.cleanup();
        } else if (this.currentGame === 'slots' && typeof SlotsGame !== 'undefined') {
            SlotsGame.cleanup();
        } else if (this.currentGame === '2048' && typeof Game2048 !== 'undefined') {
            Game2048.cleanup();
        } else if (this.currentGame === 'blackjack' && typeof BlackjackGame !== 'undefined') {
            BlackjackGame.cleanup();
        } else if (this.currentGame === 'coinflip' && typeof CoinFlipGame !== 'undefined') {
            CoinFlipGame.cleanup();
        }
        
        this.currentGame = null;
        this.updateDisplay();
    }

    updateDisplay() {
        const coinsElement = document.getElementById('gamesCoins');
        const chipsElement = document.getElementById('gamesChips');
        
        if (coinsElement) {
            coinsElement.textContent = this.playerCoins.toLocaleString();
        }
        
        if (chipsElement) {
            chipsElement.textContent = this.playerChips;
        }
    }

    updateCoins(amount) {
        this.playerCoins += amount;
        this.updateDisplay();
        this.saveMainGameData();
    }

    updateChips(amount) {
        const newChips = this.playerChips + amount;
        this.playerChips = Math.max(0, Math.min(newChips, 20));
        this.updateDisplay();
        this.saveMiniGamesData();
    }

    hasEnoughCoins(amount) {
        return this.playerCoins >= amount;
    }

    hasEnoughChips(amount = 1) {
        return this.playerChips >= amount;
    }

    showChipsNotification(icon, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `chips-notification ${type}`;
        notification.innerHTML = `
            <div class="chips-notification-icon">${icon}</div>
            <div class="chips-notification-text">${message}</div>
        `;
        
        const gamesContainer = document.querySelector('.games-container');
        if (gamesContainer) {
            gamesContainer.appendChild(notification);
            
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
}

// Инициализация глобального менеджера игр
document.addEventListener('DOMContentLoaded', () => {
    window.gamesManager = new GamesManager();
    
    const chipsNotificationStyles = document.createElement('style');
    chipsNotificationStyles.textContent = `
        .chips-notification {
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
        
        .chips-notification.show {
            transform: translateX(-50%) translateY(0);
        }
        
        .chips-notification.success {
            border: 2px solid #10b981;
        }
        
        .chips-notification.error {
            border: 2px solid #ef4444;
        }
        
        .chips-notification.info {
            border: 2px solid #3b82f6;
        }
        
        .chips-notification-icon {
            font-size: 1.8rem;
        }
        
        .chips-notification-text {
            flex: 1;
            font-weight: bold;
            font-size: 1rem;
        }
        
        .chips-notification.success .chips-notification-text {
            color: #10b981;
        }
        
        .chips-notification.error .chips-notification-text {
            color: #ef4444;
        }
        
        .chips-notification.info .chips-notification-text {
            color: #3b82f6;
        }
    `;
    document.head.appendChild(chipsNotificationStyles);
    
    if (typeof DiceGame !== 'undefined') DiceGame.addStyles();
    if (typeof TetrisGame !== 'undefined') TetrisGame.addStyles();
    if (typeof XZeroGame !== 'undefined') XZeroGame.addStyles();
    if (typeof SlotsGame !== 'undefined') SlotsGame.addStyles();
    if (typeof Game2048 !== 'undefined') Game2048.addStyles();
    if (typeof BlackjackGame !== 'undefined') BlackjackGame.addStyles();
    if (typeof CoinFlipGame !== 'undefined') CoinFlipGame.addStyles();
});