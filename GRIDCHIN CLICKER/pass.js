class GridchinPass {
    static premiumPrice = 40;
    static isPremium = false;
    
    // FREE PASS задания (1-21)
    static freeQuests = [
        { id: 1, title: 'Новичок', description: 'Кликни по монете 100 раз', type: 'clicks', target: 100, completed: false, claimed: false },
        { id: 2, title: 'Кликер ученика', description: 'Кликни по монете 500 раз', type: 'clicks', target: 500, completed: false, claimed: false },
        { id: 3, title: 'Опытный кликер', description: 'Кликни по монете 1000 раз', type: 'clicks', target: 1000, completed: false, claimed: false },
        { id: 4, title: 'Мастер кликов', description: 'Кликни по монете 2000 раз', type: 'clicks', target: 2000, completed: false, claimed: false },
        { id: 5, title: 'Эксперт кликов', description: 'Кликни по монете 5000 раз', type: 'clicks', target: 5000, completed: false, claimed: false },
        { id: 6, title: 'Легенда кликов', description: 'Кликни по монете 10000 раз', type: 'clicks', target: 10000, completed: false, claimed: false },
        { id: 7, title: 'Бог кликов', description: 'Кликни по монете 20000 раз', type: 'clicks', target: 20000, completed: false, claimed: false },
        
        { id: 8, title: 'Первое улучшение', description: 'Купи улучшение клика 1 раз', type: 'clickUpgrades', target: 1, completed: false, claimed: false },
        { id: 9, title: 'Второе улучшение', description: 'Купи улучшение клика 2 раза', type: 'clickUpgrades', target: 2, completed: false, claimed: false },
        { id: 10, title: 'Пятое улучшение', description: 'Купи улучшение клика 5 раз', type: 'clickUpgrades', target: 5, completed: false, claimed: false },
        { id: 11, title: 'Десятое улучшение', description: 'Купи улучшение клика 10 раз', type: 'clickUpgrades', target: 10, completed: false, claimed: false },
        
        { id: 12, title: 'Начало майнинга', description: 'Купи улучшение майнинга 1 раз', type: 'miningUpgrades', target: 1, completed: false, claimed: false },
        { id: 13, title: 'Развитие майнинга', description: 'Купи улучшение майнинга 2 раза', type: 'miningUpgrades', target: 2, completed: false, claimed: false },
        { id: 14, title: 'Усиление майнинга', description: 'Купи улучшение майнинга 3 раза', type: 'miningUpgrades', target: 3, completed: false, claimed: false },
        
        { id: 15, title: 'Восстановитель I', description: 'Восстанови 250 энергии', type: 'energyRefills', target: 250, completed: false, claimed: false },
        { id: 16, title: 'Восстановитель II', description: 'Восстанови 500 энергии', type: 'energyRefills', target: 500, completed: false, claimed: false },
        { id: 17, title: 'Восстановитель III', description: 'Восстанови 1000 энергии', type: 'energyRefills', target: 1000, completed: false, claimed: false },
        { id: 18, title: 'Восстановитель IV', description: 'Восстанови 1500 энергии', type: 'energyRefills', target: 1500, completed: false, claimed: false },
        
        { id: 19, title: 'Энергетик I', description: 'Улучши максимальный запас энергии на +500', type: 'energyCapacityUpgrades', target: 500, completed: false, claimed: false },
        { id: 20, title: 'Энергетик II', description: 'Улучши максимальный запас энергии на +1500', type: 'energyCapacityUpgrades', target: 1500, completed: false, claimed: false },
        { id: 21, title: 'Энергетик III', description: 'Улучши максимальный запас энергии на +3000', type: 'energyCapacityUpgrades', target: 3000, completed: false, claimed: false }
    ];

    // FREE PASS награды (1-21)
    static freeRewards = [
        { id: 1, description: '1000 коинов', type: 'coins', value: 1000, claimed: false },
        { id: 2, description: '5000 коинов', type: 'coins', value: 5000, claimed: false },
        { id: 3, description: '10000 коинов', type: 'coins', value: 10000, claimed: false },
        { id: 4, description: '20000 коинов', type: 'coins', value: 20000, claimed: false },
        { id: 5, description: '50000 коинов', type: 'coins', value: 50000, claimed: false },
        { id: 6, description: '1 гем', type: 'gems', value: 1, claimed: false },
        { id: 7, description: '3 гема', type: 'gems', value: 3, claimed: false },
        { id: 8, description: '5 гемов', type: 'gems', value: 5, claimed: false },
        { id: 9, description: '10 гемов', type: 'gems', value: 10, claimed: false },
        { id: 10, description: '10 гемов', type: 'gems', value: 10, claimed: false },
        { id: 11, description: '5 Pass Token', type: 'passTokens', value: 5, claimed: false },
        { id: 12, description: '10 Pass Token', type: 'passTokens', value: 10, claimed: false },
        { id: 13, description: '15 Pass Token', type: 'passTokens', value: 15, claimed: false },
        { id: 14, description: '20 Pass Token', type: 'passTokens', value: 20, claimed: false },
        { id: 15, description: '+1 к силе клика', type: 'clickUpgrade', value: 1, claimed: false },
        { id: 16, description: '+2 к силе клика', type: 'clickUpgrade', value: 2, claimed: false },
        { id: 17, description: '+3 к силе клика', type: 'clickUpgrade', value: 3, claimed: false },
        { id: 18, description: '+1 к силе майнера', type: 'miningUpgrade', value: 1, claimed: false },
        { id: 19, description: '+2 к силе майнера', type: 'miningUpgrade', value: 2, claimed: false },
        { id: 20, description: '+200 к максимальному запасу энергии', type: 'energyCapacity', value: 200, claimed: false },
        { id: 21, description: '+500 к максимальному запасу энергии', type: 'energyCapacity', value: 500, claimed: false }
    ];

    // PREMIUM PASS задания (22-26)
    static premiumQuests = [
        { id: 22, title: 'Стилист', description: 'Купи любой скин в разделе "Скины"', type: 'skinPurchase', target: 1, completed: false, claimed: false },
        { id: 23, title: 'Ежедневный исполнитель', description: 'Выполни все 3 ежедневных задания 1 раз', type: 'allDailyQuests', target: 1, completed: false, claimed: false },
        { id: 24, title: 'Награждаемый', description: 'Забери 3 дня ежедневных наград', type: 'dailyRewards', target: 3, completed: false, claimed: false },
        { id: 25, title: 'Везунчик', description: 'Прокрути колесо фортуны 3 раза', type: 'wheelSpins', target: 3, completed: false, claimed: false },
        { id: 26, title: 'Коллекционер', description: 'Купи набор "Злой GRIDCHIN" в "Скинах"', type: 'setPurchase', target: 1, completed: false, claimed: false }
    ];

    // PREMIUM PASS награды (22-26)
    static premiumRewards = [
        { id: 22, description: 'Скин Just Marcenko', type: 'skin', value: 'just-marchenko', claimed: false },
        { id: 23, description: '50 Pass Token', type: 'passTokens', value: 50, claimed: false },
        { id: 24, description: '25 гемов', type: 'gems', value: 25, claimed: false },
        { id: 25, description: '700000 коинов', type: 'coins', value: 700000, claimed: false },
        { id: 26, description: 'Скин Новогодний GRIDCHIN', type: 'skin', value: 'new-year-gridchin', claimed: false }
    ];

    // Статистика для отслеживания прогресса
    static stats = {
        clicks: 0,
        clickUpgrades: 0,
        miningUpgrades: 0,
        energyRefilled: 0,
        energyCapacityUpgrades: 0,
        skinsPurchased: 0,
        allDailyQuestsCompleted: 0,
        dailyRewardsClaimed: 0,
        wheelSpins: 0,
        setsPurchased: 0
    };

    static completedQuests = [];
    static claimedRewards = [];

    static init() {
        this.loadProgress();
        this.setupEventListeners();
        this.addPassStyles();
        this.syncFromGameData();
        this.checkAllQuests();
        this.render();
        
        console.log('GRIDCHIN Pass инициализирован:', {
            stats: this.stats,
            isPremium: this.isPremium,
            completedQuests: this.completedQuests,
            claimedRewards: this.claimedRewards
        });
    }

    static syncFromGameData(gameStats, completedQuests, claimedRewards, isPremium) {
        // Обновляем статистику из игры
        if (gameStats) {
            this.stats = { ...this.stats, ...gameStats };
        }
        
        if (completedQuests) {
            this.completedQuests = [...completedQuests];
        }
        
        if (claimedRewards) {
            this.claimedRewards = [...claimedRewards];
        }
        
        if (isPremium !== undefined) {
            this.isPremium = isPremium;
        }
        
        // Синхронизируем состояние квестов и наград
        this.updateQuestsFromData();
        this.updateRewardsFromData();
        
        console.log('Синхронизировано с игрой:', {
            stats: this.stats,
            isPremium: this.isPremium,
            completedQuests: this.completedQuests,
            claimedRewards: this.claimedRewards
        });
    }

    static updateQuestsFromData() {
        // Сначала сбрасываем все квесты
        const allQuests = [...this.freeQuests, ...this.premiumQuests];
        allQuests.forEach(quest => {
            quest.completed = false;
            quest.claimed = false;
        });
        
        // Затем устанавливаем правильное состояние
        allQuests.forEach(quest => {
            // Проверяем, есть ли квест в списке завершенных
            if (this.completedQuests.includes(quest.id)) {
                quest.completed = true;
                
                // Проверяем, получена ли награда за этот квест
                if (this.claimedRewards.includes(quest.id)) {
                    quest.claimed = true;
                }
            } else {
                // Проверяем прогресс для незавершенных квестов
                const currentProgress = this.getQuestProgress(quest);
                if (currentProgress >= quest.target) {
                    quest.completed = true;
                    // Добавляем в список завершенных, если его там нет
                    if (!this.completedQuests.includes(quest.id)) {
                        this.completedQuests.push(quest.id);
                    }
                }
            }
        });
    }

    static updateRewardsFromData() {
        // Обновляем состояние наград
        const allRewards = [...this.freeRewards, ...this.premiumRewards];
        allRewards.forEach(reward => {
            reward.claimed = this.claimedRewards.includes(reward.id);
        });
    }

    static loadProgress() {
        const saved = localStorage.getItem('gridchinPass');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                console.log('Загружены данные Pass из localStorage:', data);
                
                // Загружаем статистику
                if (data.stats) {
                    this.stats = { ...this.stats, ...data.stats };
                }
                
                // Загружаем списки
                if (data.completedQuests) {
                    this.completedQuests = data.completedQuests;
                }
                
                if (data.claimedRewards) {
                    this.claimedRewards = data.claimedRewards;
                }
                
                if (data.isPremium !== undefined) {
                    this.isPremium = data.isPremium;
                }
                
            } catch (e) {
                console.error('Ошибка при загрузке прогресса Pass:', e);
            }
        }
    }

    static saveProgress() {
        const data = {
            stats: this.stats,
            completedQuests: this.completedQuests,
            claimedRewards: this.claimedRewards,
            isPremium: this.isPremium
        };
        localStorage.setItem('gridchinPass', JSON.stringify(data));
        
        // Также сохраняем в основном сохранении игры
        if (window.game) {
            window.game.updatePassStats(this.stats);
            window.game.setPremiumPass(this.isPremium);
            
            // Обновляем списки завершенных квестов и полученных наград
            window.game.passQuestsCompleted = [...this.completedQuests];
            window.game.passRewardsClaimed = [...this.claimedRewards];
            
            window.game.saveGame();
        }
        
        console.log('Данные Pass сохранены:', data);
    }

    static setupEventListeners() {
        const passBtn = document.getElementById('passBtn');
        if (passBtn) {
            passBtn.addEventListener('click', () => {
                this.openPassModal();
            });
        }

        const closeBtn = document.querySelector('#passModal .close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closePassModal();
            });
        }

        const modal = document.getElementById('passModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closePassModal();
                }
            });
        }
    }

    static openPassModal() {
        this.checkAllQuests();
        this.render();
        document.getElementById('passModal').style.display = 'block';
    }

    static closePassModal() {
        document.getElementById('passModal').style.display = 'none';
    }

    static buyPremiumPass() {
        if (!window.game) {
            this.showErrorNotification('Игра не загружена!');
            return;
        }
        
        if (this.isPremium) {
            this.showNotification('ℹ️', 'Premium Pass уже куплен!');
            return;
        }

        if (window.game.passTokens < this.premiumPrice) {
            this.showNotification('❌', `Недостаточно Pass Token! Нужно ${this.premiumPrice}.`);
            return;
        }

        if (confirm(`Купить Premium Pass за ${this.premiumPrice} Pass Token?\n\nВы получите доступ к дополнительным заданиям и наградам!`)) {
            window.game.passTokens -= this.premiumPrice;
            this.isPremium = true;
            
            window.game.updateUI();
            this.saveProgress();
            this.render();
            
            this.showNotification('🎉', 'Premium Pass куплен! Теперь доступны эксклюзивные задания и награды!');
        }
    }

    // Методы для отслеживания прогресса - ИСПРАВЛЕННЫЕ
    static onCoinClick(clicks = 1) {
        this.stats.clicks += clicks;
        this.checkQuestType('clicks');
        this.saveProgress();
    }

    static onClickUpgrade() {
        this.stats.clickUpgrades++;
        this.checkQuestType('clickUpgrades');
        this.saveProgress();
    }

    static onMiningUpgrade() {
        this.stats.miningUpgrades++;
        this.checkQuestType('miningUpgrades');
        this.saveProgress();
    }

    static onEnergyRefill(amount) {
        this.stats.energyRefilled += amount;
        this.checkQuestType('energyRefills');
        this.saveProgress();
    }

    static onEnergyCapacityUpgrade(amount) {
        this.stats.energyCapacityUpgrades += amount;
        this.checkQuestType('energyCapacityUpgrades');
        this.saveProgress();
    }

    static onSkinPurchase() {
        this.stats.skinsPurchased++;
        this.checkQuestType('skinPurchase');
        this.saveProgress();
    }

    static onAllDailyQuestsCompleted() {
        this.stats.allDailyQuestsCompleted++;
        this.checkQuestType('allDailyQuests');
        this.saveProgress();
    }

    static onDailyRewardClaimed() {
        this.stats.dailyRewardsClaimed++;
        this.checkQuestType('dailyRewards');
        this.saveProgress();
    }

    static onWheelSpin() {
        this.stats.wheelSpins++;
        this.checkQuestType('wheelSpins');
        this.saveProgress();
    }

    static onSetPurchase() {
        console.log('Отслеживание покупки набора "Злой GRIDCHIN"');
        this.stats.setsPurchased++;
        this.checkQuestType('setPurchase');
        this.saveProgress();
    }

    static checkQuestType(type) {
        console.log(`Проверка квестов типа: ${type}`);
        
        const allQuests = [...this.freeQuests, ...this.premiumQuests];
        const questsOfType = allQuests.filter(quest => quest.type === type && !quest.completed);
        
        questsOfType.forEach(quest => {
            const currentProgress = this.getQuestProgress(quest);
            console.log(`Квест ${quest.id} (${quest.title}): прогресс ${currentProgress}/${quest.target}`);
            
            if (currentProgress >= quest.target) {
                quest.completed = true;
                
                if (!this.completedQuests.includes(quest.id)) {
                    this.completedQuests.push(quest.id);
                    console.log(`Квест ${quest.id} выполнен!`);
                    this.showQuestCompletedNotification(quest);
                }
                
                this.saveProgress();
            }
        });
    }

    static getQuestProgress(quest) {
        switch(quest.type) {
            case 'clicks':
                return Math.min(this.stats.clicks, quest.target);
            case 'clickUpgrades':
                return Math.min(this.stats.clickUpgrades, quest.target);
            case 'miningUpgrades':
                return Math.min(this.stats.miningUpgrades, quest.target);
            case 'energyRefills':
                return Math.min(this.stats.energyRefilled, quest.target);
            case 'energyCapacityUpgrades':
                return Math.min(this.stats.energyCapacityUpgrades, quest.target);
            case 'skinPurchase':
                return Math.min(this.stats.skinsPurchased, quest.target);
            case 'allDailyQuests':
                return Math.min(this.stats.allDailyQuestsCompleted, quest.target);
            case 'dailyRewards':
                return Math.min(this.stats.dailyRewardsClaimed, quest.target);
            case 'wheelSpins':
                return Math.min(this.stats.wheelSpins, quest.target);
            case 'setPurchase':
                return Math.min(this.stats.setsPurchased, quest.target);
            default:
                return 0;
        }
    }

    static checkAllQuests() {
        console.log('Проверка всех квестов...');
        
        // Обновляем статистику из игры
        if (window.game) {
            this.stats.clicks = Math.max(this.stats.clicks, window.game.totalClicks || 0);
            this.stats.clickUpgrades = Math.max(this.stats.clickUpgrades, window.game.upgrades.click.count || 0);
            this.stats.miningUpgrades = Math.max(this.stats.miningUpgrades, window.game.upgrades.mining.count || 0);
            this.stats.energyCapacityUpgrades = Math.max(this.stats.energyCapacityUpgrades, 
                (window.game.upgrades.energyCapacity && window.game.upgrades.energyCapacity.count * 500) || 0);
            
            // Проверяем выполнение всех ежедневных заданий
            if (window.game.dailyQuests) {
                const allCompleted = window.game.dailyQuests.every(quest => quest.completed);
                if (allCompleted && this.stats.allDailyQuestsCompleted === 0) {
                    this.stats.allDailyQuestsCompleted = 1;
                }
            }
        }
        
        // Проверяем все типы квестов
        const questTypes = ['clicks', 'clickUpgrades', 'miningUpgrades', 'energyRefills', 
                          'energyCapacityUpgrades', 'skinPurchase', 'allDailyQuests',
                          'dailyRewards', 'wheelSpins', 'setPurchase'];
        
        questTypes.forEach(type => {
            this.checkQuestType(type);
        });
        
        this.saveProgress();
    }

    static claimReward(rewardId) {
        console.log('Получение награды:', rewardId);
        
        const reward = this.getRewardById(rewardId);
        if (!reward) {
            console.error('Награда не найдена:', rewardId);
            this.showErrorNotification('Награда не найдена!');
            return;
        }
        
        // Проверяем, является ли награда премиумной
        const isPremiumReward = rewardId >= 22 && rewardId <= 26;
        if (isPremiumReward && !this.isPremium) {
            this.showErrorNotification('Эта награда доступна только с Premium Pass!');
            return;
        }
        
        // Проверяем, получена ли награда
        if (this.claimedRewards.includes(rewardId)) {
            console.log('Награда уже получена:', rewardId);
            this.showErrorNotification('Награда уже была получена!');
            return;
        }
        
        // Проверяем, выполнен ли соответствующий квест
        const quest = this.getQuestById(rewardId);
        if (!quest) {
            console.error('Квест не найден для награды:', rewardId);
            this.showErrorNotification('Квест не найден!');
            return;
        }
        
        if (!quest.completed) {
            console.error('Квест не выполнен для награды:', rewardId);
            this.showErrorNotification('Квест не выполнен!');
            return;
        }
        
        // Помечаем квест как полученный (для отображения)
        quest.claimed = true;
        
        // Добавляем награду в список полученных
        this.claimedRewards.push(rewardId);
        reward.claimed = true;

        console.log('Выдача награды:', rewardId, reward);

        // Выдаем награду
        switch(reward.type) {
            case 'coins':
                window.game.coins += reward.value;
                console.log('Добавлено коинов:', reward.value);
                break;
            case 'gems':
                window.game.gems += reward.value;
                console.log('Добавлено гемов:', reward.value);
                break;
            case 'passTokens':
                window.game.passTokens += reward.value;
                console.log('Добавлено токенов:', reward.value);
                break;
            case 'clickUpgrade':
                window.game.clickValue += reward.value;
                console.log('Добавлено к клику:', reward.value);
                break;
            case 'miningUpgrade':
                window.game.miningValue += reward.value;
                console.log('Добавлено к майнингу:', reward.value);
                break;
            case 'energyCapacity':
                window.game.maxEnergy += reward.value;
                console.log('Добавлено к энергии:', reward.value);
                break;
            case 'skin':
                // Разблокируем соответствующий скин
                if (window.SkinsManager && window.SkinsManager.skins[reward.value]) {
                    window.SkinsManager.skins[reward.value].unlocked = true;
                    window.SkinsManager.saveSkins();
                    
                    // Показываем уведомление о разблокировке скина
                    const skinName = reward.value === 'just-marchenko' ? 'Just Marcenko' : 
                                    reward.value === 'new-year-gridchin' ? 'Новогодний GRIDCHIN' : 'Эксклюзивный скин';
                    console.log(`Разблокирован скин: ${skinName} (${reward.value})`);
                }
                break;
        }

        // Сохраняем прогресс
        this.saveProgress();
        
        // Обновляем UI игры
        if (window.game.updateUI) {
            window.game.updateUI();
        }
        if (window.game.saveGame) {
            window.game.saveGame();
        }
        
        // Если был получен скин, обновляем отображение скинов
        if (reward.type === 'skin' && window.SkinsManager && window.SkinsManager.render) {
            setTimeout(() => {
                window.SkinsManager.render();
            }, 100);
        }
        
        // Показываем уведомление
        this.showRewardClaimedNotification(reward);
        
        // Перерисовываем панель пропуска
        this.render();
    }

    static claimAllRewards(type) {
        console.log('Получение всех наград типа:', type);
        
        let claimedCount = 0;
        const rewards = type === 'premium' ? this.premiumRewards : this.freeRewards;
        
        rewards.forEach(reward => {
            if (!this.claimedRewards.includes(reward.id)) {
                const quest = this.getQuestById(reward.id);
                const isPremiumReward = reward.id >= 22 && reward.id <= 26;
                
                // Проверяем, можно ли получить награду
                if (quest && quest.completed) {
                    if (!isPremiumReward || (isPremiumReward && this.isPremium)) {
                        this.claimReward(reward.id);
                        claimedCount++;
                    }
                }
            }
        });
        
        if (claimedCount > 0) {
            this.showNotification('🎉', `Получено ${claimedCount} наград!`);
        } else {
            this.showNotification('ℹ️', 'Нет доступных наград для получения');
        }
    }

    static render() {
        const content = document.getElementById('passContent');
        if (!content) return;

        const totalFreeQuests = this.freeQuests.length;
        const completedFreeQuests = this.completedQuests.filter(id => id <= 21).length;
        const claimedFreeRewards = this.claimedRewards.filter(id => id <= 21).length;

        content.innerHTML = `
            <div class="pass-container">
                <div class="pass-header">
                    <div class="pass-title">
                        <i class="fas fa-crown"></i>
                        <h2>GRIDCHIN Pass</h2>
                        ${this.isPremium ? '<span class="premium-badge">PREMIUM</span>' : ''}
                    </div>
                    
                    <div class="pass-actions">
                        ${!this.isPremium ? `
                            <button class="buy-premium-btn" onclick="GridchinPass.buyPremiumPass()">
                                <i class="fas fa-star"></i>
                                Купить Premium Pass (${this.premiumPrice} токенов)
                            </button>
                        ` : ''}
                    </div>
                    
                    <div class="pass-stats">
                        <div class="stat-item">
                            <div class="stat-label">Free Pass</div>
                            <div class="stat-value">${completedFreeQuests}/${totalFreeQuests}</div>
                        </div>
                        ${this.isPremium ? `
                            <div class="stat-item premium">
                                <div class="stat-label">Premium Pass</div>
                                <div class="stat-value">${this.completedQuests.filter(id => id >= 22).length}/5</div>
                            </div>
                        ` : ''}
                        <div class="stat-item">
                            <div class="stat-label">Ваши токены</div>
                            <div class="stat-value">${window.game ? window.game.passTokens || 0 : 0}</div>
                        </div>
                    </div>
                </div>

                <div class="pass-tabs">
                    <button class="pass-tab-btn active" data-tab="free">Free Pass</button>
                    <button class="pass-tab-btn" data-tab="premium">Premium Pass</button>
                </div>

                <div class="pass-tab-content active" id="freeTab">
                    <div class="pass-info-box">
                        <h3><i class="fas fa-unlock"></i> Бесплатный Pass</h3>
                        <p>Доступен всем игрокам. Выполняйте задания и получайте награды!</p>
                    </div>
                    
                    <div class="quests-list">
                        ${this.freeQuests.map(quest => this.renderQuestItem(quest)).join('')}
                    </div>
                    
                    <div class="rewards-list">
                        ${this.freeRewards.map(reward => this.renderRewardItem(reward)).join('')}
                    </div>
                    
                    <button class="claim-all-btn" onclick="GridchinPass.claimAllRewards('free')">
                        <i class="fas fa-gift"></i> Забрать все доступные награды
                    </button>
                </div>

                <div class="pass-tab-content" id="premiumTab">
                    ${!this.isPremium ? `
                        <div class="premium-locked">
                            <div class="premium-lock-icon">
                                <i class="fas fa-lock"></i>
                            </div>
                            <h3>Premium Pass заблокирован</h3>
                            <p>Приобретите Premium Pass за ${this.premiumPrice} Pass Token, чтобы получить доступ к эксклюзивным заданиям и наградам!</p>
                            <button class="buy-premium-btn" onclick="GridchinPass.buyPremiumPass()">
                                <i class="fas fa-star"></i> Купить Premium Pass
                            </button>
                            <div class="premium-features">
                                <h4>Что входит в Premium Pass:</h4>
                                <ul>
                                    <li><i class="fas fa-check"></i> 5 эксклюзивных заданий</li>
                                    <li><i class="fas fa-check"></i> 5 премиум наград</li>
                                    <li><i class="fas fa-check"></i> Эксклюзивные скины</li>
                                    <li><i class="fas fa-check"></i> Больше Pass Token</li>
                                </ul>
                            </div>
                        </div>
                    ` : `
                        <div class="pass-info-box premium">
                            <h3><i class="fas fa-star"></i> Premium Pass активен</h3>
                            <p>Доступ ко всем эксклюзивным заданиям и наградам открыт!</p>
                        </div>
                        
                        <div class="quests-list">
                            ${this.premiumQuests.map(quest => this.renderQuestItem(quest)).join('')}
                        </div>
                        
                        <div class="rewards-list">
                            ${this.premiumRewards.map(reward => this.renderRewardItem(reward)).join('')}
                        </div>
                        
                        <button class="claim-all-btn premium" onclick="GridchinPass.claimAllRewards('premium')">
                            <i class="fas fa-gift"></i> Забрать все доступные награды
                        </button>
                    `}
                </div>

                <div class="pass-footer">
                    <p><i class="fas fa-info-circle"></i> Pass Token можно получить из Free Pass и других активностей</p>
                    <p><i class="fas fa-sync-alt"></i> Прогресс сохраняется автоматически</p>
                    ${this.isPremium ? 
                        '<p><i class="fas fa-crown"></i> Premium Pass активен до следующего сезона</p>' : 
                        '<p><i class="fas fa-unlock-alt"></i> Premium Pass можно купить в любой момент</p>'
                    }
                </div>
            </div>
        `;

        this.setupTabs();
    }

    static renderQuestItem(quest) {
        const currentProgress = this.getQuestProgress(quest);
        const progressPercent = Math.min((currentProgress / quest.target) * 100, 100);
        const isCompleted = quest.completed;
        const isClaimed = quest.claimed;

        return `
            <div class="pass-quest-item ${isCompleted ? 'completed' : ''} ${isClaimed ? 'claimed' : ''}">
                <div class="quest-number">${quest.id}</div>
                <div class="quest-icon">${this.getQuestIcon(quest.type)}</div>
                <div class="quest-content">
                    <div class="quest-header">
                        <div class="quest-title">${quest.title}</div>
                        <div class="quest-status ${isCompleted ? 'completed' : 'in-progress'}">
                            ${isCompleted ? (isClaimed ? '✓ Получено' : 'Готово к получению') : 'В процессе'}
                        </div>
                    </div>
                    <div class="quest-description">${quest.description}</div>
                    <div class="quest-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progressPercent}%"></div>
                        </div>
                        <div class="progress-text">${currentProgress}/${quest.target}</div>
                    </div>
                </div>
            </div>
        `;
    }

    static renderRewardItem(reward) {
        const isPremiumReward = reward.id >= 22 && reward.id <= 26;
        const quest = this.getQuestById(reward.id);
        const isClaimed = reward.claimed;
        const isAvailable = !isClaimed && quest && quest.completed;
        const isLockedByPremium = isPremiumReward && !this.isPremium;

        return `
            <div class="pass-reward-item ${isClaimed ? 'claimed' : ''} 
                                          ${isAvailable ? 'available' : 'locked'}
                                          ${isPremiumReward ? 'premium' : ''}
                                          ${isLockedByPremium ? 'premium-locked' : ''}">
                <div class="reward-number">${reward.id}</div>
                <div class="reward-icon ${isPremiumReward ? 'premium' : ''}">${this.getRewardIcon(reward.type)}</div>
                <div class="reward-content">
                    <div class="reward-description">${reward.description}</div>
                    ${isClaimed ? 
                        '<div class="reward-status claimed">✓ Получено</div>' :
                        (isLockedByPremium ? 
                            '<div class="reward-status premium-locked"><i class="fas fa-lock"></i> Premium</div>' :
                            (isAvailable ? 
                                `<button class="claim-reward-btn ${isPremiumReward ? 'premium' : ''}" onclick="GridchinPass.claimReward(${reward.id})">
                                    Забрать
                                </button>` :
                                '<div class="reward-status locked">Заблокировано</div>'
                            )
                        )
                    }
                </div>
            </div>
        `;
    }

    static getQuestById(id) {
        if (id <= 21) return this.freeQuests.find(q => q.id === id);
        return this.premiumQuests.find(q => q.id === id);
    }

    static getRewardById(id) {
        if (id <= 21) return this.freeRewards.find(r => r.id === id);
        return this.premiumRewards.find(r => r.id === id);
    }

    static getQuestIcon(type) {
        switch(type) {
            case 'clicks': return '👆';
            case 'clickUpgrades': return '⚡';
            case 'miningUpgrades': return '⛏️';
            case 'energyRefills': return '🔋';
            case 'energyCapacityUpgrades': return '⚡';
            case 'skinPurchase': return '🎨';
            case 'allDailyQuests': return '📅';
            case 'dailyRewards': return '🎁';
            case 'wheelSpins': return '🎡';
            case 'setPurchase': return '🎁';
            default: return '🎯';
        }
    }

    static getRewardIcon(type) {
        switch(type) {
            case 'coins': return '💰';
            case 'gems': return '💎';
            case 'passTokens': return '🎫';
            case 'clickUpgrade': return '⚡';
            case 'miningUpgrade': return '⛏️';
            case 'energyCapacity': return '🔋';
            case 'skin': return '🎨';
            default: return '🎁';
        }
    }

    static setupTabs() {
        const tabBtns = document.querySelectorAll('.pass-tab-btn');
        const tabContents = document.querySelectorAll('.pass-tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.dataset.tab;
                
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                btn.classList.add('active');
                document.getElementById(`${tabId}Tab`).classList.add('active');
            });
        });
    }

    static showQuestCompletedNotification(quest) {
        const notification = document.createElement('div');
        notification.className = 'pass-notification';
        notification.innerHTML = `
            <div class="notification-icon">🎯</div>
            <div class="notification-text">
                <div>Квест выполнен!</div>
                <div class="notification-details">${quest.title}</div>
            </div>
        `;
        
        document.body.appendChild(notification);
        notification.style.top = '20px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%) translateY(-100px)';
        notification.style.border = '2px solid #f59e0b';
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(0)';
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(-100px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    static showRewardClaimedNotification(reward) {
        const notification = document.createElement('div');
        notification.className = 'pass-notification';
        notification.innerHTML = `
            <div class="notification-icon">🎁</div>
            <div class="notification-text">
                <div>Награда получена!</div>
                <div class="notification-details">${reward.description}</div>
            </div>
        `;
        
        document.body.appendChild(notification);
        notification.style.top = '80px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%) translateY(-100px)';
        notification.style.border = '2px solid #10b981';
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(0)';
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(-100px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    static showNotification(icon, message) {
        const notification = document.createElement('div');
        notification.className = 'pass-notification';
        notification.innerHTML = `
            <div class="notification-icon">${icon}</div>
            <div class="notification-text">${message}</div>
        `;
        
        document.body.appendChild(notification);
        notification.style.top = '140px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%) translateY(-100px)';
        notification.style.border = '2px solid #3b82f6';
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(0)';
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(-100px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 2000);
    }

    static showErrorNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'pass-notification error';
        notification.innerHTML = `
            <div class="notification-icon">❌</div>
            <div class="notification-text">${message}</div>
        `;
        
        document.body.appendChild(notification);
        notification.style.top = '200px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%) translateY(-100px)';
        notification.style.border = '2px solid #ef4444';
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(0)';
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(-100px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 2000);
    }

    static addPassStyles() {
        if (document.getElementById('passStyles')) return;

        const style = document.createElement('style');
        style.id = 'passStyles';
        style.textContent = `
            .pass-container {
                text-align: center;
            }
            
            .pass-header {
                margin-bottom: 20px;
            }
            
            .pass-title {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                margin-bottom: 15px;
                flex-wrap: wrap;
            }
            
            .pass-title i {
                color: #f59e0b;
                font-size: 1.8rem;
            }
            
            .pass-title h2 {
                color: #f59e0b;
                font-size: 1.5rem;
                margin: 0;
            }
            
            .pass-actions {
                margin-bottom: 15px;
            }
            
            .pass-tab-content {
                display: none;
            }
            
            .pass-tab-content.active {
                display: block;
            }
            
            .quests-list, .rewards-list {
                max-height: 300px;
                overflow-y: auto;
            }
            
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.02); }
                100% { transform: scale(1); }
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (window.game && window.GridchinPass) {
            GridchinPass.init();
        }
    }, 100);
});

// Делаем глобально доступным
window.GridchinPass = GridchinPass;