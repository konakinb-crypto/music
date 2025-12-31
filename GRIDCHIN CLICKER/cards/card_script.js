class CardMarket {
    constructor() {
        this.cards = {
            'gridchin-common': {
                id: 'gridchin-common',
                name: 'Обычный GRIDCHIN',
                description: 'Базовая коллекционная карточка GRIDCHIN',
                totalSupply: 10000,
                availableSupply: 10000,
                minPrice: 1,
                maxPrice: 400,
                currentPrice: 200,
                priceHistory: [],
                owned: 0,
                purchasePrices: [],
                image: 'images/card-gridchin.png',
                rarity: 'common',
                color: '#10b981'
            }
        };
        
        this.balance = 0;
        this.currentTrade = null;
        this.init();
    }
    
    init() {
        this.loadData();
        this.setupEventListeners();
        this.updatePrices();
        this.renderMarket();
        this.renderInventory();
        this.updateStats();
        this.addAnimationStyles();
    }
    
    loadData() {
        const saved = localStorage.getItem('gridchinClicker');
        if (saved) {
            const gameData = JSON.parse(saved);
            this.balance = gameData.coins || 0;
            
            const cardsData = localStorage.getItem('gridchinCards');
            if (cardsData) {
                const data = JSON.parse(cardsData);
                if (data['gridchin-common']) {
                    this.cards['gridchin-common'].owned = data['gridchin-common'].owned || 0;
                    this.cards['gridchin-common'].purchasePrices = data['gridchin-common'].purchasePrices || [];
                    this.cards['gridchin-common'].currentPrice = data['gridchin-common'].currentPrice || 200;
                    this.cards['gridchin-common'].priceHistory = data['gridchin-common'].priceHistory || [];
                    this.cards['gridchin-common'].lastPriceUpdate = data['gridchin-common'].lastPriceUpdate;
                    
                    this.cards['gridchin-common'].availableSupply = 
                        this.cards['gridchin-common'].totalSupply - this.cards['gridchin-common'].owned;
                }
            }
        }
        
        this.checkPriceUpdate();
    }
    
    saveData() {
        const data = {
            'gridchin-common': {
                owned: this.cards['gridchin-common'].owned,
                purchasePrices: this.cards['gridchin-common'].purchasePrices,
                currentPrice: this.cards['gridchin-common'].currentPrice,
                priceHistory: this.cards['gridchin-common'].priceHistory,
                lastPriceUpdate: this.cards['gridchin-common'].lastPriceUpdate
            }
        };
        
        localStorage.setItem('gridchinCards', JSON.stringify(data));
        
        const gameData = JSON.parse(localStorage.getItem('gridchinClicker') || '{}');
        gameData.coins = this.balance;
        localStorage.setItem('gridchinClicker', JSON.stringify(gameData));
    }
    
    checkPriceUpdate() {
        const today = new Date().toDateString();
        const card = this.cards['gridchin-common'];
        
        if (!card.lastPriceUpdate || card.lastPriceUpdate !== today) {
            const oldPrice = card.currentPrice;
            this.updateCardPrice();
            card.lastPriceUpdate = today;
            this.saveData();
            
            // Показываем уведомление об изменении цены
            const newPrice = card.currentPrice;
            const change = newPrice - oldPrice;
            const changePercent = ((change / oldPrice) * 100).toFixed(1);
            
            if (change !== 0) {
                this.showNotification(
                    change > 0 ? '📈' : '📉',
                    `Цена карточки изменилась: ${oldPrice} → ${newPrice} (${change > 0 ? '+' : ''}${changePercent}%)`,
                    'info'
                );
            }
        }
    }
    
    updateCardPrice() {
        const card = this.cards['gridchin-common'];
        const oldPrice = card.currentPrice;
        
        const min = card.minPrice;
        const max = card.maxPrice;
        
        const changePercent = (Math.random() * 100 - 50) / 100;
        let newPrice = oldPrice * (1 + changePercent);
        
        newPrice = Math.max(min, Math.min(max, Math.round(newPrice)));
        
        card.currentPrice = newPrice;
        
        card.priceHistory.push({
            date: new Date().toISOString(),
            price: newPrice,
            change: newPrice - oldPrice
        });
        
        if (card.priceHistory.length > 30) {
            card.priceHistory = card.priceHistory.slice(-30);
        }
    }
    
    setupEventListeners() {
        document.querySelectorAll('.card-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabId = e.target.closest('.card-tab-btn').dataset.tab;
                this.switchTab(tabId);
            });
        });
        
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.closest('.filter-btn').dataset.filter;
                this.applyMarketFilter(filter);
            });
        });
        
        document.getElementById('sellAllBtn')?.addEventListener('click', () => {
            this.sellAllCards();
        });
        
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModal();
            });
        });
        
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        });
        
        this.addRippleEffects();
    }
    
    addRippleEffects() {
        document.querySelectorAll('.buy-btn, .sell-btn, .view-btn, .confirm-btn, .cancel-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.7);
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    width: ${size}px;
                    height: ${size}px;
                    top: ${y}px;
                    left: ${x}px;
                    pointer-events: none;
                `;
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }
    
    switchTab(tabId) {
        document.querySelectorAll('.card-tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelector(`.card-tab-btn[data-tab="${tabId}"]`)?.classList.add('active');
        
        document.querySelectorAll('.card-tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        document.getElementById(`${tabId}Tab`)?.classList.add('active');
        
        if (tabId === 'market') {
            this.renderMarket();
        } else if (tabId === 'inventory') {
            this.renderInventory();
        }
    }
    
    applyMarketFilter(filter) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelector(`.filter-btn[data-filter="${filter}"]`)?.classList.add('active');
        
        this.renderMarket(filter);
    }
    
    renderMarket(filter = 'all') {
        const container = document.getElementById('marketCards');
        if (!container) return;
        
        const card = this.cards['gridchin-common'];
        const canAfford = this.balance >= card.currentPrice;
        const isSoldOut = card.availableSupply <= 0;
        
        let showCard = true;
        
        switch(filter) {
            case 'available':
                showCard = canAfford && !isSoldOut;
                break;
            case 'expensive':
                showCard = card.currentPrice > 300;
                break;
            case 'cheap':
                showCard = card.currentPrice < 100;
                break;
            default:
                showCard = true;
        }
        
        if (!showCard) {
            container.innerHTML = `
                <div class="no-cards-message">
                    <i class="fas fa-search"></i>
                    <h3>Карточек по выбранному фильтру не найдено</h3>
                    <p>Попробуйте изменить фильтр или подождите, пока цены изменятся</p>
                </div>
            `;
            return;
        }
        
        let priceChange = 0;
        let priceChangePercent = 0;
        
        if (card.priceHistory.length > 1) {
            const previousPrice = card.priceHistory[card.priceHistory.length - 2]?.price || card.currentPrice;
            priceChange = card.currentPrice - previousPrice;
            priceChangePercent = (priceChange / previousPrice) * 100;
        }
        
        container.innerHTML = `
            <div class="card-item ${isSoldOut ? 'sold-out' : ''}">
                <div class="card-glow-effect"></div>
                ${isSoldOut ? '<div class="sold-out-badge">РАСПРОДАНО</div>' : ''}
                
                <div class="card-badge badge-${card.rarity}">
                    ${card.rarity === 'common' ? 'Обычная' : card.rarity}
                </div>
                
                <div class="card-image">
                    <img src="${card.image}" alt="${card.name}">
                </div>
                
                <div class="card-name">${card.name}</div>
                <div class="card-description">${card.description}</div>
                
                <div class="card-price">
                    <div class="current-price">${this.formatNumber(card.currentPrice)}</div>
                    <div class="price-change ${priceChange > 0 ? 'positive' : priceChange < 0 ? 'negative' : 'neutral'}">
                        <i class="fas ${priceChange > 0 ? 'fa-arrow-up trending-up' : priceChange < 0 ? 'fa-arrow-down trending-down' : 'fa-minus'}"></i>
                        ${Math.abs(priceChange)} (${priceChangePercent.toFixed(1)}%)
                    </div>
                </div>
                
                <div class="card-stats-grid">
                    <div class="card-stat">
                        <span>Доступно</span>
                        <strong>${card.availableSupply}/${card.totalSupply}</strong>
                    </div>
                    <div class="card-stat">
                        <span>В инвентаре</span>
                        <strong>${card.owned}</strong>
                    </div>
                    <div class="card-stat">
                        <span>Ценовой диапазон</span>
                        <strong>${card.minPrice}-${card.maxPrice}</strong>
                    </div>
                    <div class="card-stat">
                        <span>Редкость</span>
                        <strong style="color: ${card.color}">Обычная</strong>
                    </div>
                </div>
                
                <div class="card-actions">
                    <button class="buy-btn" onclick="cardMarket.buyCard('${card.id}')" 
                            ${!canAfford || isSoldOut ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i>
                        Купить
                    </button>
                    <button class="view-btn" onclick="cardMarket.showCardDetails('${card.id}')">
                        <i class="fas fa-eye"></i>
                        Подробнее
                    </button>
                </div>
            </div>
        `;
    }
    
    renderInventory() {
        const container = document.getElementById('inventoryCards');
        const emptyMessage = document.getElementById('emptyInventory');
        const card = this.cards['gridchin-common'];
        
        if (card.owned <= 0) {
            container.innerHTML = '';
            emptyMessage.style.display = 'block';
            return;
        }
        
        emptyMessage.style.display = 'none';
        
        const avgPurchasePrice = card.purchasePrices.length > 0 
            ? card.purchasePrices.reduce((sum, price) => sum + price, 0) / card.purchasePrices.length 
            : 0;
        
        const totalValue = card.owned * card.currentPrice;
        const totalCost = avgPurchasePrice * card.owned;
        const profit = totalValue - totalCost;
        const profitPercent = totalCost > 0 ? (profit / totalCost) * 100 : 0;
        
        container.innerHTML = `
            <div class="card-item owned">
                <div class="card-glow-effect"></div>
                <div class="card-badge badge-${card.rarity}">
                    ${card.rarity === 'common' ? 'Обычная' : card.rarity}
                </div>
                
                <div class="card-image">
                    <img src="${card.image}" alt="${card.name}">
                </div>
                
                <div class="card-name">${card.name}</div>
                <div class="card-description">${card.description}</div>
                
                <div class="card-price">
                    <div class="current-price">${this.formatNumber(card.currentPrice)}</div>
                    <div class="price-change ${profit >= 0 ? 'positive' : 'negative'}">
                        <i class="fas ${profit >= 0 ? 'fa-arrow-up trending-up' : 'fa-arrow-down trending-down'}"></i>
                        Прибыль: ${profit >= 0 ? '+' : ''}${this.formatNumber(profit)} (${profitPercent.toFixed(1)}%)
                    </div>
                </div>
                
                <div class="card-stats-grid">
                    <div class="card-stat">
                        <span>Количество</span>
                        <strong>${card.owned}</strong>
                    </div>
                    <div class="card-stat">
                        <span>Средняя цена покупки</span>
                        <strong>${this.formatNumber(Math.round(avgPurchasePrice))}</strong>
                    </div>
                    <div class="card-stat">
                        <span>Общая стоимость</span>
                        <strong>${this.formatNumber(totalValue)}</strong>
                    </div>
                    <div class="card-stat">
                        <span>Общая прибыль</span>
                        <strong style="color: ${profit >= 0 ? '#10b981' : '#ef4444'}">
                            ${profit >= 0 ? '+' : ''}${this.formatNumber(profit)}
                        </strong>
                    </div>
                </div>
                
                <div class="card-actions">
                    <button class="sell-btn" onclick="cardMarket.sellCard('${card.id}')">
                        <i class="fas fa-money-bill-wave"></i>
                        Продать
                    </button>
                    <button class="view-btn" onclick="cardMarket.showCardDetails('${card.id}')">
                        <i class="fas fa-eye"></i>
                        Подробнее
                    </button>
                </div>
            </div>
        `;
        
        this.updateInventoryStats();
    }
    
    updateInventoryStats() {
        const card = this.cards['gridchin-common'];
        const avgPurchasePrice = card.purchasePrices.length > 0 
            ? card.purchasePrices.reduce((sum, price) => sum + price, 0) / card.purchasePrices.length 
            : 0;
        
        const totalValue = card.owned * card.currentPrice;
        const totalCost = avgPurchasePrice * card.owned;
        const profit = totalValue - totalCost;
        
        document.getElementById('invTotalCards').textContent = card.owned;
        document.getElementById('invTotalValue').textContent = this.formatNumber(totalValue);
        
        const profitElement = document.getElementById('invProfit');
        profitElement.textContent = `${profit >= 0 ? '+' : ''}${this.formatNumber(profit)}`;
        profitElement.className = profit >= 0 ? 'profit' : 'loss';
        profitElement.classList.add(profit >= 0 ? 'profit-highlight' : 'loss-highlight');
    }
    
    updateStats() {
        const card = this.cards['gridchin-common'];
        const totalValue = card.owned * card.currentPrice;
        
        document.getElementById('balance').textContent = this.formatNumber(this.balance);
        document.getElementById('cardCount').textContent = card.owned;
        document.getElementById('totalValue').textContent = this.formatNumber(totalValue);
    }
    
    buyCard(cardId) {
        const card = this.cards[cardId];
        if (!card) return;
        
        if (card.availableSupply <= 0) {
            this.showNotification('❌', 'Все карточки уже распроданы!', 'error');
            return;
        }
        
        if (this.balance < card.currentPrice) {
            this.showNotification('❌', 'Недостаточно коинов для покупки!', 'error');
            return;
        }
        
        this.showTradeModal('buy', cardId);
    }
    
    sellCard(cardId) {
        const card = this.cards[cardId];
        if (!card || card.owned <= 0) return;
        
        this.showTradeModal('sell', cardId);
    }
    
    showTradeModal(action, cardId) {
        const card = this.cards[cardId];
        if (!card) return;
        
        const modal = document.getElementById('tradeModal');
        const title = document.getElementById('modalTitle');
        const content = document.getElementById('tradeContent');
        
        title.textContent = action === 'buy' ? 'Покупка карточки' : 'Продажа карточки';
        
        let maxAmount = action === 'buy' 
            ? Math.min(Math.floor(this.balance / card.currentPrice), card.availableSupply)
            : card.owned;
        
        content.innerHTML = `
            <div class="trade-modal-content">
                <div class="trade-card-preview">
                    <div class="trade-card-image">
                        <img src="${card.image}" alt="${card.name}">
                        <div class="card-badge badge-${card.rarity}">
                            ${card.rarity === 'common' ? 'Обычная' : card.rarity}
                        </div>
                    </div>
                    <div class="trade-card-name">${card.name}</div>
                    <div class="trade-card-price">${this.formatNumber(card.currentPrice)}</div>
                </div>
                
                <div class="trade-controls">
                    <div class="amount-control">
                        <button class="amount-btn" onclick="cardMarket.changeAmount(-1)">-</button>
                        <div class="amount-display">
                            <span id="tradeAmount">1</span>
                            <small>шт.</small>
                        </div>
                        <button class="amount-btn" onclick="cardMarket.changeAmount(1)">+</button>
                    </div>
                    
                    <input type="range" 
                           class="amount-slider" 
                           min="1" 
                           max="${maxAmount}" 
                           value="1" 
                           oninput="cardMarket.updateTradeAmount(this.value)">
                    
                    <div class="total-price">
                        Общая сумма: <strong id="tradeTotal">${this.formatNumber(card.currentPrice)}</strong>
                    </div>
                    
                    <div class="progress-container">
                        <div class="progress-info">
                            <span>0</span>
                            <span>${maxAmount} шт.</span>
                        </div>
                        <div class="progress-bar-modal">
                            <div class="progress-fill-modal" id="tradeProgress" style="width: ${(1/maxAmount)*100}%"></div>
                        </div>
                    </div>
                </div>
                
                <div class="trade-actions">
                    <button class="confirm-btn" onclick="cardMarket.confirmTrade('${action}', '${cardId}')"
                            ${maxAmount <= 0 ? 'disabled' : ''}>
                        <i class="fas ${action === 'buy' ? 'fa-shopping-cart' : 'fa-money-bill-wave'}"></i>
                        ${action === 'buy' ? 'Купить' : 'Продать'}
                    </button>
                    <button class="cancel-btn" onclick="cardMarket.closeModal()">
                        <i class="fas fa-times"></i>
                        Отмена
                    </button>
                </div>
                
                <div class="trade-warning">
                    <p>
                        <i class="fas fa-exclamation-triangle"></i>
                        ${action === 'buy' 
                            ? 'После покупки карточка будет добавлена в ваш инвентарь. Вы можете продать её в любой момент по текущей рыночной цене.'
                            : 'После продажи карточка будет удалена из вашего инвентаря. Вы получите коины по текущей рыночной цене.'
                        }
                    </p>
                </div>
            </div>
        `;
        
        this.currentTrade = {
            action: action,
            cardId: cardId,
            amount: 1,
            maxAmount: maxAmount,
            unitPrice: card.currentPrice
        };
        
        modal.style.display = 'block';
        
        modal.style.animation = 'fadeIn 0.3s ease';
        document.querySelector('.modal-content').style.animation = 'slideIn 0.4s ease';
    }
    
    changeAmount(delta) {
        if (!this.currentTrade) return;
        
        let newAmount = this.currentTrade.amount + delta;
        newAmount = Math.max(1, Math.min(newAmount, this.currentTrade.maxAmount));
        
        this.currentTrade.amount = newAmount;
        this.updateTradeDisplay();
    }
    
    updateTradeAmount(value) {
        if (!this.currentTrade) return;
        
        const amount = parseInt(value) || 1;
        this.currentTrade.amount = Math.max(1, Math.min(amount, this.currentTrade.maxAmount));
        this.updateTradeDisplay();
    }
    
    updateTradeDisplay() {
        if (!this.currentTrade) return;
        
        document.getElementById('tradeAmount').textContent = this.currentTrade.amount;
        document.getElementById('tradeTotal').textContent = this.formatNumber(this.currentTrade.amount * this.currentTrade.unitPrice);
        
        const slider = document.querySelector('.amount-slider');
        if (slider) {
            slider.value = this.currentTrade.amount;
        }
        
        const progress = document.getElementById('tradeProgress');
        if (progress) {
            progress.style.width = `${(this.currentTrade.amount / this.currentTrade.maxAmount) * 100}%`;
        }
    }
    
    confirmTrade(action, cardId) {
        const card = this.cards[cardId];
        if (!card || !this.currentTrade) return;
        
        const amount = this.currentTrade.amount;
        const totalPrice = amount * card.currentPrice;
        
        if (action === 'buy') {
            if (this.balance < totalPrice) {
                this.showNotification('❌', 'Недостаточно коинов!', 'error');
                return;
            }
            
            if (card.availableSupply < amount) {
                this.showNotification('❌', 'Недостаточно карточек в продаже!', 'error');
                return;
            }
            
            this.balance -= totalPrice;
            card.owned += amount;
            card.availableSupply -= amount;
            
            for (let i = 0; i < amount; i++) {
                card.purchasePrices.push(card.currentPrice);
            }
            
            this.showNotification('✅', `Куплено ${amount} карточек за ${this.formatNumber(totalPrice)} коинов!`, 'success');
            
        } else if (action === 'sell') {
            if (card.owned < amount) {
                this.showNotification('❌', 'Недостаточно карточек в инвентаре!', 'error');
                return;
            }
            
            this.balance += totalPrice;
            card.owned -= amount;
            card.availableSupply += amount;
            
            card.purchasePrices.splice(0, amount);
            
            const soldPurchasePrices = card.purchasePrices.slice(0, amount);
            const purchaseTotal = soldPurchasePrices.reduce((sum, price) => sum + price, 0);
            const profit = totalPrice - purchaseTotal;
            
            this.showNotification('💰', `Продано ${amount} карточек за ${this.formatNumber(totalPrice)} коинов! ${profit >= 0 ? 'Прибыль:' : 'Убыток:'} ${this.formatNumber(profit)}`, 'success');
        }
        
        this.saveData();
        
        this.closeModal();
        this.updateStats();
        this.renderMarket();
        this.renderInventory();
        
        this.updateInventoryStats();
        
        if (action === 'buy') {
            this.showPriceAnimation(0, -totalPrice, document.getElementById('balance'));
        } else {
            this.showPriceAnimation(0, totalPrice, document.getElementById('balance'));
        }
    }
    
    sellAllCards() {
        const card = this.cards['gridchin-common'];
        if (!card || card.owned <= 0) {
            this.showNotification('ℹ️', 'В инвентаре нет карточек для продажи', 'info');
            return;
        }
        
        if (!confirm(`Вы уверены, что хотите продать ВСЕ карточки (${card.owned} шт.) за ${this.formatNumber(card.owned * card.currentPrice)} коинов?`)) {
            return;
        }
        
        const totalPrice = card.owned * card.currentPrice;
        const purchaseTotal = card.purchasePrices.reduce((sum, price) => sum + price, 0);
        const profit = totalPrice - purchaseTotal;
        
        this.balance += totalPrice;
        card.availableSupply += card.owned;
        card.owned = 0;
        card.purchasePrices = [];
        
        this.saveData();
        this.updateStats();
        this.renderInventory();
        this.renderMarket();
        
        this.showNotification('💰', `Проданы все карточки за ${this.formatNumber(totalPrice)} коинов! ${profit >= 0 ? 'Прибыль:' : 'Убыток:'} ${this.formatNumber(profit)}`, 'success');
        
        this.showPriceAnimation(0, totalPrice, document.getElementById('balance'));
    }
    
    showCardDetails(cardId) {
        const card = this.cards[cardId];
        if (!card) return;
        
        alert(`Подробная информация о карточке:\n\n` +
              `Название: ${card.name}\n` +
              `Описание: ${card.description}\n` +
              `Тираж: ${card.totalSupply} штук\n` +
              `Доступно: ${card.availableSupply} штук\n` +
              `В вашем инвентаре: ${card.owned} штук\n` +
              `Текущая цена: ${this.formatNumber(card.currentPrice)} коинов\n` +
              `Ценовой диапазон: ${card.minPrice}-${card.maxPrice} коинов\n` +
              `Редкость: Обычная\n\n` +
              `Цена меняется каждый день случайным образом.\n` +
              `Купите дешевле, продавайте дороже!`);
    }
    
    closeModal() {
        const modal = document.getElementById('tradeModal');
        modal.style.animation = 'fadeOut 0.3s ease';
        
        setTimeout(() => {
            modal.style.display = 'none';
            modal.style.animation = '';
            this.currentTrade = null;
        }, 300);
    }
    
    updatePrices() {
        const now = new Date();
        const today = now.toDateString();
        
        for (const cardId in this.cards) {
            const card = this.cards[cardId];
            
            if (!card.lastPriceUpdate || card.lastPriceUpdate !== today) {
                this.updateCardPrice();
                card.lastPriceUpdate = today;
            }
        }
        
        this.saveData();
    }
    
    formatNumber(num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(2) + 'B';
        }
        if (num >= 1000000) {
            return (num / 1000000).toFixed(2) + 'M';
        }
        if (num >= 10000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
    
    showPriceAnimation(oldPrice, newPrice, element) {
        if (!element) return;
        
        const diff = newPrice - oldPrice;
        const animation = document.createElement('div');
        animation.className = `price-animation ${diff >= 0 ? 'positive' : 'negative'}`;
        animation.textContent = `${diff >= 0 ? '+' : ''}${this.formatNumber(diff)}`;
        animation.style.cssText = `
            position: absolute;
            top: -20px;
            right: 10px;
            font-size: 1rem;
            font-weight: bold;
            padding: 5px 10px;
            border-radius: 15px;
            z-index: 100;
            animation: floatUp 1s ease-out forwards;
        `;
        
        element.style.position = 'relative';
        element.appendChild(animation);
        
        setTimeout(() => {
            animation.remove();
        }, 1000);
    }
    
    addAnimationStyles() {
        if (document.getElementById('card-animations')) return;
        
        const style = document.createElement('style');
        style.id = 'card-animations';
        style.textContent = `
            @keyframes floatUp {
                0% {
                    opacity: 1;
                    transform: translateY(0);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-40px);
                }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            
            .price-animation.positive {
                background: rgba(16, 185, 129, 0.2);
                color: #10b981;
                border: 1px solid rgba(16, 185, 129, 0.3);
            }
            
            .price-animation.negative {
                background: rgba(239, 68, 68, 0.2);
                color: #ef4444;
                border: 1px solid rgba(239, 68, 68, 0.3);
            }
            
            .card-badge {
                position: absolute;
                top: 15px;
                left: 15px;
                padding: 5px 12px;
                border-radius: 15px;
                font-size: 0.75rem;
                font-weight: bold;
                text-transform: uppercase;
                letter-spacing: 1px;
                z-index: 10;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                border: 2px solid;
            }
            
            .badge-common {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                color: white;
                border-color: #10b981;
            }
            
            .badge-rare {
                background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
                color: white;
                border-color: #7c3aed;
            }
            
            .badge-epic {
                background: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
                color: white;
                border-color: #db2777;
            }
            
            .badge-legendary {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                color: white;
                border-color: #d97706;
            }
            
            .trending-up {
                color: #10b981;
                animation: pulse 2s infinite;
            }
            
            .trending-down {
                color: #ef4444;
                animation: pulse 2s infinite;
            }
            
            @keyframes pulse {
                0%, 100% {
                    opacity: 1;
                }
                50% {
                    opacity: 0.5;
                }
            }
            
            .card-glow {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border-radius: 25px;
                box-shadow: 0 0 30px rgba(251, 191, 36, 0.5);
                opacity: 0;
                transition: opacity 0.3s ease;
                pointer-events: none;
            }
            
            .card-item:hover .card-glow {
                opacity: 1;
            }
            
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            .card-notification {
                min-width: 300px;
                max-width: 400px;
            }
        `;
        
        document.head.appendChild(style);
    }
    
    showNotification(icon, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `card-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-icon">${icon}</div>
            <div class="notification-text">${message}</div>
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
        }, 3000);
    }
}

function switchTab(tabId) {
    if (window.cardMarket) {
        cardMarket.switchTab(tabId);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.cardMarket = new CardMarket();
});