class EnergyManager {
    static refillEnergy() {
        // Проверяем, что энергия не полная ИЛИ есть деньги для покупки
        if (window.game.coins >= 500) {
            // Проверяем, что энергия действительно не полная
            if (window.game.energy >= window.game.maxEnergy) {
                // Если энергия полная, показываем сообщение
                this.showNotification('ℹ️', 'Энергия уже полная!');
                return;
            }
            
            const oldEnergy = window.game.energy;
            window.game.coins -= 500;
            window.game.energy = window.game.maxEnergy;
            const restoredAmount = window.game.maxEnergy - oldEnergy;
            
            window.game.updateUI();
            window.game.saveGame();
            
            // Обновляем кнопки в магазине
            if (window.Shop && typeof window.Shop.updateButtons === 'function') {
                window.Shop.updateButtons();
            }
            
            // Отслеживаем для GRIDCHIN Pass
            if (window.GridchinPass && typeof window.GridchinPass.onEnergyRefill === 'function') {
                window.GridchinPass.onEnergyRefill(restoredAmount);
            }
            
            this.showNotification('⚡', `Энергия восстановлена на +${restoredAmount}!`);
        } else {
            this.showNotification('❌', 'Недостаточно коинов! Нужно 500.');
        }
    }

    static upgradeCapacity() {
        const price = Shop.calculatePrice('energyCapacity');
        
        if (window.game.coins >= price) {
            window.game.coins -= price;
            window.game.upgrades.energyCapacity.count++;
            window.game.maxEnergy += 500;
            
            window.game.updateUI();
            window.game.saveGame();
            
            // Обновляем кнопки в магазине
            if (window.Shop && typeof window.Shop.updateButtons === 'function') {
                window.Shop.updateButtons();
            }
            
            // Обновляем магазин
            if (window.Shop && typeof window.Shop.renderShop === 'function') {
                window.Shop.renderShop();
            }
            
            this.showNotification('⚡', 'Емкость энергии увеличена на 500!');
        } else {
            this.showNotification('❌', `Недостаточно коинов! Нужно ${price}.`);
        }
    }

    static upgradeRegen() {
        const price = Shop.calculatePrice('energyRegen');
        
        if (window.game.coins >= price) {
            window.game.coins -= price;
            window.game.upgrades.energyRegen.count++;
            window.game.energyRegen += 1;
            
            window.game.updateUI();
            window.game.saveGame();
            
            // Обновляем кнопки в магазине
            if (window.Shop && typeof window.Shop.updateButtons === 'function') {
                window.Shop.updateButtons();
            }
            
            // Обновляем магазин
            if (window.Shop && typeof window.Shop.renderShop === 'function') {
                window.Shop.renderShop();
            }
            
            this.showNotification('⚡', 'Скорость восстановления увеличена!');
        } else {
            this.showNotification('❌', `Недостаточно коинов! Нужно ${price}.`);
        }
    }

    static showNotification(icon, message) {
        const notification = document.createElement('div');
        notification.className = 'energy-notification';
        notification.innerHTML = `
            <div class="energy-notification-icon">${icon}</div>
            <div class="energy-notification-text">${message}</div>
        `;
        
        document.body.appendChild(notification);
        
        // Позиционируем уведомление
        notification.style.position = 'fixed';
        notification.style.bottom = '150px';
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
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 2000);
    }

    static addEnergyStyles() {
        if (document.getElementById('energyStyles')) return;

        const style = document.createElement('style');
        style.id = 'energyStyles';
        style.textContent = `
            .energy-notification {
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border: 2px solid #3b82f6;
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
            
            .energy-notification.show {
                transform: translateX(0);
            }
            
            .energy-notification-icon {
                font-size: 1.5rem;
            }
            
            .energy-notification-text {
                flex: 1;
                color: #3b82f6;
                font-weight: bold;
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    EnergyManager.addEnergyStyles();
});