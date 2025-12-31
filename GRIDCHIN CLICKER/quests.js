class QuestManager {
    static init() {
        this.addQuestsStyles();
        this.setupEventListeners();
        this.checkAllQuestsProgress(); // Проверяем прогресс сразу при инициализации
        this.render();
    }

    static setupEventListeners() {
        const questsBtn = document.getElementById('questsBtn');
        if (questsBtn) {
            questsBtn.addEventListener('click', () => {
                this.openQuestsModal();
            });
        }

        const closeBtn = document.querySelector('#questsModal .close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeQuestsModal();
            });
        }
    }

    static checkAllQuestsProgress() {
        if (!window.game || !window.game.dailyQuests) return;
        
        let updated = false;
        let allCompleted = true;
        
        window.game.dailyQuests.forEach(quest => {
            if (!quest.completed) {
                const wasCompleted = quest.completed;
                
                switch(quest.type) {
                    case 'clicks':
                        quest.progress = Math.min(window.game.totalClicks, quest.target);
                        quest.completed = window.game.totalClicks >= quest.target;
                        break;
                    case 'coins':
                        quest.progress = Math.min(window.game.coins, quest.target);
                        quest.completed = window.game.coins >= quest.target;
                        break;
                    case 'energy':
                        quest.progress = Math.min(window.game.energySpentToday || 0, quest.target);
                        quest.completed = (window.game.energySpentToday || 0) >= quest.target;
                        break;
                }
                
                if (quest.completed && !wasCompleted) {
                    updated = true;
                    this.showQuestCompletedNotification(quest);
                }
            }
            
            // Проверяем, все ли задания выполнены
            if (!quest.completed) {
                allCompleted = false;
            }
        });
        
        // Проверка всех выполненных заданий для GRIDCHIN Pass
        if (allCompleted && window.game.dailyQuests.every(quest => quest.completed) && window.GridchinPass && typeof window.GridchinPass.onAllDailyQuestsCompleted === 'function') {
            window.GridchinPass.onAllDailyQuestsCompleted();
        }
        
        if (updated) {
            window.game.saveGame();
            this.render();
        }
    }

    // Этот метод будет вызываться при каждом клике
    static onCoinClick() {
        this.checkAllQuestsProgress();
    }

    static claimQuest(questId) {
        if (!window.game) return;
        
        const questIndex = window.game.dailyQuests.findIndex(q => q.id === questId);
        if (questIndex === -1) return;
        
        const quest = window.game.dailyQuests[questIndex];
        if (!quest || !quest.completed || quest.claimed) return;
        
        // Помечаем как полученное
        quest.claimed = true;
        
        // Добавляем гемы на баланс
        window.game.gems += quest.reward;
        
        // Показываем анимацию
        this.showGemRewardAnimation(quest.reward);
        
        // Сохраняем и обновляем UI
        window.game.saveGame();
        window.game.updateUI();
        
        // Перерисовываем список заданий
        this.render();
        
        // Показываем уведомление
        this.showClaimNotification(quest.reward);
    }

    static claimAllQuests() {
        if (!window.game) return;
        
        let totalGems = 0;
        let claimedCount = 0;
        
        window.game.dailyQuests.forEach(quest => {
            if (quest.completed && !quest.claimed) {
                quest.claimed = true;
                totalGems += quest.reward;
                claimedCount++;
            }
        });
        
        if (claimedCount > 0) {
            window.game.gems += totalGems;
            
            // Показываем анимацию
            this.showGemRewardAnimation(totalGems);
            
            // Сохраняем и обновляем
            window.game.saveGame();
            window.game.updateUI();
            this.render();
            
            // Показываем уведомление
            this.showClaimNotification(totalGems, true);
        }
    }

    static render() {
        const content = document.getElementById('questsContent');
        if (!content || !window.game) return;

        const completedCount = window.game.dailyQuests.filter(q => q.completed).length || 0;
        const claimedCount = window.game.dailyQuests.filter(q => q.claimed).length || 0;
        const totalQuests = window.game.dailyQuests.length || 0;
        
        content.innerHTML = `
            <div class="quests-header">
                <div class="quests-title">
                    <i class="fas fa-tasks"></i>
                    <h2>Ежедневные задания</h2>
                </div>
                <div class="quests-progress">
                    <div class="progress-text">${completedCount}/${totalQuests} выполнено</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${totalQuests > 0 ? (completedCount / totalQuests) * 100 : 0}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="quests-info">
                <p>💡 Задания обновляются каждый день в 00:00</p>
                <p>💡 Выполняйте задания, чтобы получать гемы</p>
                <p>💡 Гемы можно потратить в разделе "Скины"</p>
            </div>
            
            <div class="gems-counter">
                <div class="gems-icon">💎</div>
                <div class="gems-amount">${window.game.formatNumber(window.game.gems || 0)} гемов</div>
            </div>
            
            <div class="quests-list">
                ${(window.game.dailyQuests || []).map(quest => this.renderQuestItem(quest)).join('')}
                ${!window.game.dailyQuests || window.game.dailyQuests.length === 0 ? 
                    '<div class="no-quests">Нет активных заданий. Новые появятся завтра!</div>' : ''}
            </div>
            
            <div class="quests-footer">
                <button class="claim-all-btn ${completedCount === claimedCount || completedCount === 0 ? 'disabled' : ''}" 
                        onclick="QuestManager.claimAllQuests()"
                        ${completedCount === claimedCount || completedCount === 0 ? 'disabled' : ''}>
                    Забрать все награды
                </button>
                <div class="reset-time">
                    <i class="fas fa-clock"></i>
                    <span>Новые задания через: ${this.getTimeUntilReset()}</span>
                </div>
            </div>
        `;
    }

    static renderQuestItem(quest) {
        if (!quest) return '';
        
        // Рассчитываем прогресс
        let progress = 0;
        let progressText = '';
        
        switch(quest.type) {
            case 'clicks':
                progress = Math.min(window.game.totalClicks || 0, quest.target);
                progressText = `${window.game.formatNumber(progress)}/${window.game.formatNumber(quest.target)} кликов`;
                break;
            case 'coins':
                progress = Math.min(window.game.coins || 0, quest.target);
                progressText = `${window.game.formatNumber(progress)}/${window.game.formatNumber(quest.target)} коинов`;
                break;
            case 'energy':
                progress = Math.min(window.game.energySpentToday || 0, quest.target);
                progressText = `${progress}/${quest.target} энергии`;
                break;
        }
        
        const progressPercent = quest.target > 0 ? Math.min((progress / quest.target) * 100, 100) : 0;
        const icon = this.getQuestIcon(quest.type);
        
        return `
            <div class="quest-item ${quest.completed ? 'completed' : ''} ${quest.claimed ? 'claimed' : ''}">
                <div class="quest-icon">${icon}</div>
                <div class="quest-content">
                    <div class="quest-header">
                        <div class="quest-name">${this.getQuestName(quest.type)}</div>
                        <div class="quest-reward">
                            <span class="gem-icon">💎</span>
                            <span class="reward-amount">+${quest.reward || 0}</span>
                        </div>
                    </div>
                    <div class="quest-description">${quest.description || 'Задание'}</div>
                    <div class="quest-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progressPercent}%"></div>
                        </div>
                        <div class="progress-text">${progressText}</div>
                    </div>
                    ${quest.completed ? 
                        (quest.claimed ? 
                            `<div class="quest-claimed">✅ Награда получена</div>` :
                            `<button class="claim-btn" onclick="QuestManager.claimQuest(${quest.id})">
                                Получить ${quest.reward || 0} 💎
                            </button>`
                        ) : 
                        `<div class="quest-status">В процессе... ${Math.round(progressPercent)}%</div>`
                    }
                </div>
            </div>
        `;
    }

    static getQuestIcon(type) {
        switch(type) {
            case 'clicks': return '👆';
            case 'coins': return '💰';
            case 'energy': return '⚡';
            default: return '🎯';
        }
    }

    static getQuestName(type) {
        switch(type) {
            case 'clicks': return 'Клик-мастер';
            case 'coins': return 'Золотоискатель';
            case 'energy': return 'Энерджайзер';
            default: return 'Задание';
        }
    }

    static getTimeUntilReset() {
        const now = new Date();
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        
        const diff = tomorrow - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        return `${hours.toString().padStart(2, '0')}ч ${minutes.toString().padStart(2, '0')}м`;
    }

    static openQuestsModal() {
        // Проверяем прогресс перед открытием
        this.checkAllQuestsProgress();
        this.render();
        document.getElementById('questsModal').style.display = 'block';
    }

    static closeQuestsModal() {
        document.getElementById('questsModal').style.display = 'none';
    }

    static showQuestCompletedNotification(quest) {
        const notification = document.createElement('div');
        notification.className = 'quest-notification notification';
        notification.innerHTML = `
            <div class="quest-notification-icon">🎉</div>
            <div class="quest-notification-text">
                <div>Задание выполнено!</div>
                <div class="quest-name">${this.getQuestName(quest.type)}</div>
            </div>
        `;
        
        document.body.appendChild(notification);
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.border = '2px solid #f59e0b';
        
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

    static showClaimNotification(gems, isMultiple = false) {
        const notification = document.createElement('div');
        notification.className = 'gem-claim-notification notification';
        notification.innerHTML = `
            <div class="gem-notification-icon">💎</div>
            <div class="gem-notification-text">
                <div>${isMultiple ? 'Награды получены!' : 'Награда получена!'}</div>
                <div class="gem-amount">+${gems} гемов</div>
            </div>
        `;
        
        document.body.appendChild(notification);
        notification.style.top = '80px';
        notification.style.right = '20px';
        notification.style.border = '2px solid #8b5cf6';
        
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

    static showGemRewardAnimation(gems) {
        const animation = document.createElement('div');
        animation.className = 'gem-reward-animation';
        animation.innerHTML = `
            <div class="gem-icon">💎</div>
            <div class="gem-text">+${gems}</div>
        `;
        
        document.body.appendChild(animation);
        
        // Анимация
        animation.animate([
            { 
                transform: 'translate(-50%, 0) scale(1)', 
                opacity: 1 
            },
            { 
                transform: 'translate(-50%, -100px) scale(1.5)', 
                opacity: 0 
            }
        ], {
            duration: 1500,
            easing: 'ease-out'
        });
        
        setTimeout(() => {
            if (animation.parentNode) {
                animation.remove();
            }
        }, 1500);
    }

    static addQuestsStyles() {
        if (document.getElementById('questsStyles')) return;

        const style = document.createElement('style');
        style.id = 'questsStyles';
        style.textContent = `
            #questsModal .modal-content {
                max-height: 85vh;
            }
            
            .quests-header {
                margin-bottom: 20px;
            }
            
            .quests-title {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 15px;
            }
            
            .quests-title i {
                color: #fbbf24;
                font-size: 1.5rem;
            }
            
            .quests-title h2 {
                color: #fbbf24;
                font-size: 1.5rem;
            }
            
            .quests-progress {
                background: rgba(255, 255, 255, 0.05);
                padding: 15px;
                border-radius: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .progress-text {
                text-align: center;
                color: #cbd5e1;
                margin-bottom: 10px;
                font-weight: 600;
            }
            
            .progress-bar {
                height: 10px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 5px;
                overflow: hidden;
            }
            
            .progress-bar .progress-fill {
                height: 100%;
                background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%);
                transition: width 0.3s ease;
            }
            
            .quests-info {
                background: rgba(59, 130, 246, 0.1);
                padding: 15px;
                border-radius: 15px;
                margin-bottom: 20px;
                border: 1px solid rgba(59, 130, 246, 0.2);
            }
            
            .quests-info p {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin-bottom: 8px;
                line-height: 1.4;
            }
            
            .quests-info p:last-child {
                margin-bottom: 0;
            }
            
            .gems-counter {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
                padding: 15px;
                border-radius: 15px;
                margin-bottom: 20px;
            }
            
            .gems-icon {
                font-size: 2rem;
            }
            
            .gems-amount {
                font-size: 1.3rem;
                font-weight: bold;
                color: white;
            }
            
            .quests-list {
                margin-bottom: 20px;
            }
            
            .no-quests {
                text-align: center;
                color: #94a3b8;
                padding: 30px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .quest-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                margin-bottom: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                gap: 15px;
                transition: all 0.3s ease;
            }
            
            .quest-item.completed {
                background: rgba(34, 197, 94, 0.1);
                border-color: rgba(34, 197, 94, 0.2);
            }
            
            .quest-item.claimed {
                opacity: 0.7;
            }
            
            .quest-icon {
                font-size: 2rem;
                width: 50px;
                height: 50px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 50%;
                flex-shrink: 0;
            }
            
            .quest-content {
                flex: 1;
            }
            
            .quest-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 10px;
            }
            
            .quest-name {
                font-weight: bold;
                font-size: 1.1rem;
                color: white;
            }
            
            .quest-reward {
                display: flex;
                align-items: center;
                gap: 5px;
                background: rgba(251, 191, 36, 0.1);
                padding: 5px 10px;
                border-radius: 15px;
                border: 1px solid rgba(251, 191, 36, 0.3);
            }
            
            .gem-icon {
                font-size: 1.1rem;
            }
            
            .reward-amount {
                color: #fbbf24;
                font-weight: bold;
            }
            
            .quest-description {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin-bottom: 10px;
                line-height: 1.4;
            }
            
            .quest-progress {
                margin-bottom: 10px;
            }
            
            .quest-progress .progress-bar {
                height: 6px;
                margin-bottom: 5px;
            }
            
            .quest-progress .progress-text {
                text-align: right;
                font-size: 0.8rem;
                color: #94a3b8;
                margin-bottom: 0;
            }
            
            .claim-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                border: none;
                color: white;
                padding: 10px 15px;
                border-radius: 12px;
                cursor: pointer;
                font-weight: bold;
                width: 100%;
                transition: all 0.3s ease;
            }
            
            .claim-btn:active {
                transform: scale(0.98);
            }
            
            .quest-status {
                text-align: center;
                color: #94a3b8;
                font-size: 0.9rem;
                padding: 10px;
            }
            
            .quest-claimed {
                text-align: center;
                color: #10b981;
                font-weight: bold;
                padding: 10px;
                background: rgba(16, 185, 129, 0.1);
                border-radius: 10px;
            }
            
            .quests-footer {
                margin-top: 20px;
            }
            
            .claim-all-btn {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                border: none;
                color: white;
                padding: 15px;
                border-radius: 15px;
                cursor: pointer;
                font-weight: bold;
                width: 100%;
                margin-bottom: 15px;
                transition: all 0.3s ease;
            }
            
            .claim-all-btn.disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.7;
            }
            
            .claim-all-btn:active:not(.disabled) {
                transform: scale(0.98);
            }
            
            .reset-time {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                color: #94a3b8;
                font-size: 0.9rem;
            }
            
            .reset-time i {
                color: #3b82f6;
            }
            
            /* Уведомления */
            .quest-notification {
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border: 2px solid #f59e0b;
                border-radius: 15px;
                padding: 15px;
                display: flex;
                align-items: center;
                gap: 15px;
                z-index: 2000;
                max-width: 300px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .gem-claim-notification {
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border: 2px solid #8b5cf6;
                border-radius: 15px;
                padding: 15px;
                display: flex;
                align-items: center;
                gap: 15px;
                z-index: 2000;
                max-width: 300px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            }
            
            .quest-notification-icon {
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
            
            .gem-notification-icon {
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
            
            .quest-notification-text, .gem-notification-text {
                flex: 1;
            }
            
            .quest-notification-text div {
                color: #f59e0b;
                font-weight: bold;
            }
            
            .gem-notification-text div {
                color: #8b5cf6;
                font-weight: bold;
            }
            
            .quest-notification-text .quest-name {
                font-size: 0.9rem;
                color: #cbd5e1;
                margin-top: 4px;
            }
            
            .gem-notification-text .gem-amount {
                font-size: 0.9rem;
                color: #fbbf24;
                margin-top: 4px;
            }
            
            /* Анимация гемов */
            .gem-reward-animation {
                position: fixed;
                bottom: 200px;
                left: 50%;
                transform: translateX(-50%);
                font-size: 2rem;
                font-weight: bold;
                color: #8b5cf6;
                text-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
                z-index: 3000;
                pointer-events: none;
                text-align: center;
            }
            
            .gem-reward-animation .gem-icon {
                font-size: 3rem;
            }
            
            .gem-reward-animation .gem-text {
                font-size: 1.5rem;
                margin-top: 5px;
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    QuestManager.init();
});

// Экспортируем для глобального доступа
window.QuestManager = QuestManager;