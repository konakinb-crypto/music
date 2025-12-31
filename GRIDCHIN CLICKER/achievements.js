class Achievements {
    static achievements = {
        'firstBlood': {
            id: 'firstBlood',
            title: 'Первая кровь',
            description: 'Сделай первый клик',
            reward: 100,
            condition: (game) => game.totalClicks >= 1,
            claimed: false
        },
        'thousandClicks': {
            id: 'thousandClicks',
            title: 'Уже тысяча',
            description: 'Сделай 1000 кликов',
            reward: 2500,
            condition: (game) => game.totalClicks >= 1000,
            claimed: false
        },
        'jellyBeans': {
            id: 'jellyBeans',
            title: '425 362 jelly beans',
            description: 'Сделай 425362 клика',
            reward: 425362,
            condition: (game) => game.totalClicks >= 425362,
            claimed: false
        },
        'dobbleClick': {
            id: 'dobbleClick',
            title: 'Dobble click',
            description: 'Улучши клик 1 раз',
            reward: 0,
            condition: (game) => game.upgrades.click.count >= 1,
            claimed: false,
            effect: '+1 к клику'
        },
        'tenUpgrades': {
            id: 'tenUpgrades',
            title: 'Ten',
            description: 'Улучши клик 10 раз',
            reward: 0,
            condition: (game) => game.upgrades.click.count >= 10,
            claimed: false,
            effect: '+5 к клику'
        },
        'bitcoin': {
            id: 'bitcoin',
            title: 'Bitcoin',
            description: 'Улучши майнер 1 раз',
            reward: 0,
            condition: (game) => game.upgrades.mining.count >= 1,
            claimed: false,
            effect: '+1 к майнингу'
        },
        'miningFarm': {
            id: 'miningFarm',
            title: 'Майнинг ферма',
            description: 'Улучши майнер 5 раз',
            reward: 0,
            condition: (game) => game.upgrades.mining.count >= 5,
            claimed: false,
            effect: '+2 к майнингу'
        },
        'sevenEleven': {
            id: 'sevenEleven',
            title: '7 eleven',
            description: 'Забери 7 ежедневных наград',
            reward: 0,
            condition: (game) => {
                // Используем totalClaims из DailyReward
                if (typeof DailyReward !== 'undefined' && DailyReward.totalClaims) {
                    return DailyReward.totalClaims >= 7;
                }
                // Если DailyReward не загружен, используем локальное сохранение
                const saved = localStorage.getItem('gridchinDaily');
                if (saved) {
                    const data = JSON.parse(saved);
                    return data.totalClaims >= 7;
                }
                return false;
            },
            claimed: false,
            effect: '+5 гемов'
        },
        'endGame': {
            id: 'endGame',
            title: 'Конец игры',
            description: 'Заработать 100000000 коинов',
            reward: 1000000,
            condition: (game) => game.coins >= 100000000,
            claimed: false
        },
        // НОВЫЕ ДОСТИЖЕНИЯ
        'energizer': {
            id: 'energizer',
            title: 'Энергетик',
            description: 'Улучшить максимальный запас энергии до 3000 единиц',
            reward: 0,
            condition: (game) => game.maxEnergy >= 3000,
            claimed: false,
            effect: '+500 к максимальному запасу энергии'
        },
        'gemCollector': {
            id: 'gemCollector',
            title: 'Больше и желать не нечего',
            description: 'Иметь на балансе 10 гемов и больше',
            reward: 5,
            condition: (game) => game.gems >= 10,
            claimed: false
        },
        'secondEnd': {
            id: 'secondEnd',
            title: 'Второй конец',
            description: 'Иметь 150000000 коинов на балансе',
            reward: 5000000,
            condition: (game) => game.coins >= 150000000,
            claimed: false
        },
        // НОВОЕ ДОСТИЖЕНИЕ: Последняя стадия
        'finalStage': {
            id: 'finalStage',
            title: 'Последняя стадия',
            description: 'Имей на балансе 1 миллиард коинов',
            reward: 100,
            condition: (game) => game.coins >= 1000000000,
            claimed: false,
            effect: '+100 гемов'
        }
    };

    static init() {
        this.loadAchievements();
        this.render();
        this.checkAll();
    }

    static loadAchievements() {
        const saved = localStorage.getItem('gridchinAchievements');
        if (saved) {
            const claimed = JSON.parse(saved);
            for (const id in this.achievements) {
                if (claimed.includes(id)) {
                    this.achievements[id].claimed = true;
                }
            }
        }
    }

    static saveAchievements() {
        const claimed = [];
        for (const id in this.achievements) {
            if (this.achievements[id].claimed) {
                claimed.push(id);
            }
        }
        localStorage.setItem('gridchinAchievements', JSON.stringify(claimed));
    }

    static checkAll() {
        for (const id in this.achievements) {
            const achievement = this.achievements[id];
            if (!achievement.claimed && achievement.condition(window.game)) {
                this.unlock(id);
            }
        }
    }

    static unlock(id) {
        const achievement = this.achievements[id];
        if (!achievement || achievement.claimed) return;

        achievement.claimed = true;
        
        // Выдаем награду
        if (achievement.reward > 0) {
            if (id === 'finalStage') {
                // Для финального достижения награда - гемы
                window.game.gems += achievement.reward;
                this.showGemRewardNotification(achievement, achievement.reward);
            } else {
                window.game.coins += achievement.reward;
                this.showRewardNotification(achievement);
            }
        }
        
        // Применяем эффект
        if (achievement.effect) {
            this.applyEffect(achievement);
        }
        
        // Сохраняем
        this.saveAchievements();
        this.render();
        window.game.updateUI();
        window.game.saveGame();
        
        // Показываем уведомление
        this.showNotification(achievement);
    }

    static applyEffect(achievement) {
        switch(achievement.id) {
            case 'dobbleClick':
                window.game.clickValue += 1;
                break;
            case 'tenUpgrades':
                window.game.clickValue += 5;
                break;
            case 'bitcoin':
                window.game.miningValue += 1;
                break;
            case 'miningFarm':
                window.game.miningValue += 2;
                break;
            case 'sevenEleven':
                window.game.gems += 5;
                if (window.game.updateUI) {
                    window.game.updateUI();
                }
                this.showGemRewardNotification(achievement, 5);
                break;
            case 'energizer':
                window.game.maxEnergy += 500;
                if (window.game.energy < window.game.maxEnergy) {
                    window.game.energy = window.game.maxEnergy;
                }
                break;
            case 'finalStage':
                window.game.gems += 100;
                if (window.game.updateUI) {
                    window.game.updateUI();
                }
                break;
        }
    }

    static showNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">🏆</div>
            <div class="achievement-text">
                <div class="achievement-title">Достижение разблокировано!</div>
                <div class="achievement-name">${achievement.title}</div>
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

    static showRewardNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'reward-notification';
        notification.innerHTML = `
            <div class="reward-icon">🎁</div>
            <div class="reward-text">
                <div>Награда: +${window.game.formatNumber(achievement.reward)} коинов</div>
                <div class="reward-achievement">${achievement.title}</div>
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
        }, 2000);
    }

    static showGemRewardNotification(achievement, gemsAmount) {
        const notification = document.createElement('div');
        notification.className = 'gem-reward-notification';
        notification.innerHTML = `
            <div class="gem-reward-icon">💎</div>
            <div class="gem-reward-text">
                <div>Награда: +${gemsAmount} гемов</div>
                <div class="gem-reward-achievement">${achievement.title}</div>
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
        }, 2000);
    }

    static render() {
        const content = document.getElementById('achievementsContent');
        if (!content) return;

        content.innerHTML = '';
        
        for (const id in this.achievements) {
            const achievement = this.achievements[id];
            const item = document.createElement('div');
            item.className = `achievement-item ${achievement.claimed ? 'claimed' : 'locked'}`;
            
            let rewardText = '';
            if (achievement.reward > 0) {
                if (id === 'finalStage') {
                    rewardText = `Награда: <span class="reward-gems">+${achievement.reward} гемов</span>`;
                } else {
                    rewardText = `Награда: <span class="reward-coins">+${window.game.formatNumber(achievement.reward)}</span>`;
                }
            } else if (achievement.effect) {
                rewardText = `Эффект: <span class="reward-effect">${achievement.effect}</span>`;
            }
            
            // Расчет прогресса для отображения
            let progressText = '0%';
            if (!achievement.claimed) {
                switch(achievement.id) {
                    case 'jellyBeans':
                        const jellyProgress = Math.min(window.game.totalClicks / 425362 * 100, 100);
                        progressText = `${Math.floor(jellyProgress)}%`;
                        break;
                    case 'sevenEleven':
                        let sevenProgress = 0;
                        if (typeof DailyReward !== 'undefined' && DailyReward.totalClaims) {
                            sevenProgress = Math.min(DailyReward.totalClaims / 7 * 100, 100);
                        } else {
                            const saved = localStorage.getItem('gridchinDaily');
                            if (saved) {
                                const data = JSON.parse(saved);
                                sevenProgress = Math.min((data.totalClaims || 0) / 7 * 100, 100);
                            }
                        }
                        progressText = `${Math.floor(sevenProgress)}%`;
                        break;
                    case 'thousandClicks':
                        const thousandProgress = Math.min(window.game.totalClicks / 1000 * 100, 100);
                        progressText = `${Math.floor(thousandProgress)}%`;
                        break;
                    case 'endGame':
                        const endGameProgress = Math.min(window.game.coins / 100000000 * 100, 100);
                        progressText = `${Math.floor(endGameProgress)}%`;
                        break;
                    case 'energizer':
                        const energizerProgress = Math.min(window.game.maxEnergy / 3000 * 100, 100);
                        progressText = `${Math.floor(energizerProgress)}%`;
                        break;
                    case 'gemCollector':
                        const gemProgress = Math.min(window.game.gems / 10 * 100, 100);
                        progressText = `${Math.floor(gemProgress)}%`;
                        break;
                    case 'secondEnd':
                        const secondEndProgress = Math.min(window.game.coins / 150000000 * 100, 100);
                        progressText = `${Math.floor(secondEndProgress)}%`;
                        break;
                    case 'finalStage':
                        const finalStageProgress = Math.min(window.game.coins / 1000000000 * 100, 100);
                        progressText = `${Math.floor(finalStageProgress)}%`;
                        break;
                }
            }
            
            item.innerHTML = `
                <div class="achievement-header">
                    <div class="achievement-icon">${achievement.claimed ? '🏆' : '🔒'}</div>
                    <div class="achievement-info">
                        <div class="achievement-title">${achievement.title}</div>
                        <div class="achievement-status ${achievement.claimed ? 'claimed' : 'locked'}">
                            ${achievement.claimed ? 'Разблокировано' : 'Заблокировано'}
                        </div>
                    </div>
                </div>
                <div class="achievement-description">${achievement.description}</div>
                <div class="achievement-reward">${rewardText}</div>
                ${achievement.claimed ? 
                    '<div class="achievement-claimed-badge">✓ Получено</div>' : 
                    `<div class="achievement-progress">Прогресс: <span class="progress-text">${progressText}</span></div>`
                }
            `;
            
            content.appendChild(item);
        }

        this.addNotificationStyles();
    }

    static addNotificationStyles() {
        if (document.getElementById('achievementsStyles')) return;

        const style = document.createElement('style');
        style.id = 'achievementsStyles';
        style.textContent = `
            .achievement-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                margin-bottom: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                transition: all 0.3s ease;
            }
            
            .achievement-item.claimed {
                background: rgba(59, 130, 246, 0.1);
                border-color: rgba(59, 130, 246, 0.3);
            }
            
            .achievement-header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 10px;
            }
            
            .achievement-icon {
                font-size: 2rem;
                width: 50px;
                height: 50px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 50%;
            }
            
            .achievement-info {
                flex: 1;
            }
            
            .achievement-title {
                font-weight: bold;
                font-size: 1.1rem;
                color: #fbbf24;
                margin-bottom: 4px;
            }
            
            .achievement-status {
                font-size: 0.8rem;
                padding: 3px 10px;
                border-radius: 10px;
                display: inline-block;
            }
            
            .achievement-status.claimed {
                background: rgba(34, 197, 94, 0.2);
                color: #4ade80;
            }
            
            .achievement-status.locked {
                background: rgba(148, 163, 184, 0.2);
                color: #94a3b8;
            }
            
            .achievement-description {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin-bottom: 10px;
            }
            
            .achievement-reward {
                font-size: 0.9rem;
                margin-bottom: 10px;
            }
            
            .reward-coins {
                color: #fbbf24;
                font-weight: bold;
            }
            
            .reward-gems {
                color: #8b5cf6;
                font-weight: bold;
            }
            
            .reward-effect {
                color: #34d399;
                font-weight: bold;
            }
            
            .achievement-claimed-badge {
                background: rgba(34, 197, 94, 0.2);
                color: #4ade80;
                padding: 5px 12px;
                border-radius: 15px;
                font-size: 0.8rem;
                font-weight: bold;
                display: inline-block;
                border: 1px solid rgba(34, 197, 94, 0.3);
            }
            
            .achievement-progress {
                font-size: 0.9rem;
                color: #94a3b8;
            }
            
            .progress-text {
                color: #fbbf24;
                font-weight: bold;
            }
            
            /* Уведомления */
            .achievement-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border: 2px solid #fbbf24;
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
            
            .achievement-notification.show {
                transform: translateX(0);
            }
            
            .achievement-notification .achievement-icon {
                width: 40px;
                height: 40px;
                font-size: 1.5rem;
                background: rgba(251, 191, 36, 0.2);
                border: 2px solid #fbbf24;
            }
            
            .achievement-text {
                flex: 1;
            }
            
            .achievement-title {
                font-size: 0.8rem;
                color: #94a3b8;
                margin-bottom: 4px;
            }
            
            .achievement-notification .achievement-name {
                font-size: 1rem;
                color: #fbbf24;
                font-weight: bold;
            }
            
            .reward-notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border: 2px solid #10b981;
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
            
            .reward-notification.show {
                transform: translateX(0);
            }
            
            .reward-notification .reward-icon {
                width: 40px;
                height: 40px;
                font-size: 1.5rem;
                background: rgba(16, 185, 129, 0.2);
                border: 2px solid #10b981;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .reward-text {
                flex: 1;
            }
            
            .reward-text div {
                color: #10b981;
                font-weight: bold;
            }
            
            .reward-achievement {
                font-size: 0.9rem;
                color: #cbd5e1;
                margin-top: 4px;
            }
            
            .gem-reward-notification {
                position: fixed;
                top: 180px;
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
            
            .gem-reward-notification.show {
                transform: translateX(0);
            }
            
            .gem-reward-notification .gem-reward-icon {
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
            
            .gem-reward-text {
                flex: 1;
            }
            
            .gem-reward-text div {
                color: #8b5cf6;
                font-weight: bold;
            }
            
            .gem-reward-achievement {
                font-size: 0.9rem;
                color: #cbd5e1;
                margin-top: 4px;
            }
        `;
        
        document.head.appendChild(style);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    Achievements.init();
});