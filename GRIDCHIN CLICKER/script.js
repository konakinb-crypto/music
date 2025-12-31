class Game {
    constructor() {
        this.coins = 0;
        this.gems = 0;
        this.passTokens = 0;
        this.totalClicks = 0;
        this.clickValue = 1;
        this.miningValue = 0;
        this.energy = 1000;
        this.maxEnergy = 1000;
        this.energyRegen = 1;
        this.energySpentToday = 0;
        this.currentSkin = 'default';
        
        // Обновленные пороги прогрессивных скинов
        this.skinThresholds = [
            1000, 2500, 5000, 7500, 10000, 15000, 25000, 50000, 
            75000, 100000, 150000, 250000, 
            375000, 500000, 600000, 
            800000, 1000000, 
            1500000, 2000000, 
            3000000, 5000000, 7500000, 10000000, 
            17500000, 25000000, 50000000, 70000000, 100000000,
            120000000, 150000000, 170000000, 200000000, 500000000, 750000000, 1000000000
        ];
        
        this.upgrades = {
            click: { count: 0, basePrice: 1000 },
            mining: { count: 0, basePrice: 10000 },
            energyCapacity: { count: 0, basePrice: 5000 },
            energyRegen: { count: 0, basePrice: 2500 }
        };
        this.achievements = new Set();
        this.usedPromocodes = new Set();
        this.dailyQuests = [];
        this.lastDailyQuestsDate = null;
        
        this.passStats = {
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
        this.passQuestsCompleted = [];
        this.passRewardsClaimed = [];
        this.isPremiumPass = false;
    }

    init() {
        this.loadGame();
        this.calculateOfflineProgress();
        this.setupEventListeners();
        this.startMining();
        this.startEnergyRegen();
        this.updateUI();
        this.checkDailyReward();
        this.checkAchievements();
        this.generateDailyQuestsIfNeeded();
        
        if (window.GridchinPass && typeof window.GridchinPass.init === 'function') {
            window.GridchinPass.syncFromGameData(
                this.passStats, 
                this.passQuestsCompleted, 
                this.passRewardsClaimed,
                this.isPremiumPass
            );
            window.GridchinPass.init();
        }
        
        if (window.SkinsManager && window.SkinsManager.updateProgressiveSkinThresholds) {
            window.SkinsManager.updateProgressiveSkinThresholds();
        }
        
        if (window.SettingsManager && typeof window.SettingsManager.init === 'function') {
            window.SettingsManager.init();
        }
        
        if (window.WheelOfFortune && typeof window.WheelOfFortune.init === 'function') {
            window.WheelOfFortune.init();
        }
    }

    calculateOfflineProgress() {
        const saved = localStorage.getItem('gridchinClicker');
        if (!saved) return;
        
        const gameData = JSON.parse(saved);
        const lastPlayed = gameData.lastPlayed || Date.now();
        const now = Date.now();
        const timePassedSeconds = Math.floor((now - lastPlayed) / 1000);
        
        const maxOfflineTime = 604800;
        const offlineTime = Math.min(timePassedSeconds, maxOfflineTime);
        
        if (offlineTime > 0) {
            const miningPerSecond = this.miningValue;
            const offlineMiningCoins = Math.floor(miningPerSecond * offlineTime);
            
            const energyRegenPerSecond = this.energyRegen / 1;
            const maxEnergyToRegen = this.maxEnergy - (gameData.energy || this.energy);
            const energyRegenTime = Math.floor(maxEnergyToRegen / energyRegenPerSecond);
            
            let offlineEnergyRegen = 0;
            if (maxEnergyToRegen > 0 && energyRegenTime > 0) {
                const actualRegenTime = Math.min(offlineTime, energyRegenTime);
                offlineEnergyRegen = Math.floor(energyRegenPerSecond * actualRegenTime);
            }
            
            this.coins += offlineMiningCoins;
            this.energy = Math.min(this.maxEnergy, (gameData.energy || this.energy) + offlineEnergyRegen);
            
            if (offlineMiningCoins > 0 || offlineEnergyRegen > 0) {
                this.showOfflineProgressNotification(offlineTime, offlineMiningCoins, offlineEnergyRegen);
            }
        }
    }

    showOfflineProgressNotification(offlineSeconds, minedCoins, restoredEnergy) {
        const hours = Math.floor(offlineSeconds / 3600);
        const minutes = Math.floor((offlineSeconds % 3600) / 60);
        const seconds = offlineSeconds % 60;
        
        let timeText = '';
        if (hours > 0) timeText += `${hours}ч `;
        if (minutes > 0) timeText += `${minutes}м `;
        if (seconds > 0) timeText += `${seconds}с`;
        
        const notification = document.createElement('div');
        notification.className = 'offline-notification notification';
        
        let notificationHTML = `
            <div class="notification-icon">⏰</div>
            <div class="notification-text">
                <div>Вы вернулись!</div>
                <div class="offline-time">Оффлайн: ${timeText}</div>
        `;
        
        if (minedCoins > 0) {
            notificationHTML += `<div class="offline-mining">Майнинг: +${this.formatNumber(minedCoins)}</div>`;
        }
        
        if (restoredEnergy > 0) {
            notificationHTML += `<div class="offline-energy">Энергия: +${restoredEnergy}</div>`;
        }
        
        notificationHTML += `</div>`;
        notification.innerHTML = notificationHTML;
        
        document.body.appendChild(notification);
        
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.border = '2px solid #3b82f6';
        notification.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    setupEventListeners() {
        const coin = document.getElementById('coin');
        const clickSound = document.getElementById('clickSound');
        
        if (!coin) {
            console.error('Coin element not found!');
            return;
        }

        coin.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            this.handleCoinClick(touch.clientX, touch.clientY, true);
            this.handleMultiTouch(e);
        }, { passive: false });

        coin.addEventListener('mousedown', (e) => {
            this.handleCoinClick(e.clientX, e.clientY, false);
        });

        this.setupMenuButtons();
        this.setupModalClose();
    }

    setupMenuButtons() {
        const shopBtn = document.getElementById('shopBtn');
        if (shopBtn) {
            shopBtn.addEventListener('click', () => {
                this.openModal('shopModal');
                setTimeout(() => {
                    if (window.Shop && typeof window.Shop.renderShop === 'function') {
                        window.Shop.renderShop();
                    }
                }, 50);
            });
        }

        const skinsBtn = document.getElementById('skinsBtn');
        if (skinsBtn) {
            skinsBtn.addEventListener('click', () => {
                this.openModal('skinsModal');
                setTimeout(() => {
                    if (window.SkinsManager && typeof window.SkinsManager.render === 'function') {
                        window.SkinsManager.render();
                    }
                }, 50);
            });
        }

        const gamesBtn = document.getElementById('gamesBtn');
        if (gamesBtn) {
            gamesBtn.addEventListener('click', () => {
                window.location.href = 'game.html';
            });
        }

        const achievementsBtn = document.getElementById('achievementsBtn');
        if (achievementsBtn) {
            achievementsBtn.addEventListener('click', () => {
                this.openModal('achievementsModal');
                setTimeout(() => {
                    if (window.Achievements && typeof window.Achievements.render === 'function') {
                        window.Achievements.render();
                    }
                }, 50);
            });
        }

        const questsBtn = document.getElementById('questsBtn');
        if (questsBtn) {
            questsBtn.addEventListener('click', () => {
                this.openModal('questsModal');
                setTimeout(() => {
                    if (window.QuestManager && typeof window.QuestManager.render === 'function') {
                        window.QuestManager.render();
                    }
                }, 50);
            });
        }

        const passBtn = document.getElementById('passBtn');
        if (passBtn) {
            passBtn.addEventListener('click', () => {
                this.openModal('passModal');
                setTimeout(() => {
                    if (window.GridchinPass && typeof window.GridchinPass.render === 'function') {
                        window.GridchinPass.render();
                    }
                }, 50);
            });
        }

        const wheelBtn = document.getElementById('wheelBtn');
        if (wheelBtn) {
            wheelBtn.addEventListener('click', () => {
                if (window.WheelOfFortune && typeof window.WheelOfFortune.showWheel === 'function') {
                    window.WheelOfFortune.showWheel();
                }
            });
        }

        const exchangeBtn = document.getElementById('exchangeBtn');
        if (exchangeBtn) {
            exchangeBtn.addEventListener('click', () => {
                window.location.href = 'cards/crypto_card.html';
            });
        }

        const settingsBtn = document.getElementById('settingsBtn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => {
                this.openModal('settingsModal');
                setTimeout(() => {
                    if (window.SettingsManager && typeof window.SettingsManager.render === 'function') {
                        window.SettingsManager.render();
                    }
                }, 50);
            });
        }
    }

    setupModalClose() {
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeModals();
            });
        });

        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModals();
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModals();
            }
        });
    }

    handleMultiTouch(e) {
        for (let i = 1; i < e.touches.length; i++) {
            const touch = e.touches[i];
            setTimeout(() => {
                this.handleCoinClick(touch.clientX, touch.clientY, true);
            }, 50 * i);
        }
    }

    handleCoinClick(clientX, clientY, isTouch) {
        if (this.energy <= 0) return;
        
        this.energy -= 1;
        this.totalClicks++;
        this.energySpentToday = (this.energySpentToday || 0) + 1;
        
        const coinsEarned = this.clickValue;
        this.coins += coinsEarned;
        
        this.createClickEffect(clientX, clientY, `+${coinsEarned}`);
        this.playClickSound();
        this.animateCoin();
        
        this.updateUI();
        this.checkAchievements();
        this.saveGame();
        
        if (window.GridchinPass && typeof window.GridchinPass.onCoinClick === 'function') {
            window.GridchinPass.onCoinClick(1);
        }
        
        if (window.QuestManager && typeof window.QuestManager.checkAllQuestsProgress === 'function') {
            window.QuestManager.checkAllQuestsProgress();
        }
    }

    createClickEffect(x, y, text) {
        const effect = document.createElement('div');
        effect.className = 'click-effect';
        effect.textContent = text;
        
        effect.style.position = 'fixed';
        effect.style.left = x + 'px';
        effect.style.top = y + 'px';
        effect.style.zIndex = '1000';
        
        effect.style.fontSize = '2rem';
        effect.style.fontWeight = 'bold';
        effect.style.color = '#fbbf24';
        effect.style.textShadow = '2px 2px 4px rgba(0, 0, 0, 0.5)';
        effect.style.pointerEvents = 'none';
        effect.style.userSelect = 'none';
        effect.style.whiteSpace = 'nowrap';
        effect.style.transform = 'translate(-50%, -50%)';
        
        document.body.appendChild(effect);
        
        effect.animate([
            { 
                opacity: 1,
                transform: 'translate(-50%, -50%) scale(1)',
                color: '#fbbf24'
            },
            { 
                opacity: 0.8,
                transform: 'translate(-50%, calc(-50% - 30px)) scale(1.1)',
                color: '#ffd700'
            },
            { 
                opacity: 0,
                transform: 'translate(-50%, calc(-50% - 60px)) scale(0.8)',
                color: '#ffaa00'
            }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        });
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.remove();
            }
        }, 800);
    }

    animateCoin() {
        const coin = document.getElementById('coin');
        if (coin) {
            coin.style.transform = 'scale(0.95)';
            setTimeout(() => {
                coin.style.transform = 'scale(1)';
            }, 100);
        }
    }

    playClickSound() {
        const sound = document.getElementById('clickSound');
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log("Audio play failed:", e));
        }
    }

    startMining() {
        setInterval(() => {
            if (this.miningValue > 0) {
                this.coins += this.miningValue;
                this.updateUI();
                this.checkAchievements();
                this.saveGame();
            }
        }, 1000);
    }

    startEnergyRegen() {
        setInterval(() => {
            if (this.energy < this.maxEnergy) {
                const oldEnergy = this.energy;
                this.energy = Math.min(this.maxEnergy, this.energy + this.energyRegen);
                const restoredAmount = this.energy - oldEnergy;
                
                if (restoredAmount > 0 && window.GridchinPass && typeof window.GridchinPass.onEnergyRefill === 'function') {
                    window.GridchinPass.onEnergyRefill(restoredAmount);
                }
                
                this.updateEnergyUI();
                this.saveGame();
            }
        }, 1000);
    }

    updateUI() {
        const coinsElement = document.getElementById('coins');
        const gemsElement = document.getElementById('gems');
        const passTokensElement = document.getElementById('passTokens');
        const clicksElement = document.getElementById('totalClicks');
        const clickValueElement = document.getElementById('clickValue');
        const miningValueElement = document.getElementById('miningValue');
        
        if (coinsElement) coinsElement.textContent = this.formatNumber(this.coins);
        if (gemsElement) gemsElement.textContent = this.formatNumber(this.gems);
        if (passTokensElement) passTokensElement.textContent = this.formatNumber(this.passTokens);
        if (clicksElement) clicksElement.textContent = this.formatNumber(this.totalClicks);
        if (clickValueElement) clickValueElement.textContent = this.clickValue;
        if (miningValueElement) miningValueElement.textContent = this.miningValue;
        
        this.updateEnergyUI();
        this.updateSkinProgress();
        
        const nextSkinElement = document.getElementById('nextSkin');
        if (nextSkinElement) {
            nextSkinElement.textContent = this.formatNumber(this.getNextSkinThreshold());
        }
        
        this.updateCoinSkin();
        
        if (window.SkinsManager && typeof window.SkinsManager.onGameUpdate === 'function') {
            window.SkinsManager.onGameUpdate();
        }
    }

    updateEnergyUI() {
        const fillPercent = (this.energy / this.maxEnergy) * 100;
        const fillElement = document.getElementById('energyFill');
        const textElement = document.getElementById('energyText');
        
        if (fillElement) fillElement.style.width = fillPercent + '%';
        if (textElement) textElement.textContent = `${Math.floor(this.energy)}/${this.maxEnergy}`;
    }

    updateSkinProgress() {
        const currentCoins = this.coins;
        const nextThreshold = this.getNextSkinThreshold();
        const prevThreshold = this.getPreviousSkinThreshold();
        
        let progress = 0;
        if (nextThreshold > 0) {
            const range = nextThreshold - prevThreshold;
            const currentProgress = currentCoins - prevThreshold;
            progress = (currentProgress / range) * 100;
        }
        
        const progressElement = document.getElementById('skinProgress');
        if (progressElement) {
            progressElement.style.width = Math.min(100, progress) + '%';
        }
    }

    getNextSkinThreshold() {
        for (let threshold of this.skinThresholds) {
            if (this.coins < threshold) {
                return threshold;
            }
        }
        return this.skinThresholds[this.skinThresholds.length - 1];
    }

    getPreviousSkinThreshold() {
        for (let i = this.skinThresholds.length - 1; i >= 0; i--) {
            if (this.coins >= this.skinThresholds[i]) {
                return this.skinThresholds[i];
            }
        }
        return 0;
    }

    updateCoinSkin() {
        const coin = document.getElementById('coin');
        if (!coin) return;
        
        const isProgressiveSkinActive = !window.SkinsManager || 
                                      (window.SkinsManager && window.SkinsManager.isProgressiveSkinActive && 
                                       window.SkinsManager.isProgressiveSkinActive());
        
        if (!isProgressiveSkinActive) {
            return;
        }
        
        let skinIndex = 0;
        for (let i = 0; i < this.skinThresholds.length; i++) {
            if (this.coins >= this.skinThresholds[i]) {
                skinIndex = i + 1;
            } else {
                break;
            }
        }
        
        const skinName = this.skinThresholds[skinIndex - 1] || 'default';
        coin.src = `images/coin-${skinName}.png`;
    }

    formatNumber(num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(2) + 'B';
        }
        if (num >= 1000000) {
            return (num / 1000000).toFixed(2) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) {
            console.error('Modal not found:', modalId);
            return;
        }
        
        document.querySelectorAll('.modal').forEach(m => {
            m.style.display = 'none';
        });
        
        modal.style.display = 'block';
        
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }

    closeModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
            modal.classList.remove('active');
        });
    }

    checkDailyReward() {
        // Реализация в daily.js
    }

    checkAchievements() {
        if (window.Achievements && typeof window.Achievements.checkAll === 'function') {
            window.Achievements.checkAll();
        }
    }

    saveGame() {
        const gameData = {
            coins: this.coins,
            gems: this.gems,
            passTokens: this.passTokens,
            totalClicks: this.totalClicks,
            clickValue: this.clickValue,
            miningValue: this.miningValue,
            energy: this.energy,
            maxEnergy: this.maxEnergy,
            energyRegen: this.energyRegen,
            energySpentToday: this.energySpentToday,
            upgrades: this.upgrades,
            achievements: Array.from(this.achievements),
            usedPromocodes: Array.from(this.usedPromocodes),
            dailyQuests: this.dailyQuests,
            lastDailyQuestsDate: this.lastDailyQuestsDate,
            lastPlayed: Date.now(),
            skinThresholds: this.skinThresholds,
            
            passStats: this.passStats,
            passQuestsCompleted: window.GridchinPass ? window.GridchinPass.completedQuests : this.passQuestsCompleted,
            passRewardsClaimed: window.GridchinPass ? window.GridchinPass.claimedRewards : this.passRewardsClaimed,
            isPremiumPass: window.GridchinPass ? window.GridchinPass.isPremium : this.isPremiumPass
        };
        localStorage.setItem('gridchinClicker', JSON.stringify(gameData));
    }

    loadGame() {
        const saved = localStorage.getItem('gridchinClicker');
        if (saved) {
            const gameData = JSON.parse(saved);
            
            this.coins = gameData.coins || 0;
            this.gems = gameData.gems || 0;
            this.passTokens = gameData.passTokens || 0;
            this.totalClicks = gameData.totalClicks || 0;
            this.clickValue = gameData.clickValue || 1;
            this.miningValue = gameData.miningValue || 0;
            this.energy = gameData.energy || 1000;
            this.maxEnergy = gameData.maxEnergy || 1000;
            this.energyRegen = gameData.energyRegen || 1;
            this.energySpentToday = gameData.energySpentToday || 0;
            this.upgrades = gameData.upgrades || this.upgrades;
            this.achievements = new Set(gameData.achievements || []);
            this.usedPromocodes = new Set(gameData.usedPromocodes || []);
            this.dailyQuests = gameData.dailyQuests || [];
            this.lastDailyQuestsDate = gameData.lastDailyQuestsDate || null;
            
            this.skinThresholds = gameData.skinThresholds || [
                1000, 2500, 5000, 7500, 10000, 15000, 25000, 50000, 
                75000, 100000, 150000, 250000, 
                375000, 500000, 600000, 
                800000, 1000000, 
                1500000, 2000000, 
                3000000, 5000000, 7500000, 10000000, 
                17500000, 25000000, 50000000, 70000000, 100000000,
                120000000, 150000000, 170000000, 200000000, 500000000, 750000000, 1000000000
            ];
            
            this.passStats = gameData.passStats || this.passStats;
            this.passQuestsCompleted = gameData.passQuestsCompleted || this.passQuestsCompleted;
            this.passRewardsClaimed = gameData.passRewardsClaimed || this.passRewardsClaimed;
            this.isPremiumPass = gameData.isPremiumPass || false;
        }
    }

    generateDailyQuestsIfNeeded() {
        const today = new Date().toDateString();
        if (!this.lastDailyQuestsDate || this.lastDailyQuestsDate !== today) {
            this.generateNewQuests();
        }
    }

    generateNewQuests() {
        this.dailyQuests = [];
        this.energySpentToday = 0;
        
        const questTypes = ['clicks', 'coins', 'energy'];
        
        questTypes.forEach(type => {
            const quest = this.generateQuest(type);
            quest.id = Date.now() + Math.random();
            quest.type = type;
            this.dailyQuests.push(quest);
        });
        
        this.lastDailyQuestsDate = new Date().toDateString();
        this.saveGame();
    }

    generateQuest(type) {
        switch(type) {
            case 'clicks':
                const minClicks = 1000;
                const maxClicks = 2500;
                const step = 100;
                const clicks = Math.floor(Math.random() * ((maxClicks - minClicks) / step + 1)) * step + minClicks;
                const gems = Math.floor(Math.random() * 3) + 1;
                return {
                    target: clicks,
                    progress: 0,
                    reward: gems,
                    description: `Кликни по монете ${clicks} раз`,
                    type: 'clicks',
                    completed: false,
                    claimed: false
                };
                
            case 'coins':
                const target = Math.floor(Math.random() * (50000 - 10000 + 1000) / 1000) * 1000 + 10000;
                const coinsGems = Math.floor(Math.random() * 2) + 2;
                return {
                    target: target,
                    progress: 0,
                    reward: coinsGems,
                    description: `Заработай ${this.formatNumber(target)} коинов`,
                    type: 'coins',
                    completed: false,
                    claimed: false
                };
                
            case 'energy':
                const energyTarget = Math.floor(Math.random() * (200 - 50 + 10) / 10) * 10 + 50;
                const energyGems = Math.floor(Math.random() * 2) + 1;
                return {
                    target: energyTarget,
                    progress: 0,
                    reward: energyGems,
                    description: `Потрать ${energyTarget} энергии`,
                    type: 'energy',
                    completed: false,
                    claimed: false
                };
                
            default:
                return {
                    target: 1000,
                    progress: 0,
                    reward: 1,
                    description: 'Задание по умолчанию',
                    type: 'clicks',
                    completed: false,
                    claimed: false
                };
        }
    }
    
    updatePassStats(stats) {
        this.passStats = { ...this.passStats, ...stats };
        this.saveGame();
    }
    
    addPassQuestCompleted(questId) {
        if (!this.passQuestsCompleted.includes(questId)) {
            this.passQuestsCompleted.push(questId);
            this.saveGame();
        }
    }
    
    addPassRewardClaimed(rewardId) {
        if (!this.passRewardsClaimed.includes(rewardId)) {
            this.passRewardsClaimed.push(rewardId);
            this.saveGame();
        }
    }
    
    setPremiumPass(isPremium) {
        this.isPremiumPass = isPremium;
        this.saveGame();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.game = new Game();
    window.game.init();
});