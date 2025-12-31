class Shop {
    static promocodes = {
        'STARTSPACK1000': { coins: 1000, type: 'coins' },
        'STARTSPACK2500': { coins: 2500, type: 'coins' },
        'ONETAPTAPTWO': { value: 1, type: 'clickUpgrade' },
        'TWOTAPTWOONE': { value: 2, type: 'clickUpgrade' },
        'JUSTCOINFREEPACKED': { coins: 100000, type: 'coins' },
        'SUPERCOINFREEPACKED': { coins: 1000000, type: 'coins' },
        'LUCKYPOWERPROMOCODE': { coins: 2500000, type: 'coins' },
        'TOON': { value: 1, type: 'miningUpgrade' },
        'GGCOIN': { value: 3, type: 'miningUpgrade' },
        'MEGAPROMOCODEPACKED': { coins: 100000000, type: 'coins' },
        'ULTRAPROMOCODEPACKED': { coins: 200000000, type: 'coins' },
        'GEMFEMUIBOY': { gems: 100, type: 'gems' },
        'PAYTOPLAYONE': { gems: 10, type: 'gems' },
        'АЛМАЗ1': { gems: 1, type: 'gems' },
        'ELECTRICMAN': { energy: 1000, type: 'energyCapacity' },
        'DOITALWAYS': { coins: 10000000, type: 'coins' },
        'GIFTOFSANTA2026': { coins: 150000, gems: 2, clickValue: 1, type: 'combo' },
        // НОВЫЕ ПРОМОКОДЫ
        'ULTRAMONSTERKILLPROMO': { coins: 1000000000, type: 'coins' },
        'GEMONLITRUMAN': { gems: 350, type: 'gems' },
        'PASSTOKENNOOB': { passTokens: 40, type: 'passTokens' },
        'PASSTOKENPRO': { passTokens: 150, type: 'passTokens' },
        'FORUEPROMOSIKRET': { gems: 500000, type: 'gems' }
    };

    static init() {
        this.renderShop();
        this.setupPromocode();
    }

    static renderShop() {
        const content = document.getElementById('shopContent');
        if (!content) return;

        content.innerHTML = `
            <div class="shop-tabs">
                <button class="tab-btn active" data-tab="upgrades">Улучшения</button>
                <button class="tab-btn" data-tab="energy">Энергия</button>
                <button class="tab-btn" data-tab="exchange">Обменник</button>
                <button class="tab-btn" data-tab="promocodes">Промокоды</button>
            </div>
            
            <div class="tab-content active" id="upgradesTab">
                <div class="shop-section">
                    <h3>⚡ Улучшение клика</h3>
                    <div class="shop-item">
                        <div class="shop-item-header">
                            <div class="shop-item-title">+1 к клику</div>
                            <div class="shop-item-price" id="clickPrice">${window.game.formatNumber(this.calculatePrice('click'))}</div>
                        </div>
                        <div class="shop-item-description">
                            Увеличивает количество коинов за клик на 1
                            <br>Куплено: <span id="clickCount">${window.game.upgrades.click.count}</span>
                        </div>
                        <button class="buy-btn" onclick="Shop.buyUpgrade('click')" id="buyClickBtn">
                            Купить
                        </button>
                    </div>
                </div>
                
                <div class="shop-section">
                    <h3>⛏️ Авто майнинг</h3>
                    <div class="shop-item">
                        <div class="shop-item-header">
                            <div class="shop-item-title">+1 к майнингу</div>
                            <div class="shop-item-price" id="miningPrice">${window.game.formatNumber(this.calculatePrice('mining'))}</div>
                        </div>
                        <div class="shop-item-description">
                            Автоматически добывает коины каждую секунду
                            <br>Куплено: <span id="miningCount">${window.game.upgrades.mining.count}</span>
                        </div>
                        <button class="buy-btn" onclick="Shop.buyUpgrade('mining')" id="buyMiningBtn">
                            Купить
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="tab-content" id="energyTab">
                <div class="shop-section">
                    <h3>⚡ Энергия</h3>
                    <div class="shop-item">
                        <div class="shop-item-header">
                            <div class="shop-item-title">Восстановить энергию</div>
                            <div class="shop-item-price">500</div>
                        </div>
                        <div class="shop-item-description">
                            Полностью восстанавливает запас энергии
                            <br>Текущая энергия: ${Math.floor(window.game.energy)}/${window.game.maxEnergy}
                        </div>
                        <button class="buy-btn" onclick="EnergyManager.refillEnergy()" id="refillEnergyBtn">
                            Восстановить за 500
                        </button>
                    </div>
                    
                    <div class="shop-item">
                        <div class="shop-item-header">
                            <div class="shop-item-title">+500 к энергии</div>
                            <div class="shop-item-price" id="energyCapacityPrice">${window.game.formatNumber(this.calculatePrice('energyCapacity'))}</div>
                        </div>
                        <div class="shop-item-description">
                            Увеличивает максимальный запас энергии на 500
                            <br>Текущий максимум: ${window.game.maxEnergy}
                        </div>
                        <button class="buy-btn" onclick="EnergyManager.upgradeCapacity()" id="upgradeCapacityBtn">
                            Улучшить
                        </button>
                    </div>
                    
                    <div class="shop-item">
                        <div class="shop-item-header">
                            <div class="shop-item-title">+1 к восстановлению</div>
                            <div class="shop-item-price" id="energyRegenPrice">${window.game.formatNumber(this.calculatePrice('energyRegen'))}</div>
                        </div>
                        <div class="shop-item-description">
                            Увеличивает скорость восстановления энергии
                            <br>Текущая скорость: ${window.game.energyRegen}/сек
                        </div>
                        <button class="buy-btn" onclick="EnergyManager.upgradeRegen()" id="upgradeRegenBtn">
                            Улучшить
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="tab-content" id="exchangeTab">
                <div class="shop-section">
                    <h3>💱 Обменник валюты</h3>
                    <div class="exchange-info">
                        <p>💎 <strong>1 гем = 150,000 коинов</strong></p>
                        <p>⚠️ Обмен работает только в одном направлении</p>
                        <p>📉 Обратный обмен невозможен</p>
                    </div>
                    
                    <div class="exchange-item">
                        <div class="exchange-header">
                            <div class="exchange-title">Обмен гемов на коины</div>
                            <div class="exchange-rate">Курс: 1 💎 = 150,000</div>
                        </div>
                        
                        <div class="exchange-controls">
                            <div class="exchange-input-group">
                                <div class="currency-display">
                                    <span class="currency-icon">💎</span>
                                    <span class="currency-amount" id="gemsToExchange">0</span>
                                    <span class="currency-label">Гемов</span>
                                </div>
                                
                                <div class="exchange-slider-container">
                                    <input 
                                        type="range" 
                                        min="1" 
                                        max="${Math.max(1, window.game.gems)}" 
                                        value="1" 
                                        class="exchange-slider" 
                                        id="exchangeSlider"
                                        oninput="Shop.updateExchangeAmount(this.value)"
                                    >
                                    <div class="slider-labels">
                                        <span>1 💎</span>
                                        <span id="sliderMaxValue">${window.game.gems} 💎</span>
                                    </div>
                                </div>
                                
                                <div class="exchange-amount-buttons">
                                    <button class="amount-btn" onclick="Shop.setExchangeAmount(1)">1</button>
                                    <button class="amount-btn" onclick="Shop.setExchangeAmount(5)">5</button>
                                    <button class="amount-btn" onclick="Shop.setExchangeAmount(10)">10</button>
                                    <button class="amount-btn" onclick="Shop.setExchangeAmount('half')">50%</button>
                                    <button class="amount-btn" onclick="Shop.setExchangeAmount('max')">МАКС</button>
                                </div>
                            </div>
                            
                            <div class="exchange-arrow">↓</div>
                            
                            <div class="exchange-result">
                                <div class="currency-display result">
                                    <span class="currency-icon">💰</span>
                                    <span class="currency-amount" id="coinsResult">0</span>
                                    <span class="currency-label">Коинов</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="exchange-warning">
                            ⚠️ Вы получите <span id="finalCoins">0</span> коинов за <span id="finalGems">0</span> гемов
                        </div>
                        
                        <button class="exchange-gems-btn" onclick="Shop.exchangeGems()" id="exchangeGemsBtn">
                            Обменять гемы
                        </button>
                        
                        <div class="exchange-balance">
                            <div class="balance-item">
                                <span class="balance-label">Ваши гемы:</span>
                                <span class="balance-value">${window.game.gems} 💎</span>
                            </div>
                            <div class="balance-item">
                                <span class="balance-label">Ваши коины:</span>
                                <span class="balance-value">${window.game.formatNumber(window.game.coins)}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="exchange-history">
                        <h4>История обменов</h4>
                        <div class="history-list" id="exchangeHistory">
                            <!-- История будет загружаться здесь -->
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="tab-content" id="promocodesTab">
                <div class="shop-section">
                    <h3>🎁 Промокоды</h3>
                    <div class="promocode-input-container">
                        <input type="text" class="promocode-input" id="promocodeInput" placeholder="Введите промокод">
                        <button class="promocode-btn" onclick="Shop.applyPromocode()">Активировать</button>
                    </div>
                    
                    <div class="promocode-info">
                        <p>💡 Промокоды можно активировать только один раз</p>
                        <p>💡 Использованные промокоды больше не доступны</p>
                        <p>💡 Доступно промокодов: ${Object.keys(this.promocodes).length}</p>
                        <p>🎯 <strong>Новые мощные промокоды добавлены!</strong></p>
                    </div>
                    
                    <div class="promocode-hint">
                        <div class="hint-icon">💡</div>
                        <div class="hint-text">
                            <strong>Совет:</strong> Ищите промокоды в наших социальных сетях,
                            на мероприятиях и в обновлениях игры!
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.setupTabs();
        this.updateButtons();
        this.renderExchangeHistory();
        this.updateExchangeDisplay(1);
        this.addShopStyles();
    }

    static setupTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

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

    static setupPromocode() {
        const input = document.getElementById('promocodeInput');
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.applyPromocode();
                }
            });
        }
    }

    static calculatePrice(type) {
        const upgrade = window.game.upgrades[type];
        if (!upgrade) return 0;
        
        switch(type) {
            case 'click':
            case 'mining':
            case 'energyRegen':
                return Math.floor(upgrade.basePrice * Math.pow(1.5, upgrade.count));
            case 'energyCapacity':
                return Math.floor(upgrade.basePrice * Math.pow(1.1, upgrade.count));
            default:
                return upgrade.basePrice;
        }
    }

    static buyUpgrade(type) {
        const price = this.calculatePrice(type);
        
        if (window.game.coins >= price) {
            window.game.coins -= price;
            
            switch(type) {
                case 'click':
                    window.game.upgrades.click.count++;
                    window.game.clickValue += 1;
                    
                    if (window.GridchinPass && typeof window.GridchinPass.onClickUpgrade === 'function') {
                        window.GridchinPass.onClickUpgrade();
                    }
                    break;
                case 'mining':
                    window.game.upgrades.mining.count++;
                    window.game.miningValue += 1;
                    
                    if (window.GridchinPass && typeof window.GridchinPass.onMiningUpgrade === 'function') {
                        window.GridchinPass.onMiningUpgrade();
                    }
                    break;
                case 'energyCapacity':
                    window.game.upgrades.energyCapacity.count++;
                    window.game.maxEnergy += 500;
                    
                    if (window.GridchinPass && typeof window.GridchinPass.onEnergyCapacityUpgrade === 'function') {
                        window.GridchinPass.onEnergyCapacityUpgrade(500);
                    }
                    break;
                case 'energyRegen':
                    window.game.upgrades.energyRegen.count++;
                    window.game.energyRegen += 1;
                    break;
            }
            
            window.game.updateUI();
            this.updateButtons();
            this.renderShop();
            window.game.saveGame();
            
            Achievements.checkAll();
            this.showPurchaseNotification(type);
        } else {
            this.showErrorNotification('Недостаточно коинов!');
        }
    }

    static updateButtons() {
        const types = ['click', 'mining', 'energyCapacity', 'energyRegen'];
        types.forEach(type => {
            const price = this.calculatePrice(type);
            const btn = document.getElementById(`buy${type.charAt(0).toUpperCase() + type.slice(1)}Btn`) ||
                       document.getElementById(`upgrade${type.charAt(0).toUpperCase() + type.slice(1)}Btn`);
            
            if (btn) {
                btn.disabled = window.game.coins < price;
                
                const priceElement = document.getElementById(`${type}Price`);
                if (priceElement) {
                    priceElement.textContent = window.game.formatNumber(price);
                }
            }
        });
        
        const refillBtn = document.getElementById('refillEnergyBtn');
        if (refillBtn) {
            refillBtn.disabled = window.game.coins < 500;
        }
    }

    static applyPromocode() {
        const input = document.getElementById('promocodeInput');
        const code = input.value.trim().toUpperCase();
        
        if (!code) {
            this.showErrorNotification('Введите промокод!');
            return;
        }
        
        if (window.game.usedPromocodes.has(code)) {
            this.showErrorNotification('Промокод уже использован!');
            return;
        }
        
        const promo = this.promocodes[code];
        if (!promo) {
            this.showErrorNotification('Неверный промокод!');
            return;
        }
        
        window.game.usedPromocodes.add(code);
        
        let message = '';
        
        switch(promo.type) {
            case 'coins':
                window.game.coins += promo.coins;
                message = `Получено ${window.game.formatNumber(promo.coins)} коинов!`;
                break;
            case 'clickUpgrade':
                window.game.clickValue += promo.value;
                window.game.upgrades.click.count++;
                message = `+${promo.value} к силе клика!`;
                
                if (window.GridchinPass && typeof window.GridchinPass.onClickUpgrade === 'function') {
                    window.GridchinPass.onClickUpgrade();
                }
                break;
            case 'miningUpgrade':
                window.game.miningValue += promo.value;
                window.game.upgrades.mining.count++;
                message = `+${promo.value} к майнингу!`;
                
                if (window.GridchinPass && typeof window.GridchinPass.onMiningUpgrade === 'function') {
                    window.GridchinPass.onMiningUpgrade();
                }
                break;
            case 'gems':
                window.game.gems += promo.gems;
                message = `Получено ${promo.gems} гемов!`;
                break;
            case 'passTokens':
                window.game.passTokens += promo.passTokens;
                message = `Получено ${promo.passTokens} Pass токенов!`;
                break;
            case 'energyCapacity':
                window.game.maxEnergy += promo.energy;
                message = `+${promo.energy} к максимальному запасу энергии!`;
                
                if (window.GridchinPass && typeof window.GridchinPass.onEnergyCapacityUpgrade === 'function') {
                    window.GridchinPass.onEnergyCapacityUpgrade(promo.energy);
                }
                break;
            case 'combo':
                if (promo.coins) {
                    window.game.coins += promo.coins;
                }
                if (promo.gems) {
                    window.game.gems += promo.gems;
                }
                if (promo.clickValue) {
                    window.game.clickValue += promo.clickValue;
                    window.game.upgrades.click.count++;
                    
                    if (window.GridchinPass && typeof window.GridchinPass.onClickUpgrade === 'function') {
                        window.GridchinPass.onClickUpgrade();
                    }
                }
                
                let comboMessage = '';
                if (promo.coins) comboMessage += `${window.game.formatNumber(promo.coins)} коинов, `;
                if (promo.gems) comboMessage += `${promo.gems} гемов, `;
                if (promo.clickValue) comboMessage += `+${promo.clickValue} к силе клика`;
                
                message = `Получено: ${comboMessage.replace(/,\s*$/, '')}!`;
                break;
        }
        
        input.value = '';
        window.game.updateUI();
        this.renderShop();
        window.game.saveGame();
        
        Achievements.checkAll();
        this.showPromocodeNotification(message);
    }

    static updateExchangeAmount(gemsAmount) {
        this.currentExchangeAmount = parseInt(gemsAmount) || 1;
        
        document.getElementById('gemsToExchange').textContent = this.currentExchangeAmount;
        
        const coinsResult = this.currentExchangeAmount * 150000;
        document.getElementById('coinsResult').textContent = window.game.formatNumber(coinsResult);
        document.getElementById('finalCoins').textContent = window.game.formatNumber(coinsResult);
        document.getElementById('finalGems').textContent = this.currentExchangeAmount;
        
        const exchangeBtn = document.getElementById('exchangeGemsBtn');
        exchangeBtn.disabled = this.currentExchangeAmount < 1 || this.currentExchangeAmount > window.game.gems;
        exchangeBtn.textContent = this.currentExchangeAmount > window.game.gems ? 
            'Недостаточно гемов' : 'Обменять гемы';
    }

    static setExchangeAmount(amount) {
        if (!window.game) return;
        
        let gemsAmount = 1;
        
        if (amount === 'half') {
            gemsAmount = Math.floor(window.game.gems / 2);
        } else if (amount === 'max') {
            gemsAmount = window.game.gems;
        } else {
            gemsAmount = parseInt(amount) || 1;
        }
        
        gemsAmount = Math.min(gemsAmount, window.game.gems);
        gemsAmount = Math.max(1, gemsAmount);
        
        const slider = document.getElementById('exchangeSlider');
        if (slider) {
            slider.value = gemsAmount;
            slider.max = Math.max(gemsAmount, window.game.gems);
        }
        
        this.updateExchangeAmount(gemsAmount);
    }

    static exchangeGems() {
        if (!window.game) {
            this.showErrorNotification('Игра не загружена!');
            return;
        }
        
        const gemsAmount = this.currentExchangeAmount || 1;
        
        if (window.game.gems < gemsAmount) {
            this.showErrorNotification('Недостаточно гемов!');
            return;
        }
        
        if (gemsAmount < 1) {
            this.showErrorNotification('Минимум 1 гем для обмена!');
            return;
        }
        
        const coinsToGet = gemsAmount * 150000;
        if (!confirm(`Вы уверены, что хотите обменять ${gemsAmount} гемов на ${window.game.formatNumber(coinsToGet)} коинов?\n\nЭто действие нельзя отменить!`)) {
            return;
        }
        
        window.game.gems -= gemsAmount;
        window.game.coins += coinsToGet;
        
        this.saveExchangeHistory(gemsAmount, coinsToGet);
        
        window.game.updateUI();
        window.game.saveGame();
        
        this.updateExchangeDisplay(1);
        this.renderExchangeHistory();
        
        this.showExchangeNotification(gemsAmount, coinsToGet);
    }

    static updateExchangeDisplay(defaultAmount = 1) {
        if (!window.game) return;
        
        const slider = document.getElementById('exchangeSlider');
        if (slider) {
            const maxGems = Math.max(1, window.game.gems);
            slider.max = maxGems;
            slider.value = Math.min(defaultAmount, maxGems);
            
            document.getElementById('sliderMaxValue').textContent = `${maxGems} 💎`;
        }
        
        this.updateExchangeAmount(slider ? slider.value : defaultAmount);
        
        const balanceValue = document.querySelector('.exchange-balance .balance-value');
        if (balanceValue) {
            document.querySelectorAll('.exchange-balance .balance-value')[0].textContent = `${window.game.gems} 💎`;
            document.querySelectorAll('.exchange-balance .balance-value')[1].textContent = window.game.formatNumber(window.game.coins);
        }
    }

    static saveExchangeHistory(gems, coins) {
        let history = JSON.parse(localStorage.getItem('gridchinExchangeHistory') || '[]');
        
        history.unshift({
            gems: gems,
            coins: coins,
            date: new Date().toISOString(),
            timestamp: Date.now()
        });
        
        if (history.length > 50) {
            history = history.slice(0, 50);
        }
        
        localStorage.setItem('gridchinExchangeHistory', JSON.stringify(history));
    }

    static renderExchangeHistory() {
        const historyContainer = document.getElementById('exchangeHistory');
        if (!historyContainer) return;
        
        const history = JSON.parse(localStorage.getItem('gridchinExchangeHistory') || '[]');
        
        if (history.length === 0) {
            historyContainer.innerHTML = `
                <div class="history-empty">
                    <p>📭 История обменов пуста</p>
                    <p>Совершите первую операцию!</p>
                </div>
            `;
            return;
        }
        
        historyContainer.innerHTML = history.map((item, index) => `
            <div class="history-item ${index === 0 ? 'latest' : ''}">
                <div class="history-icon">💱</div>
                <div class="history-details">
                    <div class="history-amount">
                        <span class="gems-spent">-${item.gems} 💎</span>
                        <span class="arrow">→</span>
                        <span class="coins-received">+${window.game.formatNumber(item.coins)}</span>
                    </div>
                    <div class="history-date">${new Date(item.date).toLocaleString('ru-RU')}</div>
                </div>
            </div>
        `).join('');
    }

    static showExchangeNotification(gems, coins) {
        this.showNotification('💱', `Обменено ${gems} гемов на ${window.game.formatNumber(coins)} коинов!`);
    }

    static showPurchaseNotification(type) {
        let message = '';
        let icon = '✅';
        
        switch(type) {
            case 'click':
                message = 'Улучшение клика куплено!';
                icon = '⚡';
                break;
            case 'mining':
                message = 'Авто майнинг улучшен!';
                icon = '⛏️';
                break;
            case 'energyCapacity':
                message = 'Емкость энергии увеличена!';
                icon = '⚡';
                break;
            case 'energyRegen':
                message = 'Скорость восстановления увеличена!';
                icon = '⚡';
                break;
        }
        
        this.showNotification(icon, message);
    }

    static showPromocodeNotification(message) {
        this.showNotification('🎁', message);
    }

    static showErrorNotification(message) {
        this.showNotification('❌', message, 'error');
    }

    static showNotification(icon, message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `shop-notification ${type}`;
        notification.innerHTML = `
            <div class="shop-notification-icon">${icon}</div>
            <div class="shop-notification-text">${message}</div>
        `;
        
        document.body.appendChild(notification);
        
        notification.style.position = 'fixed';
        notification.style.bottom = '100px';
        notification.style.right = '20px';
        notification.style.transform = 'translateX(400px)';
        notification.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        
        setTimeout(() => {
            notification.classList.add('show');
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, type === 'error' ? 2000 : 3000);
    }

    static addShopStyles() {
        if (document.getElementById('shopStyles')) return;

        const style = document.createElement('style');
        style.id = 'shopStyles';
        style.textContent = `
            .shop-tabs {
                display: flex;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 5px;
                margin-bottom: 20px;
            }
            
            .tab-btn {
                flex: 1;
                background: transparent;
                border: none;
                color: #94a3b8;
                padding: 10px;
                border-radius: 12px;
                cursor: pointer;
                font-weight: 600;
                transition: all 0.3s ease;
            }
            
            .tab-btn.active {
                background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
                color: white;
            }
            
            .tab-content {
                display: none;
            }
            
            .tab-content.active {
                display: block;
            }
            
            .shop-section {
                margin-bottom: 25px;
            }
            
            .shop-section h3 {
                color: #fbbf24;
                margin-bottom: 15px;
                font-size: 1.2rem;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .shop-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                margin-bottom: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                transition: all 0.3s ease;
            }
            
            .shop-item:hover {
                background: rgba(255, 255, 255, 0.08);
            }
            
            .shop-item-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 10px;
            }
            
            .shop-item-title {
                font-weight: bold;
                font-size: 1.1rem;
                color: white;
            }
            
            .shop-item-price {
                background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
                padding: 5px 12px;
                border-radius: 20px;
                font-weight: bold;
                font-size: 0.9rem;
                color: white;
            }
            
            .shop-item-description {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin-bottom: 15px;
                line-height: 1.5;
            }
            
            .buy-btn {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                border: none;
                color: white;
                padding: 12px;
                border-radius: 12px;
                cursor: pointer;
                font-weight: bold;
                width: 100%;
                transition: all 0.3s ease;
            }
            
            .buy-btn:disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.7;
            }
            
            .buy-btn:active:not(:disabled) {
                transform: scale(0.98);
            }
            
            .exchange-info {
                background: rgba(59, 130, 246, 0.1);
                border-radius: 15px;
                padding: 15px;
                margin-bottom: 20px;
                border: 1px solid rgba(59, 130, 246, 0.3);
            }
            
            .exchange-info p {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin-bottom: 8px;
                line-height: 1.4;
            }
            
            .exchange-info p:last-child {
                margin-bottom: 0;
            }
            
            .exchange-info strong {
                color: #3b82f6;
            }
            
            .exchange-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 20px;
                margin-bottom: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .exchange-header {
                margin-bottom: 20px;
            }
            
            .exchange-title {
                font-size: 1.3rem;
                font-weight: bold;
                color: white;
                margin-bottom: 5px;
            }
            
            .exchange-rate {
                color: #fbbf24;
                font-weight: bold;
                font-size: 1rem;
            }
            
            .exchange-controls {
                margin-bottom: 20px;
            }
            
            .exchange-input-group {
                background: rgba(255, 255, 255, 0.03);
                border-radius: 15px;
                padding: 20px;
                margin-bottom: 15px;
            }
            
            .currency-display {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                margin-bottom: 20px;
            }
            
            .currency-display.result {
                margin-bottom: 0;
            }
            
            .currency-icon {
                font-size: 2.5rem;
            }
            
            .currency-amount {
                font-size: 2rem;
                font-weight: bold;
                color: white;
            }
            
            .currency-label {
                color: #94a3b8;
                font-size: 0.9rem;
            }
            
            .exchange-slider-container {
                margin-bottom: 15px;
            }
            
            .exchange-slider {
                width: 100%;
                height: 20px;
                -webkit-appearance: none;
                appearance: none;
                background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%);
                border-radius: 10px;
                outline: none;
                margin-bottom: 5px;
            }
            
            .exchange-slider::-webkit-slider-thumb {
                -webkit-appearance: none;
                appearance: none;
                width: 30px;
                height: 30px;
                background: #fbbf24;
                border-radius: 50%;
                cursor: pointer;
                border: 3px solid white;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
            }
            
            .slider-labels {
                display: flex;
                justify-content: space-between;
                color: #94a3b8;
                font-size: 0.8rem;
            }
            
            .exchange-amount-buttons {
                display: flex;
                gap: 10px;
                justify-content: center;
                flex-wrap: wrap;
            }
            
            .amount-btn {
                background: rgba(59, 130, 246, 0.2);
                border: 2px solid rgba(59, 130, 246, 0.5);
                color: #3b82f6;
                padding: 8px 15px;
                border-radius: 20px;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
                min-width: 60px;
            }
            
            .amount-btn:hover {
                background: rgba(59, 130, 246, 0.3);
                transform: scale(1.05);
            }
            
            .amount-btn:active {
                transform: scale(0.95);
            }
            
            .exchange-arrow {
                text-align: center;
                font-size: 2rem;
                color: #fbbf24;
                margin: 10px 0;
            }
            
            .exchange-result {
                background: rgba(16, 185, 129, 0.1);
                border-radius: 15px;
                padding: 20px;
                border: 2px solid rgba(16, 185, 129, 0.3);
            }
            
            .exchange-warning {
                background: rgba(245, 158, 11, 0.1);
                border: 2px solid rgba(245, 158, 11, 0.3);
                border-radius: 15px;
                padding: 15px;
                text-align: center;
                margin-bottom: 20px;
                font-weight: bold;
                color: #f59e0b;
            }
            
            .exchange-warning span {
                color: white;
            }
            
            .exchange-gems-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                border: none;
                color: white;
                padding: 15px;
                border-radius: 15px;
                cursor: pointer;
                font-weight: bold;
                width: 100%;
                font-size: 1.1rem;
                transition: all 0.3s ease;
                margin-bottom: 20px;
            }
            
            .exchange-gems-btn:disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.7;
            }
            
            .exchange-gems-btn:active:not(:disabled) {
                transform: scale(0.98);
            }
            
            .exchange-balance {
                display: flex;
                justify-content: space-around;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .balance-item {
                text-align: center;
            }
            
            .balance-label {
                display: block;
                color: #94a3b8;
                font-size: 0.9rem;
                margin-bottom: 5px;
            }
            
            .balance-value {
                display: block;
                color: white;
                font-weight: bold;
                font-size: 1.1rem;
            }
            
            .exchange-history {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .exchange-history h4 {
                color: #fbbf24;
                margin-bottom: 15px;
                font-size: 1.1rem;
                text-align: center;
            }
            
            .history-list {
                max-height: 200px;
                overflow-y: auto;
            }
            
            .history-item {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 12px;
                background: rgba(255, 255, 255, 0.03);
                border-radius: 10px;
                margin-bottom: 8px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .history-item.latest {
                background: rgba(59, 130, 246, 0.1);
                border-color: rgba(59, 130, 246, 0.3);
                animation: pulse 2s infinite;
            }
            
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.02); }
                100% { transform: scale(1); }
            }
            
            .history-icon {
                font-size: 1.5rem;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 50%;
                flex-shrink: 0;
            }
            
            .history-details {
                flex: 1;
            }
            
            .history-amount {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 5px;
            }
            
            .gems-spent {
                color: #ef4444;
                font-weight: bold;
            }
            
            .arrow {
                color: #94a3b8;
            }
            
            .coins-received {
                color: #10b981;
                font-weight: bold;
            }
            
            .history-date {
                color: #94a3b8;
                font-size: 0.8rem;
            }
            
            .history-empty {
                text-align: center;
                padding: 30px;
                color: #94a3b8;
            }
            
            .promocode-input-container {
                margin-bottom: 20px;
            }
            
            .promocode-input {
                width: 100%;
                padding: 15px;
                border-radius: 15px;
                border: 2px solid #4f46e5;
                background: rgba(255, 255, 255, 0.1);
                color: white;
                font-size: 1rem;
                margin-bottom: 10px;
                text-transform: uppercase;
            }
            
            .promocode-input::placeholder {
                color: #94a3b8;
            }
            
            .promocode-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                border: none;
                color: white;
                padding: 15px;
                border-radius: 15px;
                cursor: pointer;
                font-weight: bold;
                width: 100%;
                transition: all 0.3s ease;
            }
            
            .promocode-btn:active {
                transform: scale(0.98);
            }
            
            .promocode-info {
                color: #94a3b8;
                font-size: 0.9rem;
                margin-top: 15px;
                padding: 15px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .promocode-info p {
                margin-bottom: 8px;
                line-height: 1.4;
            }
            
            .promocode-info p:last-child {
                margin-bottom: 0;
                color: #fbbf24;
                font-weight: bold;
            }
            
            .promocode-hint {
                background: rgba(59, 130, 246, 0.1);
                border: 2px solid rgba(59, 130, 246, 0.3);
                border-radius: 15px;
                padding: 15px;
                display: flex;
                align-items: center;
                gap: 15px;
                margin-top: 20px;
            }
            
            .hint-icon {
                font-size: 2rem;
                color: #3b82f6;
                flex-shrink: 0;
            }
            
            .hint-text {
                color: #cbd5e1;
                font-size: 0.9rem;
                line-height: 1.5;
            }
            
            .hint-text strong {
                color: #3b82f6;
            }
            
            .shop-notification {
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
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
            
            .shop-notification.success {
                border: 2px solid #10b981;
            }
            
            .shop-notification.error {
                border: 2px solid #ef4444;
            }
            
            .shop-notification.show {
                transform: translateX(0);
            }
            
            .shop-notification-icon {
                font-size: 1.5rem;
            }
            
            .shop-notification-text {
                flex: 1;
                font-weight: bold;
            }
            
            .shop-notification.success .shop-notification-text {
                color: #10b981;
            }
            
            .shop-notification.error .shop-notification-text {
                color: #ef4444;
            }
        `;
        
        document.head.appendChild(style);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    Shop.init();
});