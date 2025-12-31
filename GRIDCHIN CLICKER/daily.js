class DailyReward {
    static rewards = [
        { day: 1, coins: 500, description: 'Добро пожаловать!' },
        { day: 2, coins: 750, description: 'Продолжаем!' },
        { day: 3, coins: 1125, description: 'Отличная работа!' },
        { day: 4, coins: 1688, description: 'Не сдавайся!' },
        { day: 5, coins: 2532, description: 'Почти там!' },
        { day: 6, coins: 3798, description: 'Последний рывок!' },
        { day: 7, coins: 0, description: 'Особая награда!', special: true }
    ];

    static init() {
        this.loadProgress();
        this.checkDailyReward();
    }

    static loadProgress() {
        const saved = localStorage.getItem('gridchinDaily');
        if (saved) {
            const data = JSON.parse(saved);
            this.lastClaimDate = data.lastClaimDate;
            this.currentStreak = data.currentStreak;
            this.totalClaims = data.totalClaims;
        } else {
            this.lastClaimDate = null;
            this.currentStreak = 0;
            this.totalClaims = 0;
        }
    }

    static saveProgress() {
        const data = {
            lastClaimDate: this.lastClaimDate,
            currentStreak: this.currentStreak,
            totalClaims: this.totalClaims
        };
        localStorage.setItem('gridchinDaily', JSON.stringify(data));
    }

    static checkDailyReward() {
        const now = new Date();
        const today = now.toDateString();
        
        if (!this.lastClaimDate) {
            // Первый вход в игру
            this.showDailyReward();
            return;
        }
        
        const lastClaim = new Date(this.lastClaimDate);
        const lastClaimDay = lastClaim.toDateString();
        
        if (today !== lastClaimDay) {
            // Проверяем, не пропустил ли игрок день
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (yesterday.toDateString() === lastClaimDay) {
                // Игрок зашел на следующий день - продолжаем серию
                this.showDailyReward();
            } else {
                // Пропустил день - сбрасываем серию
                this.currentStreak = 0;
                this.showDailyReward();
            }
        }
    }

    static showDailyReward() {
        const nextDay = Math.min(this.currentStreak + 1, 7);
        const reward = this.rewards[nextDay - 1];
        
        // Проверяем, можно ли получить награду
        if (nextDay === 7 && this.totalClaims >= 6) {
            this.showSeventhDayReward();
            return;
        }
        
        const modal = document.getElementById('dailyModal');
        const content = document.getElementById('dailyContent');
        
        content.innerHTML = `
            <div class="daily-reward-container">
                <div class="daily-header">
                    <div class="day-indicator">День ${nextDay}/7</div>
                    <div class="streak-info">Серия: ${this.currentStreak} дней</div>
                </div>
                
                <div class="reward-preview">
                    <div class="reward-icon">${reward.special ? '🎁' : '💰'}</div>
                    <div class="reward-amount">+${reward.special ? 'Особая награда!' : window.game.formatNumber(reward.coins)}</div>
                    <div class="reward-description">${reward.description}</div>
                </div>
                
                <div class="rewards-list">
                    ${this.rewards.map((r, index) => `
                        <div class="reward-day ${index + 1 === nextDay ? 'today' : ''} ${index < this.totalClaims ? 'claimed' : ''}">
                            <div class="day-number">${index + 1}</div>
                            <div class="day-reward">${r.special ? '🎁' : '+'+window.game.formatNumber(r.coins)}</div>
                            ${index < this.totalClaims ? '<div class="checkmark">✓</div>' : ''}
                        </div>
                    `).join('')}
                </div>
                
                <button class="claim-btn" id="claimDailyBtn">
                    Получить награду
                </button>
                
                <div class="daily-info">
                    <p>Заходи каждый день, чтобы получать награды!</p>
                    <p class="small">После получения награды вы сможете прокрутить Колесо Фортуны! 🎡</p>
                </div>
            </div>
        `;
        
        document.getElementById('claimDailyBtn').addEventListener('click', () => {
            this.claimReward(nextDay);
        });
        
        modal.style.display = 'block';
    }

    static showSeventhDayReward() {
        const content = document.getElementById('dailyContent');
        
        content.innerHTML = `
            <div class="special-reward-container">
                <div class="special-header">
                    <div class="special-icon">🏆</div>
                    <div class="special-title">Особая награда!</div>
                </div>
                
                <div class="special-content">
                    <p>Поздравляем! Вы заходили в игру 7 дней подряд!</p>
                    <div class="special-bonus">
                        <div class="bonus-item">
                            <div class="bonus-icon">⚡</div>
                            <div class="bonus-text">+1 к силе клика</div>
                        </div>
                        <div class="bonus-item">
                            <div class="bonus-icon">💰</div>
                            <div class="bonus-text">Бонусные коины</div>
                        </div>
                    </div>
                    
                    <div class="total-bonus">
                        <div class="bonus-amount">+${window.game.formatNumber(this.calculateTotalBonus())} коинов</div>
                        <div class="bonus-description">Сумма всех наград ×1.5</div>
                    </div>
                </div>
                
                <button class="claim-special-btn" id="claimSpecialBtn">
                    Получить особую награду
                </button>
            </div>
        `;
        
        document.getElementById('claimSpecialBtn').addEventListener('click', () => {
            this.claimSpecialReward();
        });
    }

    static calculateTotalBonus() {
        let total = 0;
        for (let i = 0; i < 6; i++) {
            total += this.rewards[i].coins;
        }
        return Math.floor(total * 1.5);
    }

    static claimReward(day) {
        const reward = this.rewards[day - 1];
        
        // Начисляем коины
        if (reward.coins > 0) {
            window.game.coins += reward.coins;
        }
        
        // Обновляем прогресс
        this.lastClaimDate = new Date().toISOString();
        this.currentStreak = day;
        this.totalClaims++;
        
        // Отслеживаем для Pass
        if (window.GridchinPass && typeof window.GridchinPass.onDailyRewardClaimed === 'function') {
            window.GridchinPass.onDailyRewardClaimed();
        }
        
        // Сохраняем
        this.saveProgress();
        window.game.updateUI();
        window.game.saveGame();
        
        // Закрываем модальное окно
        document.getElementById('dailyModal').style.display = 'none';
        
        // Показываем уведомление
        this.showClaimNotification(reward);
        
        // ПОСЛЕ ЕЖЕДНЕВНОЙ НАГРАДЫ ПОКАЗЫВАЕМ КОЛЕСО ФОРТУНЫ
        setTimeout(() => {
            if (window.WheelOfFortune && typeof window.WheelOfFortune.showWheel === 'function') {
                window.WheelOfFortune.showWheel();
            }
        }, 500);
        
        // Если это 7-й день, показываем особую награду
        if (day === 7) {
            setTimeout(() => {
                this.showSeventhDayReward();
            }, 500);
        }
    }

    static claimSpecialReward() {
        // Даем бонусные коины
        const bonusCoins = this.calculateTotalBonus();
        window.game.coins += bonusCoins;
        
        // Даем +1 к силе клика
        window.game.clickValue += 1;
        
        // Сбрасываем серию
        this.currentStreak = 0;
        this.totalClaims = 0;
        
        // Сохраняем
        this.saveProgress();
        window.game.updateUI();
        window.game.saveGame();
        
        // Закрываем модальное окно
        document.getElementById('dailyModal').style.display = 'none';
        
        // Показываем уведомление
        this.showSpecialNotification(bonusCoins);
        
        // ПОСЛЕ ОСОБОЙ НАГРАДЫ ТОЖЕ ПОКАЗЫВАЕМ КОЛЕСО ФОРТУНЫ
        setTimeout(() => {
            if (window.WheelOfFortune && typeof window.WheelOfFortune.showWheel === 'function') {
                window.WheelOfFortune.showWheel();
            }
        }, 500);
    }

    static showClaimNotification(reward) {
        const notification = document.createElement('div');
        notification.className = 'daily-notification';
        notification.innerHTML = `
            <div class="daily-notification-icon">🎁</div>
            <div class="daily-notification-text">
                <div>Ежедневная награда получена!</div>
                <div class="daily-notification-coins">+${window.game.formatNumber(reward.coins)} коинов</div>
                <div class="daily-notification-wheel">🎡 Готово к Колесу Фортуны!</div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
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

    static showSpecialNotification(bonusCoins) {
        const notification = document.createElement('div');
        notification.className = 'special-notification';
        notification.innerHTML = `
            <div class="special-notification-icon">🏆</div>
            <div class="special-notification-text">
                <div>Особая награда!</div>
                <div class="special-notification-coins">+${window.game.formatNumber(bonusCoins)} коинов</div>
                <div class="special-notification-bonus">+1 к силе клика</div>
                <div class="special-notification-wheel">🎡 Готово к Колесу Фортуны!</div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 4000);
    }

    static addDailyStyles() {
        if (document.getElementById('dailyStyles')) return;

        const style = document.createElement('style');
        style.id = 'dailyStyles';
        style.textContent = `
            .daily-reward-container {
                text-align: center;
            }
            
            .daily-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                padding-bottom: 10px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .day-indicator {
                background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
                padding: 5px 15px;
                border-radius: 20px;
                font-weight: bold;
                font-size: 1.1rem;
            }
            
            .streak-info {
                color: #fbbf24;
                font-weight: bold;
            }
            
            .reward-preview {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 25px;
                margin: 20px 0;
                border: 2px solid rgba(251, 191, 36, 0.3);
            }
            
            .reward-icon {
                font-size: 3rem;
                margin-bottom: 10px;
            }
            
            .reward-amount {
                font-size: 1.8rem;
                font-weight: bold;
                color: #fbbf24;
                margin-bottom: 5px;
            }
            
            .reward-description {
                color: #cbd5e1;
                font-size: 1rem;
            }
            
            .rewards-list {
                display: flex;
                justify-content: space-between;
                margin: 25px 0;
                gap: 5px;
            }
            
            .reward-day {
                flex: 1;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
                padding: 10px 5px;
                position: relative;
                transition: all 0.3s ease;
            }
            
            .reward-day.today {
                background: rgba(59, 130, 246, 0.2);
                border: 2px solid #3b82f6;
                transform: scale(1.05);
            }
            
            .reward-day.claimed {
                background: rgba(34, 197, 94, 0.2);
                border: 2px solid rgba(34, 197, 94, 0.3);
            }
            
            .day-number {
                font-size: 0.9rem;
                color: #94a3b8;
                margin-bottom: 5px;
            }
            
            .day-reward {
                font-size: 0.9rem;
                font-weight: bold;
                color: #fbbf24;
            }
            
            .checkmark {
                position: absolute;
                top: -5px;
                right: -5px;
                background: #10b981;
                color: white;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.8rem;
            }
            
            .claim-btn {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                border: none;
                color: white;
                padding: 15px;
                border-radius: 15px;
                font-size: 1.1rem;
                font-weight: bold;
                cursor: pointer;
                width: 100%;
                margin: 20px 0;
                transition: all 0.3s ease;
            }
            
            .claim-btn:active {
                transform: scale(0.98);
            }
            
            .daily-info {
                color: #94a3b8;
                font-size: 0.9rem;
                margin-top: 15px;
            }
            
            .daily-info .small {
                font-size: 0.8rem;
                margin-top: 5px;
                color: #f59e0b;
                font-weight: bold;
            }
            
            /* Особые награды */
            .special-reward-container {
                text-align: center;
            }
            
            .special-header {
                margin-bottom: 25px;
            }
            
            .special-icon {
                font-size: 4rem;
                margin-bottom: 10px;
            }
            
            .special-title {
                font-size: 1.5rem;
                font-weight: bold;
                color: #fbbf24;
            }
            
            .special-content {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 20px;
                margin: 20px 0;
                border: 2px solid rgba(251, 191, 36, 0.3);
            }
            
            .special-content p {
                margin-bottom: 20px;
                color: #cbd5e1;
                line-height: 1.5;
            }
            
            .special-bonus {
                display: flex;
                justify-content: space-around;
                margin: 25px 0;
            }
            
            .bonus-item {
                text-align: center;
            }
            
            .bonus-icon {
                font-size: 2.5rem;
                margin-bottom: 10px;
            }
            
            .bonus-text {
                font-weight: bold;
                color: #fbbf24;
            }
            
            .total-bonus {
                background: rgba(16, 185, 129, 0.2);
                border-radius: 15px;
                padding: 15px;
                margin: 20px 0;
                border: 2px solid rgba(16, 185, 129, 0.3);
            }
            
            .bonus-amount {
                font-size: 1.5rem;
                font-weight: bold;
                color: #10b981;
                margin-bottom: 5px;
            }
            
            .bonus-description {
                color: #cbd5e1;
                font-size: 0.9rem;
            }
            
            .claim-special-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                border: none;
                color: white;
                padding: 15px;
                border-radius: 15px;
                font-size: 1.1rem;
                font-weight: bold;
                cursor: pointer;
                width: 100%;
                margin-top: 20px;
                transition: all 0.3s ease;
            }
            
            .claim-special-btn:active {
                transform: scale(0.98);
            }
            
            /* Уведомления */
            .daily-notification {
                position: fixed;
                top: 150px;
                right: 20px;
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border: 2px solid #8b5cf6;
                border-radius: 15px;
                padding: 15px;
                display: flex;
                align-items: center;
                gap: 15px;
                z-index: 2000;
                transform: translateX(400px);
                transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
                max-width: 300px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .daily-notification.show {
                transform: translateX(0);
            }
            
            .daily-notification-icon {
                width: 40px;
                height: 40px;
                font-size: 1.5rem;
                background: rgba(139, 92, 246, 0.2);
                border: 2px solid #8b5cf6;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .daily-notification-text {
                flex: 1;
            }
            
            .daily-notification-text div {
                color: #8b5cf6;
                font-weight: bold;
            }
            
            .daily-notification-coins {
                color: #fbbf24;
                font-size: 1.1rem;
                margin-top: 4px;
            }
            
            .daily-notification-wheel {
                color: #f59e0b;
                font-size: 0.9rem;
                margin-top: 2px;
            }
            
            .special-notification {
                position: fixed;
                top: 200px;
                right: 20px;
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border: 2px solid #f59e0b;
                border-radius: 15px;
                padding: 15px;
                display: flex;
                align-items: center;
                gap: 15px;
                z-index: 2000;
                transform: translateX(400px);
                transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
                max-width: 300px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .special-notification.show {
                transform: translateX(0);
            }
            
            .special-notification-icon {
                width: 40px;
                height: 40px;
                font-size: 1.5rem;
                background: rgba(245, 158, 11, 0.2);
                border: 2px solid #f59e0b;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .special-notification-text {
                flex: 1;
            }
            
            .special-notification-coins {
                color: #10b981;
                font-size: 1.1rem;
                margin-top: 4px;
            }
            
            .special-notification-bonus {
                color: #3b82f6;
                font-size: 1rem;
                margin-top: 2px;
            }
            
            .special-notification-wheel {
                color: #f59e0b;
                font-size: 0.9rem;
                margin-top: 2px;
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    DailyReward.addDailyStyles();
    DailyReward.init();
});