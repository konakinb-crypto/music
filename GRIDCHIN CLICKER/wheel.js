class WheelOfFortune {
    static rewards = [
        { id: 1, name: '1000 коинов', type: 'coins', value: 1000, chance: 35, color: '#fbbf24' },
        { id: 2, name: '1 гем', type: 'gems', value: 1, chance: 15, color: '#8b5cf6' },
        { id: 3, name: '5000 коинов', type: 'coins', value: 5000, chance: 10, color: '#f59e0b' },
        { id: 4, name: '3 гема', type: 'gems', value: 3, chance: 10, color: '#7c3aed' },
        { id: 5, name: '30000 коинов', type: 'coins', value: 30000, chance: 15, color: '#d97706' },
        { id: 6, name: '+1 к силе клика', type: 'clickUpgrade', value: 1, chance: 10, color: '#10b981' },
        { id: 7, name: '10 гемов', type: 'gems', value: 10, chance: 3, color: '#6366f1' },
        { id: 8, name: '500000 коинов', type: 'coins', value: 500000, chance: 2, color: '#ef4444' }
    ];

    static isSpinning = false;
    static currentRotation = 0;
    static lastSpinDate = null;
    static canSpinToday = false;

    static init() {
        this.loadProgress();
        this.addWheelStyles();
        this.checkDailySpin();
        console.log('Колесо Фортуны инициализировано');
    }

    static loadProgress() {
        const saved = localStorage.getItem('gridchinWheel');
        if (saved) {
            const data = JSON.parse(saved);
            this.lastSpinDate = data.lastSpinDate;
            console.log('Дата последнего прокрута колеса:', this.lastSpinDate);
        }
    }

    static saveProgress() {
        const data = {
            lastSpinDate: this.lastSpinDate
        };
        localStorage.setItem('gridchinWheel', JSON.stringify(data));
    }

    static checkDailySpin() {
        const now = new Date();
        const today = now.toDateString();
        
        if (!this.lastSpinDate) {
            this.canSpinToday = true;
            return;
        }
        
        const lastSpin = new Date(this.lastSpinDate);
        const lastSpinDay = lastSpin.toDateString();
        
        if (today !== lastSpinDay) {
            this.canSpinToday = true;
        } else {
            this.canSpinToday = false;
            console.log('Сегодня уже прокручивали колесо');
        }
    }

    static showWheel() {
        if (!this.canSpinToday) {
            this.showNotification('ℹ️', 'Вы уже прокрутили колесо сегодня! Заходите завтра.');
            return;
        }

        const modal = document.createElement('div');
        modal.className = 'wheel-modal';
        modal.innerHTML = `
            <div class="wheel-modal-content">
                <div class="wheel-header">
                    <h2>🎡 Колесо Фортуны</h2>
                    <button class="wheel-close-btn">&times;</button>
                </div>
                
                <div class="wheel-container">
                    <!-- Увеличенная область для колеса -->
                    <div class="wheel-area">
                        <div class="wheel-wrapper">
                            <div class="wheel" id="fortuneWheel">
                                <!-- Сегменты будут созданы через JS -->
                            </div>
                            
                            <!-- Центр колеса -->
                            <div class="wheel-center">
                                <div class="wheel-center-circle">
                                    <span class="wheel-center-text">КРУТИ</span>
                                </div>
                            </div>
                            
                            <!-- Указатель -->
                            <div class="wheel-pointer">
                                <div class="pointer-triangle"></div>
                                <div class="pointer-base"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="wheel-controls">
                        <div class="wheel-info">
                            <div class="chances-list">
                                <h3>Шансы выпадения:</h3>
                                ${this.rewards.map(reward => `
                                    <div class="chance-item">
                                        <div class="chance-reward">
                                            <span class="chance-icon">${this.getRewardIcon(reward.type)}</span>
                                            <span class="chance-name">${reward.name}</span>
                                        </div>
                                        <div class="chance-percent">${reward.chance}%</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <button class="spin-btn" id="spinWheelBtn">
                            <i class="fas fa-redo"></i>
                            <span>Прокрутить колесо</span>
                        </button>
                        
                        <div class="wheel-note">
                            <p><i class="fas fa-info-circle"></i> Колесо Фортуны доступно 1 раз в день после получения ежедневной награды</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Создаем сегменты колеса
        this.createWheelSegments();
        
        // Анимация появления
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
        
        // Обработчики событий
        const closeBtn = modal.querySelector('.wheel-close-btn');
        closeBtn.addEventListener('click', () => {
            this.closeWheel(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeWheel(modal);
            }
        });
        
        const spinBtn = modal.querySelector('#spinWheelBtn');
        spinBtn.addEventListener('click', () => {
            this.spinWheel();
        });
    }

    static createWheelSegments() {
        const wheel = document.getElementById('fortuneWheel');
        if (!wheel) return;
        
        wheel.innerHTML = '';
        
        let currentAngle = 0;
        const totalSegments = this.rewards.length;
        const segmentAngle = 360 / totalSegments;
        
        this.rewards.forEach((reward, index) => {
            const segment = document.createElement('div');
            segment.className = 'wheel-segment';
            segment.style.setProperty('--segment-color', reward.color);
            segment.style.setProperty('--segment-index', index);
            segment.style.transform = `rotate(${currentAngle}deg)`;
            
            // Вычисляем позицию для текста (середина сегмента + 90 градусов)
            const textAngle = currentAngle + (segmentAngle / 2);
            const radius = 120; // Радиус от центра
            const radians = (textAngle - 90) * (Math.PI / 180); // -90 чтобы начать сверху
            const x = Math.cos(radians) * radius;
            const y = Math.sin(radians) * radius;
            
            segment.innerHTML = `
                <div class="segment-content" style="transform: translate(${x}px, ${y}px) rotate(${textAngle}deg)">
                    <div class="segment-icon">${this.getRewardIcon(reward.type)}</div>
                    <div class="segment-value">${reward.type === 'clickUpgrade' ? '+1' : window.game.formatNumber(reward.value)}</div>
                </div>
            `;
            
            wheel.appendChild(segment);
            currentAngle += segmentAngle;
        });
    }

    static spinWheel() {
        if (this.isSpinning) return;
        
        const wheel = document.getElementById('fortuneWheel');
        const spinBtn = document.querySelector('#spinWheelBtn');
        
        if (!wheel || !spinBtn) return;
        
        // Блокируем кнопку
        this.isSpinning = true;
        spinBtn.disabled = true;
        spinBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Крутится...</span>';
        
        // Отслеживаем для Pass
        if (window.GridchinPass && typeof window.GridchinPass.onWheelSpin === 'function') {
            window.GridchinPass.onWheelSpin();
        }
        
        // 1. Выбираем случайную награду с учетом шансов
        const randomValue = Math.random() * 100;
        let cumulativeChance = 0;
        let selectedReward = null;
        let selectedRewardIndex = 0;
        
        for (let i = 0; i < this.rewards.length; i++) {
            const reward = this.rewards[i];
            cumulativeChance += reward.chance;
            if (randomValue <= cumulativeChance) {
                selectedReward = reward;
                selectedRewardIndex = i;
                break;
            }
        }
        
        if (!selectedReward) {
            selectedReward = this.rewards[0];
            selectedRewardIndex = 0;
        }
        
        console.log('Выпала награда:', selectedReward.name, 'Индекс:', selectedRewardIndex, 'Шанс:', selectedReward.chance + '%');
        
        // 2. Вычисляем угол для остановки
        const totalSegments = this.rewards.length;
        const segmentAngle = 360 / totalSegments;
        const targetSegmentAngle = selectedRewardIndex * segmentAngle;
        
        // Добавляем смещение, чтобы указатель указывал на середину сегмента
        const pointerOffset = -90; // Указатель сверху (12 часов)
        const segmentMiddleOffset = segmentAngle / 2;
        const stopOffset = pointerOffset + segmentMiddleOffset;
        
        // 3. Полные обороты + целевой угол
        const fullRotations = 5;
        const targetAngle = fullRotations * 360 + (360 - targetSegmentAngle) + stopOffset;
        
        // 4. Запускаем анимацию
        wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.21, 0.99)';
        wheel.style.transform = `rotate(${this.currentRotation + targetAngle}deg)`;
        
        // 5. Обновляем текущее вращение
        this.currentRotation += targetAngle;
        
        // 6. Ждем окончания анимации
        setTimeout(() => {
            this.isSpinning = false;
            spinBtn.innerHTML = '<i class="fas fa-redo"></i> <span>Прокрутить колесо</span>';
            spinBtn.disabled = false;
            
            // Выдаем награду
            this.giveReward(selectedReward);
            
            // Обновляем дату последнего прокрута
            this.lastSpinDate = new Date().toISOString();
            this.canSpinToday = false;
            this.saveProgress();
            
            // Показываем результат через 0.5 секунды
            setTimeout(() => {
                this.showRewardResult(selectedReward, () => {
                    // Закрываем колесо через 1.5 секунды после показа результата
                    setTimeout(() => {
                        const modal = document.querySelector('.wheel-modal');
                        if (modal) {
                            this.closeWheel(modal);
                        }
                    }, 1500);
                });
            }, 500);
            
        }, 4000);
    }

    static giveReward(reward) {
        console.log('Выпала награда:', reward);
        
        switch(reward.type) {
            case 'coins':
                window.game.coins += reward.value;
                break;
            case 'gems':
                window.game.gems += reward.value;
                break;
            case 'clickUpgrade':
                window.game.clickValue += reward.value;
                window.game.upgrades.click.count += reward.value;
                break;
        }
        
        window.game.updateUI();
        window.game.saveGame();
        
        // Отслеживаем для достижений
        if (window.Achievements && typeof window.Achievements.checkAll === 'function') {
            window.Achievements.checkAll();
        }
    }

    static showRewardResult(reward, callback) {
        const resultModal = document.createElement('div');
        resultModal.className = 'wheel-result-modal';
        
        let rewardText = '';
        let rewardIcon = '';
        
        switch(reward.type) {
            case 'coins':
                rewardText = `+${window.game.formatNumber(reward.value)} коинов`;
                rewardIcon = '💰';
                break;
            case 'gems':
                rewardText = `+${reward.value} гем${reward.value > 1 ? 'ов' : 'а'}`;
                rewardIcon = '💎';
                break;
            case 'clickUpgrade':
                rewardText = `+${reward.value} к силе клика`;
                rewardIcon = '⚡';
                break;
        }
        
        resultModal.innerHTML = `
            <div class="wheel-result-content">
                <div class="result-header">
                    <div class="result-icon">🎉</div>
                    <div class="result-title">Поздравляем!</div>
                </div>
                <div class="result-main">
                    <div class="result-reward-icon">${rewardIcon}</div>
                    <div class="result-reward-text">${rewardText}</div>
                    <div class="result-reward-name">${reward.name}</div>
                </div>
                <div class="result-footer">
                    <p>Колесо Фортуны будет доступно завтра!</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(resultModal);
        
        // Анимация появления
        setTimeout(() => {
            resultModal.classList.add('show');
        }, 100);
        
        // Автоматическое закрытие через 3 секунды
        setTimeout(() => {
            resultModal.classList.remove('show');
            setTimeout(() => {
                if (resultModal.parentNode) {
                    resultModal.remove();
                }
                if (callback) callback();
            }, 300);
        }, 3000);
    }

    static getRewardIcon(type) {
        switch(type) {
            case 'coins': return '💰';
            case 'gems': return '💎';
            case 'clickUpgrade': return '⚡';
            default: return '🎁';
        }
    }

    static closeWheel(modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            if (modal.parentNode) {
                modal.remove();
            }
        }, 300);
    }

    static showNotification(icon, message) {
        const notification = document.createElement('div');
        notification.className = 'wheel-notification';
        notification.innerHTML = `
            <div class="notification-icon">${icon}</div>
            <div class="notification-text">${message}</div>
        `;
        
        document.body.appendChild(notification);
        
        // Позиционирование
        notification.style.position = 'fixed';
        notification.style.top = '150px';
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
        }, 3000);
    }

    static addWheelStyles() {
        if (document.getElementById('wheelStyles')) return;

        const style = document.createElement('style');
        style.id = 'wheelStyles';
        style.textContent = `
            /* Модальное окно колеса */
            .wheel-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                z-index: 2000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
                padding: 20px;
            }
            
            .wheel-modal.show {
                opacity: 1;
            }
            
            .wheel-modal-content {
                background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
                width: 100%;
                max-width: 550px;
                border-radius: 25px;
                overflow: hidden;
                transform: scale(0.9);
                transition: transform 0.3s ease;
                border: 2px solid rgba(251, 191, 36, 0.3);
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                max-height: 90vh;
                display: flex;
                flex-direction: column;
            }
            
            .wheel-modal.show .wheel-modal-content {
                transform: scale(1);
            }
            
            .wheel-header {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                padding: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-shrink: 0;
            }
            
            .wheel-header h2 {
                font-size: 1.5rem;
                font-weight: bold;
                color: white;
                margin: 0;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .wheel-close-btn {
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                line-height: 1;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.3s ease;
            }
            
            .wheel-close-btn:hover {
                transform: scale(1.1);
            }
            
            .wheel-container {
                padding: 25px;
                flex: 1;
                display: flex;
                flex-direction: column;
                gap: 25px;
                overflow: hidden;
            }
            
            /* Увеличенная область для колеса */
            .wheel-area {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 320px;
                position: relative;
            }
            
            /* Колесо - идеально круглое */
            .wheel-wrapper {
                position: relative;
                width: 300px;
                height: 300px;
                flex-shrink: 0;
            }
            
            .wheel {
                position: absolute;
                width: 100%;
                height: 100%;
                border-radius: 50%;
                transition: transform 4s cubic-bezier(0.17, 0.67, 0.21, 0.99);
                overflow: hidden;
                box-shadow: 0 0 40px rgba(0, 0, 0, 0.4);
                border: 10px solid rgba(255, 215, 0, 0.4);
                background: conic-gradient(
                    #fbbf24 0deg 45deg,
                    #8b5cf6 45deg 90deg,
                    #f59e0b 90deg 135deg,
                    #7c3aed 135deg 180deg,
                    #d97706 180deg 225deg,
                    #10b981 225deg 270deg,
                    #6366f1 270deg 315deg,
                    #ef4444 315deg 360deg
                );
            }
            
            /* Создаем разделители между сегментами */
            .wheel::before {
                content: '';
                position: absolute;
                top: 0;
                left: 50%;
                width: 4px;
                height: 100%;
                background: rgba(255, 255, 255, 0.3);
                transform: translateX(-50%);
                z-index: 1;
            }
            
            .wheel-segment {
                position: absolute;
                width: 50%;
                height: 50%;
                top: 0;
                left: 50%;
                transform-origin: 0% 100%;
            }
            
            .segment-content {
                position: absolute;
                top: 0;
                left: 0;
                transform-origin: center;
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
                z-index: 2;
            }
            
            .segment-icon {
                font-size: 1.6rem;
                filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.7));
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(0, 0, 0, 0.2);
                border-radius: 50%;
            }
            
            .segment-value {
                font-size: 1rem;
                font-weight: bold;
                color: white;
                text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
                background: rgba(0, 0, 0, 0.4);
                padding: 4px 10px;
                border-radius: 12px;
                white-space: nowrap;
                min-width: 60px;
                text-align: center;
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            
            /* Центр колеса */
            .wheel-center {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 100px;
                height: 100px;
                border-radius: 50%;
                background: #1e293b;
                border: 8px solid #f59e0b;
                z-index: 3;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 0 25px rgba(0, 0, 0, 0.7);
            }
            
            .wheel-center-circle {
                width: 80px;
                height: 80px;
                border-radius: 50%;
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                animation: centerPulse 2s infinite;
            }
            
            @keyframes centerPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            
            .wheel-center-text {
                color: white;
                font-weight: bold;
                font-size: 1rem;
                text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
            }
            
            /* Указатель */
            .wheel-pointer {
                position: absolute;
                top: -20px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 4;
                width: 60px;
                height: 40px;
            }
            
            .pointer-triangle {
                position: absolute;
                top: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 0;
                height: 0;
                border-left: 20px solid transparent;
                border-right: 20px solid transparent;
                border-top: 30px solid #ef4444;
                filter: drop-shadow(0 0 10px rgba(239, 68, 68, 0.8));
                z-index: 2;
            }
            
            .pointer-base {
                position: absolute;
                top: 25px;
                left: 50%;
                transform: translateX(-50%);
                width: 40px;
                height: 15px;
                background: #dc2626;
                border-radius: 5px;
                z-index: 1;
            }
            
            /* Управления и информация */
            .wheel-controls {
                display: flex;
                flex-direction: column;
                gap: 20px;
                flex-shrink: 0;
            }
            
            /* Шансы */
            .wheel-info {
                width: 100%;
            }
            
            .chances-list {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                max-height: 200px;
                overflow-y: auto;
            }
            
            .chances-list h3 {
                color: #fbbf24;
                margin-bottom: 15px;
                font-size: 1.1rem;
                text-align: center;
            }
            
            .chance-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            }
            
            .chance-item:last-child {
                border-bottom: none;
            }
            
            .chance-reward {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .chance-icon {
                font-size: 1.2rem;
                width: 24px;
                text-align: center;
            }
            
            .chance-name {
                color: white;
                font-size: 0.9rem;
            }
            
            .chance-percent {
                color: #fbbf24;
                font-weight: bold;
                font-size: 0.9rem;
                background: rgba(251, 191, 36, 0.1);
                padding: 3px 10px;
                border-radius: 12px;
                min-width: 45px;
                text-align: center;
            }
            
            /* Кнопка прокрутки */
            .spin-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                border: none;
                color: white;
                padding: 18px;
                border-radius: 15px;
                font-size: 1.1rem;
                font-weight: bold;
                cursor: pointer;
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 12px;
                transition: all 0.3s ease;
                margin: 0;
            }
            
            .spin-btn:hover:not(:disabled) {
                transform: scale(1.02);
                box-shadow: 0 5px 20px rgba(245, 158, 11, 0.3);
            }
            
            .spin-btn:active:not(:disabled) {
                transform: scale(0.98);
            }
            
            .spin-btn:disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.7;
            }
            
            .wheel-note {
                background: rgba(59, 130, 246, 0.1);
                border-radius: 10px;
                padding: 12px;
                text-align: center;
                border: 1px solid rgba(59, 130, 246, 0.2);
                width: 100%;
            }
            
            .wheel-note p {
                color: #3b82f6;
                margin: 0;
                font-size: 0.85rem;
                line-height: 1.4;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
            }
            
            .wheel-note i {
                font-size: 1rem;
            }
            
            /* Результат */
            .wheel-result-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                z-index: 3000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .wheel-result-modal.show {
                opacity: 1;
            }
            
            .wheel-result-content {
                background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
                width: 90%;
                max-width: 350px;
                border-radius: 25px;
                padding: 30px;
                text-align: center;
                transform: scale(0.8);
                transition: transform 0.3s ease;
                border: 3px solid #f59e0b;
                box-shadow: 0 0 50px rgba(245, 158, 11, 0.3);
            }
            
            .wheel-result-modal.show .wheel-result-content {
                transform: scale(1);
            }
            
            .result-header {
                margin-bottom: 25px;
            }
            
            .result-icon {
                font-size: 3.5rem;
                margin-bottom: 10px;
                animation: bounce 1s infinite;
            }
            
            @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            
            .result-title {
                font-size: 1.8rem;
                font-weight: bold;
                color: #fbbf24;
            }
            
            .result-main {
                margin-bottom: 25px;
            }
            
            .result-reward-icon {
                font-size: 4rem;
                margin-bottom: 15px;
                animation: pulse 2s infinite;
            }
            
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
            
            .result-reward-text {
                font-size: 1.5rem;
                font-weight: bold;
                color: white;
                margin-bottom: 10px;
            }
            
            .result-reward-name {
                color: #fbbf24;
                font-size: 1.1rem;
                background: rgba(251, 191, 36, 0.1);
                padding: 8px 15px;
                border-radius: 15px;
                display: inline-block;
            }
            
            .result-footer {
                color: #94a3b8;
                font-size: 0.9rem;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
                padding-top: 15px;
            }
            
            /* Уведомления */
            .wheel-notification {
                position: fixed;
                top: 100px;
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
            
            .wheel-notification.show {
                transform: translateX(0);
            }
            
            .notification-icon {
                font-size: 1.5rem;
            }
            
            .notification-text {
                flex: 1;
                color: #f59e0b;
                font-weight: bold;
            }
            
            /* Адаптивность */
            @media (max-width: 500px) {
                .wheel-container {
                    padding: 20px;
                    gap: 20px;
                }
                
                .wheel-wrapper {
                    width: 280px;
                    height: 280px;
                }
                
                .wheel-center {
                    width: 90px;
                    height: 90px;
                }
                
                .wheel-center-circle {
                    width: 70px;
                    height: 70px;
                }
                
                .segment-icon {
                    font-size: 1.4rem;
                    width: 35px;
                    height: 35px;
                }
                
                .segment-value {
                    font-size: 0.9rem;
                    padding: 3px 8px;
                    min-width: 55px;
                }
            }
            
            @media (max-width: 400px) {
                .wheel-wrapper {
                    width: 260px;
                    height: 260px;
                }
                
                .wheel-center {
                    width: 80px;
                    height: 80px;
                }
                
                .wheel-center-circle {
                    width: 60px;
                    height: 60px;
                }
                
                .wheel-center-text {
                    font-size: 0.9rem;
                }
                
                .spin-btn {
                    padding: 16px;
                    font-size: 1rem;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    WheelOfFortune.init();
});

// Делаем глобально доступным
window.WheelOfFortune = WheelOfFortune;