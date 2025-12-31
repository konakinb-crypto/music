class SettingsManager {
    static init() {
        this.setupEventListeners();
        this.addSettingsStyles();
        this.selectedFile = null;
        this.loadSoundSettings();
        
        // Инициализируем звук в основной игре
        this.applySoundSettingsToGame();
    }

    static setupEventListeners() {
        const settingsBtn = document.getElementById('settingsBtn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => {
                this.openSettingsModal();
            });
        }

        const closeBtn = document.querySelector('#settingsModal .close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeSettingsModal();
            });
        }
    }

    static loadSoundSettings() {
        // Загружаем настройки звука из localStorage
        const savedSoundSettings = localStorage.getItem('gridchinSoundSettings');
        if (savedSoundSettings) {
            const settings = JSON.parse(savedSoundSettings);
            this.soundEnabled = settings.soundEnabled !== false; // По умолчанию включен
        } else {
            this.soundEnabled = true; // По умолчанию звук включен
        }
    }

    static saveSoundSettings() {
        const settings = {
            soundEnabled: this.soundEnabled,
            lastModified: Date.now()
        };
        localStorage.setItem('gridchinSoundSettings', JSON.stringify(settings));
    }

    static applySoundSettings() {
        // Применяем настройки звука ко всем аудио элементам
        const audioElements = document.querySelectorAll('audio');
        audioElements.forEach(audio => {
            audio.muted = !this.soundEnabled;
        });
        
        // Обновляем UI если он уже отрисован
        if (document.getElementById('soundToggleBtn')) {
            this.updateSoundToggleButton();
        }
    }

    static applySoundSettingsToGame() {
        // Применяем настройки звука к игровым звукам
        this.applySoundSettings();
        
        // Если игра уже загружена, применяем настройки к игровым функциям
        if (window.game && window.game.playClickSound) {
            // Сохраняем оригинальную функцию
            if (!window.game.originalPlayClickSound) {
                window.game.originalPlayClickSound = window.game.playClickSound;
            }
            
            // Переопределяем функцию с проверкой настроек звука
            window.game.playClickSound = function() {
                if (SettingsManager.soundEnabled) {
                    window.game.originalPlayClickSound();
                }
            };
        }
    }

    static toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        this.saveSoundSettings();
        this.applySoundSettings();
        this.updateSoundToggleButton();
        
        // Показываем уведомление
        const message = this.soundEnabled ? 'Звук включен 🔊' : 'Звук выключен 🔇';
        this.showAlert('Настройки звука', message, 'success');
    }

    static updateSoundToggleButton() {
        const soundToggleBtn = document.getElementById('soundToggleBtn');
        if (soundToggleBtn) {
            soundToggleBtn.innerHTML = this.soundEnabled ? 
                '<i class="fas fa-volume-up"></i> Выключить звук' : 
                '<i class="fas fa-volume-mute"></i> Включить звук';
            
            soundToggleBtn.className = this.soundEnabled ? 
                'sound-btn enabled' : 'sound-btn disabled';
        }
    }

    static openSettingsModal() {
        this.selectedFile = null;
        this.render();
        document.getElementById('settingsModal').style.display = 'block';
    }

    static closeSettingsModal() {
        document.getElementById('settingsModal').style.display = 'none';
        this.selectedFile = null;
    }

    static render() {
        const content = document.getElementById('settingsContent');
        if (!content) return;

        // Получаем статистику
        const stats = this.getStats();

        content.innerHTML = `
            <div class="settings-container">
                <div class="settings-tabs">
                    <button class="tab-btn active" data-tab="saves">Сохранения</button>
                    <button class="tab-btn" data-tab="sound">Управление звуком</button>
                </div>
                
                <div class="tab-content active" id="savesTab">
                    <div class="settings-section">
                        <h3><i class="fas fa-download"></i> Экспорт сохранения</h3>
                        <div class="setting-item">
                            <div class="info-box">
                                <p><i class="fas fa-info-circle"></i> Экспортирует ВСЕ данные игры в файл JSON</p>
                            </div>
                            
                            <div class="current-stats">
                                <h4>Текущие данные:</h4>
                                <div class="stats-grid">
                                    <div class="stat">
                                        <span>Коины:</span>
                                        <strong>${stats.coins}</strong>
                                    </div>
                                    <div class="stat">
                                        <span>Гемы:</span>
                                        <strong>${stats.gems}</strong>
                                    </div>
                                    <div class="stat">
                                        <span>Клики:</span>
                                        <strong>${stats.clicks}</strong>
                                    </div>
                                    <div class="stat">
                                        <span>Скины:</span>
                                        <strong>${stats.skins}</strong>
                                    </div>
                                    <div class="stat">
                                        <span>Достижения:</span>
                                        <strong>${stats.achievements}</strong>
                                    </div>
                                    <div class="stat">
                                        <span>Задания:</span>
                                        <strong>${stats.quests}</strong>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="export-buttons">
                                <button class="export-btn" onclick="SettingsManager.exportSave()" id="exportBtn">
                                    <i class="fas fa-file-export"></i>
                                    Экспортировать сохранение
                                </button>
                            </div>
                            
                            <div class="export-note">
                                <p><strong>📁 Как экспортировать:</strong></p>
                                <p>1. Нажмите кнопку "Экспортировать сохранение"</p>
                                <p>2. Выберите папку для сохранения файла</p>
                                <p>3. Файл сохранится как <code>gridchin_save.json</code></p>
                            </div>
                        </div>
                    </div>

                    <div class="settings-section">
                        <h3><i class="fas fa-upload"></i> Импорт сохранения</h3>
                        <div class="setting-item">
                            <div class="info-box warning">
                                <p><i class="fas fa-exclamation-triangle"></i> <strong>Внимание!</strong> Все текущие данные будут удалены!</p>
                            </div>
                            
                            <div class="import-box">
                                <div class="file-select-area" onclick="document.getElementById('importFile').click()">
                                    <i class="fas fa-file-upload"></i>
                                    <p>Нажмите для выбора файла .json</p>
                                    <small>Или перетащите файл сюда</small>
                                    <input type="file" id="importFile" accept=".json" style="display: none;">
                                </div>
                                
                                <div id="selectedFileInfo" class="file-info" style="display: none;">
                                    <div class="file-header">
                                        <i class="fas fa-file"></i>
                                        <div>
                                            <strong id="fileName"></strong>
                                            <small id="fileSize"></small>
                                        </div>
                                        <button class="remove-btn" onclick="SettingsManager.removeFile()">×</button>
                                    </div>
                                    <div class="file-details" id="fileDetails"></div>
                                </div>
                                
                                <div class="import-actions">
                                    <button class="import-btn" onclick="SettingsManager.importSave()" id="importBtn" disabled>
                                        <i class="fas fa-upload"></i>
                                        Загрузить сохранение
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="settings-section">
                        <h3><i class="fas fa-question-circle"></i> Как это работает</h3>
                        <div class="setting-item">
                            <div class="instructions">
                                <div class="step">
                                    <div class="step-number">1</div>
                                    <div class="step-content">
                                        <strong>Экспорт:</strong> Нажмите "Экспортировать сохранение" → выберите папку для сохранения файла
                                    </div>
                                </div>
                                <div class="step">
                                    <div class="step-number">2</div>
                                    <div class="step-content">
                                        <strong>Импорт:</strong> Выберите сохраненный файл .json → нажмите "Загрузить сохранение" → данные восстановятся
                                    </div>
                                </div>
                                <div class="step">
                                    <div class="step-number">3</div>
                                    <div class="step-content">
                                        <strong>Перезагрузка:</strong> После импорта страница перезагрузится автоматически
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="tab-content" id="soundTab">
                    <div class="settings-section">
                        <h3><i class="fas fa-volume-up"></i> Управление звуком</h3>
                        <div class="setting-item">
                            <div class="sound-controls">
                                <div class="sound-info-box">
                                    <div class="sound-icon">
                                        <i class="fas fa-music"></i>
                                    </div>
                                    <div class="sound-text">
                                        <h4>Настройки звука</h4>
                                        <p>Управляйте звуковыми эффектами в игре</p>
                                    </div>
                                </div>
                                
                                <div class="sound-toggle-container">
                                    <div class="toggle-info">
                                        <div class="toggle-label">
                                            <i class="fas fa-volume-up"></i>
                                            <span>Звук клика</span>
                                        </div>
                                        <div class="toggle-status ${this.soundEnabled ? 'enabled' : 'disabled'}">
                                            ${this.soundEnabled ? 'Включен' : 'Выключен'}
                                        </div>
                                    </div>
                                    
                                    <button class="sound-toggle-btn" id="soundToggleBtn" onclick="SettingsManager.toggleSound()">
                                        ${this.soundEnabled ? 
                                            '<i class="fas fa-volume-up"></i> Выключить звук' : 
                                            '<i class="fas fa-volume-mute"></i> Включить звук'}
                                    </button>
                                    
                                    <div class="sound-description">
                                        <p><i class="fas fa-info-circle"></i> Эта настройка влияет на все звуки в игре:</p>
                                        <ul>
                                            <li>Звук клика по монете</li>
                                            <li>Звуки кашля и другие эффекты</li>
                                            <li>Уведомления и достижения</li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div class="sound-test">
                                    <h4>Тест звука</h4>
                                    <p>Проверьте как работает звук:</p>
                                    <button class="test-sound-btn" onclick="SettingsManager.testSound()">
                                        <i class="fas fa-play"></i> Воспроизвести тестовый звук
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="settings-section">
                        <h3><i class="fas fa-headphones"></i> Индивидуальные звуки</h3>
                        <div class="setting-item">
                            <div class="individual-sounds">
                                <p><i class="fas fa-info-circle"></i> Вы можете выбрать отдельные звуки для клика в разделе <strong>"Скины"</strong> → <strong>"Звуки клика"</strong></p>
                                <p><i class="fas fa-gem"></i> Новые звуки можно купить за гемы</p>
                                <p><i class="fas fa-exclamation-triangle"></i> Настройка "Звук клика" в этом разделе отключает ВСЕ звуки</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Настраиваем обработчики файлов
        this.setupFileHandlers();
        // Настраиваем вкладки
        this.setupSettingsTabs();
        // Обновляем кнопку звука
        this.updateSoundToggleButton();
    }

    static setupSettingsTabs() {
        const tabBtns = document.querySelectorAll('.settings-tabs .tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.dataset.tab;
                
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                btn.classList.add('active');
                const tabContent = document.getElementById(`${tabId}Tab`);
                if (tabContent) {
                    tabContent.classList.add('active');
                }
            });
        });
    }

    static setupFileHandlers() {
        const fileInput = document.getElementById('importFile');
        if (!fileInput) return;

        // Обработчик выбора файла через кнопку
        fileInput.addEventListener('change', (e) => {
            this.handleFileSelect(e.target.files[0]);
        });

        // Обработчик drag & drop
        const dropArea = document.querySelector('.file-select-area');
        if (dropArea) {
            dropArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropArea.classList.add('dragover');
            });

            dropArea.addEventListener('dragleave', () => {
                dropArea.classList.remove('dragover');
            });

            dropArea.addEventListener('drop', (e) => {
                e.preventDefault();
                dropArea.classList.remove('dragover');
                
                if (e.dataTransfer.files.length > 0) {
                    this.handleFileSelect(e.dataTransfer.files[0]);
                }
            });
        }
    }

    static handleFileSelect(file) {
        if (!file) return;

        // Проверяем расширение
        if (!file.name.toLowerCase().endsWith('.json')) {
            this.showAlert('Ошибка', 'Файл должен быть в формате JSON (.json)', 'error');
            return;
        }

        // Проверяем размер (макс 5MB)
        if (file.size > 5 * 1024 * 1024) {
            this.showAlert('Ошибка', 'Файл слишком большой (максимум 5MB)', 'error');
            return;
        }

        this.selectedFile = file;

        // Показываем информацию о файле
        const fileInfo = document.getElementById('selectedFileInfo');
        const fileName = document.getElementById('fileName');
        const fileSize = document.getElementById('fileSize');
        const fileDetails = document.getElementById('fileDetails');
        const importBtn = document.getElementById('importBtn');

        fileName.textContent = file.name;
        fileSize.textContent = `(${this.formatBytes(file.size)})`;
        fileInfo.style.display = 'block';
        importBtn.disabled = false;

        // Читаем и анализируем файл
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                const stats = this.analyzeSaveFile(data);
                
                fileDetails.innerHTML = `
                    <div class="save-info">
                        <p><i class="fas fa-gamepad"></i> Игра: <strong>${stats.gameName}</strong></p>
                        <p><i class="fas fa-key"></i> Ключей: <strong>${stats.keyCount}</strong></p>
                        <p><i class="fas fa-calendar"></i> Дата сохранения: <strong>${stats.saveDate}</strong></p>
                        <p><i class="fas fa-coins"></i> Коины: <strong>${stats.coins}</strong></p>
                    </div>
                `;
            } catch (error) {
                fileDetails.innerHTML = '<p style="color: #ef4444;">Не удалось проанализировать файл</p>';
            }
        };
        reader.readAsText(file);

        console.log('Файл выбран:', file.name);
    }

    static removeFile() {
        this.selectedFile = null;
        
        document.getElementById('importFile').value = '';
        document.getElementById('selectedFileInfo').style.display = 'none';
        document.getElementById('importBtn').disabled = true;
    }

    static analyzeSaveFile(data) {
        const result = {
            gameName: 'Неизвестно',
            keyCount: Object.keys(data).length - 1, // -1 для метаданных
            saveDate: 'Неизвестно',
            coins: '0'
        };

        if (data._metadata) {
            if (data._metadata.game) result.gameName = data._metadata.game;
            if (data._metadata.exportDate) {
                const date = new Date(data._metadata.exportDate);
                result.saveDate = date.toLocaleString('ru-RU');
            }
        }

        if (data.gridchinClicker && data.gridchinClicker.coins) {
            result.coins = this.formatNumber(data.gridchinClicker.coins);
        }

        return result;
    }

    static getStats() {
        const stats = {
            coins: '0',
            gems: '0',
            clicks: '0',
            skins: '0',
            achievements: '0',
            quests: '0'
        };

        try {
            // Основные данные игры
            const gameData = localStorage.getItem('gridchinClicker');
            if (gameData) {
                const data = JSON.parse(gameData);
                stats.coins = this.formatNumber(data.coins || 0);
                stats.gems = this.formatNumber(data.gems || 0);
                stats.clicks = this.formatNumber(data.totalClicks || 0);
            }

            // Скины
            const skinsData = localStorage.getItem('gridchinSkins');
            if (skinsData) {
                const data = JSON.parse(skinsData);
                stats.skins = Object.values(data).filter(skin => skin.unlocked).length;
            }

            // Достижения
            const achievementsData = localStorage.getItem('gridchinAchievements');
            if (achievementsData) {
                const data = JSON.parse(achievementsData);
                stats.achievements = data.length;
            }

            // Задания
            if (gameData) {
                const data = JSON.parse(gameData);
                if (data.dailyQuests) {
                    stats.quests = data.dailyQuests.filter(q => q.completed).length;
                }
            }
        } catch (e) {
            console.error('Ошибка получения статистики:', e);
        }

        return stats;
    }

    // УЛУЧШЕННЫЙ ЭКСПОРТ ЧЕРЕЗ FILE SYSTEM ACCESS API
    static async exportSave() {
        try {
            console.log('Начинаем улучшенный экспорт...');
            
            const exportBtn = document.getElementById('exportBtn');
            if (exportBtn) {
                const originalHTML = exportBtn.innerHTML;
                exportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Экспорт...';
                exportBtn.disabled = true;
            }

            // 1. Собираем ВСЕ данные из localStorage
            const saveData = {};
            
            // Собираем все ключи
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                try {
                    const value = localStorage.getItem(key);
                    if (value !== null) {
                        // Пытаемся парсить как JSON
                        try {
                            saveData[key] = JSON.parse(value);
                        } catch (e) {
                            // Если не JSON, сохраняем как строку
                            saveData[key] = value;
                        }
                    }
                } catch (error) {
                    console.warn(`Ошибка при экспорте ключа ${key}:`, error);
                    saveData[key] = null;
                }
            }

            // 2. Добавляем метаданные
            saveData._metadata = {
                version: '1.0',
                exportDate: new Date().toISOString(),
                totalKeys: localStorage.length,
                game: 'GRIDCHIN CLICKER'
            };

            // 3. Преобразуем в JSON строку
            const jsonString = JSON.stringify(saveData, null, 2);

            // 4. Проверяем поддержку File System Access API
            if ('showSaveFilePicker' in window) {
                // Используем современный API
                await this.exportWithFileSystemAPI(jsonString);
            } else {
                // Используем старый метод (скачивание)
                this.exportWithLegacyMethod(jsonString);
            }

        } catch (error) {
            console.error('Ошибка экспорта:', error);
            
            const exportBtn = document.getElementById('exportBtn');
            if (exportBtn) {
                exportBtn.innerHTML = '<i class="fas fa-file-export"></i> Экспортировать сохранение';
                exportBtn.disabled = false;
            }
            
            this.showAlert('Ошибка', 'Не удалось экспортировать сохранение: ' + error.message, 'error');
        }
    }

    // МЕТОД С ИСПОЛЬЗОВАНИЕМ FILE SYSTEM ACCESS API
    static async exportWithFileSystemAPI(jsonString) {
        try {
            // Показываем диалог выбора файла
            const options = {
                suggestedName: 'gridchin_save.json',
                types: [
                    {
                        description: 'JSON файл',
                        accept: {
                            'application/json': ['.json']
                        }
                    }
                ]
            };
            
            // Открываем диалог сохранения файла
            const fileHandle = await window.showSaveFilePicker(options);
            
            // Создаем поток для записи
            const writable = await fileHandle.createWritable();
            
            // Записываем данные
            await writable.write(jsonString);
            await writable.close();
            
            // Показываем успех
            this.showExportSuccess(localStorage.length, true);
            
        } catch (error) {
            // Если пользователь отменил операцию, просто возвращаемся
            if (error.name === 'AbortError') {
                console.log('Экспорт отменен пользователем');
                const exportBtn = document.getElementById('exportBtn');
                if (exportBtn) {
                    exportBtn.innerHTML = '<i class="fas fa-file-export"></i> Экспортировать сохранение';
                    exportBtn.disabled = false;
                }
                return;
            }
            
            // Если что-то пошло не так, пробуем старый метод
            console.warn('File System API не сработал, пробуем старый метод:', error);
            this.exportWithLegacyMethod(jsonString);
        }
    }

    // СТАРЫЙ МЕТОД ЭКСПОРТА (для браузеров без поддержки File System API)
    static exportWithLegacyMethod(jsonString) {
        try {
            // Создаем Blob
            const blob = new Blob([jsonString], { type: 'application/json' });

            // Создаем URL для скачивания
            const url = URL.createObjectURL(blob);

            // Создаем ссылку для скачивания
            const link = document.createElement('a');
            link.href = url;
            link.download = 'gridchin_save.json'; // Имя файла
            link.style.display = 'none';

            // Добавляем на страницу и кликаем
            document.body.appendChild(link);
            link.click();

            // Очищаем
            setTimeout(() => {
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
                
                const exportBtn = document.getElementById('exportBtn');
                if (exportBtn) {
                    exportBtn.innerHTML = '<i class="fas fa-file-export"></i> Экспортировать сохранение';
                    exportBtn.disabled = false;
                }

                // Показываем уведомление
                this.showExportSuccess(localStorage.length, false);
            }, 100);
            
        } catch (error) {
            throw error;
        }
    }

    static showExportSuccess(keyCount, isModernMethod = false) {
        const message = isModernMethod 
            ? `✅ Сохранение успешно экспортировано!\n\nСохранено ключей: ${keyCount}\nФайл сохранен в выбранной папке`
            : `✅ Сохранение успешно экспортировано!\n\nСохранено ключей: ${keyCount}\nФайл скачался как: gridchin_save.json`;
        
        this.showAlert('Успешный экспорт', message, 'success');
    }

    // ИМПОРТ
    static importSave() {
        if (!this.selectedFile) {
            this.showAlert('Ошибка', 'Сначала выберите файл для импорта', 'error');
            return;
        }

        // Финальное подтверждение
        if (!confirm('⚠️ ВНИМАНИЕ!\n\nВсе текущие данные игры будут удалены и заменены данными из файла.\n\nПродолжить?')) {
            return;
        }

        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                console.log('Начинаем импорт...');
                
                // 1. Парсим данные из файла
                const saveData = JSON.parse(e.target.result);
                
                // 2. Проверяем структуру
                if (!saveData._metadata) {
                    throw new Error('Неверный формат файла сохранения');
                }

                // 3. ПОЛНОСТЬЮ очищаем localStorage
                console.log('Очищаем localStorage...');
                localStorage.clear();
                
                // 4. Восстанавливаем все данные
                console.log('Восстанавливаем данные...');
                let restored = 0;
                let errors = 0;
                
                for (const [key, value] of Object.entries(saveData)) {
                    if (key === '_metadata') continue; // Пропускаем метаданные
                    
                    try {
                        if (value !== null && value !== undefined) {
                            if (typeof value === 'object') {
                                localStorage.setItem(key, JSON.stringify(value));
                            } else {
                                localStorage.setItem(key, value.toString());
                            }
                            restored++;
                        }
                    } catch (error) {
                        console.error(`Ошибка при восстановлении ключа ${key}:`, error);
                        errors++;
                    }
                }
                
                console.log(`Импорт завершен. Восстановлено: ${restored} ключей, ошибок: ${errors}`);
                
                // 5. Сохраняем лог импорта
                localStorage.setItem('last_import_log', JSON.stringify({
                    date: new Date().toISOString(),
                    restored: restored,
                    errors: errors,
                    file: this.selectedFile.name
                }));
                
                // 6. Показываем сообщение и перезагружаемся
                const message = `✅ Импорт успешен!\n\nВосстановлено ключей: ${restored}\nОшибок: ${errors}\n\nСтраница перезагрузится через 3 секунды...`;
                
                this.showAlert('Успех', message, 'success');
                
                // 7. Перезагружаем страницу через 3 секунды
                setTimeout(() => {
                    console.log('Перезагружаем страницу...');
                    window.location.reload();
                }, 3000);
                
            } catch (error) {
                console.error('Ошибка импорта:', error);
                this.showAlert('Ошибка импорта', 'Не удалось загрузить сохранение: ' + error.message, 'error');
            }
        };
        
        reader.onerror = (error) => {
            console.error('Ошибка чтения файла:', error);
            this.showAlert('Ошибка', 'Не удалось прочитать файл', 'error');
        };
        
        reader.readAsText(this.selectedFile);
    }

    // ТЕСТ ЗВУКА
    static testSound() {
        try {
            // Создаем временный аудио элемент для теста
            const testAudio = new Audio();
            
            // Используем стандартный звук клика или создаем простой бип
            const audio = document.getElementById('clickSound');
            if (audio && audio.src) {
                testAudio.src = audio.src;
            } else {
                // Создаем простой тестовый звук (бип)
                const context = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = context.createOscillator();
                const gainNode = context.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(context.destination);
                
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.3, context.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5);
                
                oscillator.start(context.currentTime);
                oscillator.stop(context.currentTime + 0.5);
                
                // Создаем аудио из контекста
                const dest = context.createMediaStreamDestination();
                oscillator.connect(dest);
                
                return; // Выходим если создали Web Audio
            }
            
            // Проверяем настройки звука
            testAudio.muted = !this.soundEnabled;
            testAudio.volume = 0.5;
            
            // Пробуем воспроизвести
            testAudio.play().then(() => {
                if (this.soundEnabled) {
                    this.showAlert('Тест звука', 'Звук успешно воспроизведен 🔊', 'success');
                }
            }).catch(error => {
                console.log("Тестовый звук не воспроизведен:", error);
                if (this.soundEnabled) {
                    this.showAlert('Ошибка', 'Не удалось воспроизвести тестовый звук', 'error');
                } else {
                    this.showAlert('Тест звука', 'Звук выключен. Включите звук для теста.', 'info');
                }
            });
            
        } catch (error) {
            console.error('Ошибка теста звука:', error);
            this.showAlert('Ошибка', 'Не удалось создать тестовый звук', 'error');
        }
    }

    static showAlert(title, message, type = 'info') {
        const alertDiv = document.createElement('div');
        alertDiv.className = `custom-alert ${type}`;
        alertDiv.innerHTML = `
            <div class="alert-header">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <h4>${title}</h4>
                <button class="alert-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
            <div class="alert-body">
                ${message.replace(/\n/g, '<br>')}
            </div>
        `;
        
        document.body.appendChild(alertDiv);
        
        // Автоматическое закрытие для success через 5 секунд
        if (type === 'success') {
            setTimeout(() => {
                if (alertDiv.parentNode) {
                    alertDiv.remove();
                }
            }, 5000);
        }
    }

    static formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    static formatBytes(bytes) {
        if (bytes === 0) return '0 Б';
        const k = 1024;
        const sizes = ['Б', 'КБ', 'МБ'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return (bytes / Math.pow(k, i)).toFixed(1) + ' ' + sizes[i];
    }

    static addSettingsStyles() {
        if (document.getElementById('settingsStyles')) return;

        const style = document.createElement('style');
        style.id = 'settingsStyles';
        style.textContent = `
            .settings-container {
                text-align: center;
            }

            .settings-tabs {
                display: flex;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 5px;
                margin-bottom: 20px;
            }

            .settings-tabs .tab-btn {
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

            .settings-tabs .tab-btn.active {
                background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
                color: white;
            }

            .tab-content {
                display: none;
            }

            .tab-content.active {
                display: block;
            }

            .settings-section {
                margin-bottom: 25px;
            }

            .settings-section h3 {
                color: #fbbf24;
                margin-bottom: 15px;
                font-size: 1.2rem;
                display: flex;
                align-items: center;
                gap: 10px;
                justify-content: center;
            }

            .setting-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .info-box {
                background: rgba(59, 130, 246, 0.1);
                border-radius: 10px;
                padding: 12px;
                margin-bottom: 15px;
                text-align: left;
                display: flex;
                align-items: flex-start;
                gap: 10px;
            }

            .info-box.warning {
                background: rgba(245, 158, 11, 0.1);
                border-left: 4px solid #f59e0b;
            }

            .info-box i {
                color: #3b82f6;
                margin-top: 2px;
            }

            .info-box.warning i {
                color: #f59e0b;
            }

            .info-box p {
                color: #cbd5e1;
                margin: 0;
                font-size: 0.9rem;
            }

            .current-stats {
                background: rgba(255, 255, 255, 0.03);
                border-radius: 10px;
                padding: 15px;
                margin-bottom: 15px;
            }

            .current-stats h4 {
                color: #fbbf24;
                margin-bottom: 15px;
                text-align: left;
                font-size: 1rem;
            }

            .stats-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
            }

            .stat {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 12px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 8px;
            }

            .stat span {
                color: #cbd5e1;
                font-size: 0.9rem;
            }

            .stat strong {
                color: #fbbf24;
                font-weight: bold;
            }

            .export-note {
                background: rgba(139, 92, 246, 0.1);
                border-radius: 10px;
                padding: 12px;
                margin: 15px 0;
                text-align: left;
            }

            .export-note p {
                color: #cbd5e1;
                margin: 5px 0;
                font-size: 0.9rem;
            }

            .export-note code {
                background: rgba(0, 0, 0, 0.2);
                padding: 2px 6px;
                border-radius: 4px;
                font-family: monospace;
                color: #8b5cf6;
            }

            .export-buttons {
                display: flex;
                flex-direction: column;
                gap: 10px;
                margin-top: 15px;
            }

            .export-btn, .import-btn, .sound-toggle-btn, .test-sound-btn {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                border: none;
                color: white;
                padding: 15px;
                border-radius: 12px;
                cursor: pointer;
                font-weight: bold;
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                transition: all 0.3s ease;
                font-size: 1rem;
            }

            .export-btn:hover, .import-btn:hover, .sound-toggle-btn:hover, .test-sound-btn:hover {
                transform: scale(1.02);
                box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
            }

            .export-btn:disabled, .import-btn:disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.7;
                transform: none !important;
                box-shadow: none !important;
            }

            .import-box {
                margin-top: 15px;
            }

            .file-select-area {
                border: 2px dashed #4f46e5;
                border-radius: 12px;
                padding: 40px 20px;
                cursor: pointer;
                background: rgba(79, 70, 229, 0.05);
                transition: all 0.3s ease;
                margin-bottom: 15px;
            }

            .file-select-area:hover {
                background: rgba(79, 70, 229, 0.1);
                border-color: #7c3aed;
            }

            .file-select-area.dragover {
                background: rgba(79, 70, 229, 0.2);
                border-color: #8b5cf6;
                transform: scale(1.02);
            }

            .file-select-area i {
                font-size: 3rem;
                color: #4f46e5;
                margin-bottom: 10px;
            }

            .file-select-area p {
                color: white;
                margin: 5px 0;
                font-size: 1rem;
            }

            .file-select-area small {
                color: #94a3b8;
                font-size: 0.85rem;
            }

            .file-info {
                background: rgba(59, 130, 246, 0.1);
                border-radius: 10px;
                padding: 15px;
                margin-bottom: 15px;
                border: 1px solid rgba(59, 130, 246, 0.3);
                animation: fadeIn 0.3s ease;
            }

            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }

            .file-header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 10px;
            }

            .file-header i {
                font-size: 2rem;
                color: #3b82f6;
            }

            .file-header div {
                flex-grow: 1;
                text-align: left;
            }

            .file-header strong {
                color: white;
                display: block;
                font-size: 0.95rem;
                margin-bottom: 2px;
            }

            .file-header small {
                color: #94a3b8;
                font-size: 0.85rem;
            }

            .remove-btn {
                background: rgba(239, 68, 68, 0.1);
                border: 1px solid rgba(239, 68, 68, 0.3);
                color: #ef4444;
                width: 30px;
                height: 30px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.2rem;
                transition: all 0.3s ease;
            }

            .remove-btn:hover {
                background: rgba(239, 68, 68, 0.2);
                transform: scale(1.1);
            }

            .file-details {
                text-align: left;
            }

            .save-info {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 8px;
                padding: 10px;
            }

            .save-info p {
                margin: 5px 0;
                color: #cbd5e1;
                font-size: 0.9rem;
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .save-info i {
                color: #3b82f6;
                width: 16px;
                text-align: center;
            }

            .import-actions {
                margin-top: 15px;
            }

            .instructions {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }

            .step {
                display: flex;
                gap: 12px;
                align-items: flex-start;
                text-align: left;
            }

            .step-number {
                width: 30px;
                height: 30px;
                background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
                color: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                font-size: 0.9rem;
                flex-shrink: 0;
                margin-top: 2px;
            }

            .step-content {
                flex-grow: 1;
            }

            .step-content strong {
                color: white;
                display: block;
                margin-bottom: 4px;
            }

            .step-content p {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin: 0;
            }

            /* СТИЛИ ДЛЯ УПРАВЛЕНИЯ ЗВУКОМ */
            .sound-controls {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            .sound-info-box {
                background: rgba(59, 130, 246, 0.1);
                border-radius: 15px;
                padding: 20px;
                display: flex;
                align-items: center;
                gap: 15px;
                border: 1px solid rgba(59, 130, 246, 0.3);
            }

            .sound-icon {
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.8rem;
                color: white;
            }

            .sound-text {
                flex: 1;
                text-align: left;
            }

            .sound-text h4 {
                color: white;
                margin-bottom: 5px;
                font-size: 1.2rem;
            }

            .sound-text p {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin: 0;
            }

            .sound-toggle-container {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 20px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .toggle-info {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .toggle-label {
                display: flex;
                align-items: center;
                gap: 10px;
                color: white;
                font-size: 1.1rem;
                font-weight: bold;
            }

            .toggle-label i {
                color: #3b82f6;
                font-size: 1.3rem;
            }

            .toggle-status {
                padding: 5px 15px;
                border-radius: 20px;
                font-weight: bold;
                font-size: 0.9rem;
            }

            .toggle-status.enabled {
                background: rgba(16, 185, 129, 0.2);
                color: #10b981;
                border: 1px solid rgba(16, 185, 129, 0.3);
            }

            .toggle-status.disabled {
                background: rgba(239, 68, 68, 0.2);
                color: #ef4444;
                border: 1px solid rgba(239, 68, 68, 0.3);
            }

            .sound-toggle-btn {
                background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
                margin-bottom: 20px;
            }

            .sound-toggle-btn.enabled {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
            }

            .sound-toggle-btn.disabled {
                background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
            }

            .sound-description {
                background: rgba(255, 255, 255, 0.03);
                border-radius: 10px;
                padding: 15px;
                text-align: left;
            }

            .sound-description p {
                color: #cbd5e1;
                margin-bottom: 10px;
                font-size: 0.9rem;
                display: flex;
                align-items: flex-start;
                gap: 8px;
            }

            .sound-description ul {
                color: #cbd5e1;
                font-size: 0.9rem;
                padding-left: 20px;
                margin: 0;
            }

            .sound-description li {
                margin-bottom: 5px;
                line-height: 1.4;
            }

            .sound-description i {
                color: #3b82f6;
                margin-top: 2px;
            }

            .sound-test {
                background: rgba(245, 158, 11, 0.1);
                border-radius: 15px;
                padding: 20px;
                border: 1px solid rgba(245, 158, 11, 0.3);
            }

            .sound-test h4 {
                color: #f59e0b;
                margin-bottom: 10px;
                font-size: 1.1rem;
            }

            .sound-test p {
                color: #cbd5e1;
                margin-bottom: 15px;
                font-size: 0.9rem;
            }

            .test-sound-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            }

            .individual-sounds {
                background: rgba(139, 92, 246, 0.1);
                border-radius: 10px;
                padding: 15px;
                text-align: left;
                border: 1px solid rgba(139, 92, 246, 0.3);
            }

            .individual-sounds p {
                color: #cbd5e1;
                margin-bottom: 10px;
                font-size: 0.9rem;
                display: flex;
                align-items: flex-start;
                gap: 8px;
                line-height: 1.4;
            }

            .individual-sounds p:last-child {
                margin-bottom: 0;
            }

            .individual-sounds i {
                color: #8b5cf6;
                margin-top: 2px;
            }

            .individual-sounds strong {
                color: #fbbf24;
            }

            /* УВЕДОМЛЕНИЯ */
            .custom-alert {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                border-radius: 12px;
                padding: 15px;
                z-index: 10000;
                max-width: 400px;
                min-width: 300px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                border-left: 4px solid;
                transform: translateX(400px);
                transition: transform 0.3s ease;
            }

            .custom-alert.success {
                border-left-color: #10b981;
            }

            .custom-alert.error {
                border-left-color: #ef4444;
            }

            .custom-alert.info {
                border-left-color: #3b82f6;
            }

            .custom-alert.show {
                transform: translateX(0);
            }

            .alert-header {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 10px;
            }

            .alert-header i {
                font-size: 1.5rem;
            }

            .success .alert-header i { color: #10b981; }
            .error .alert-header i { color: #ef4444; }
            .info .alert-header i { color: #3b82f6; }

            .alert-header h4 {
                color: white;
                margin: 0;
                flex-grow: 1;
                font-size: 1rem;
            }

            .alert-close {
                background: none;
                border: none;
                color: #94a3b8;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .alert-body {
                color: #cbd5e1;
                font-size: 0.9rem;
                line-height: 1.4;
                text-align: left;
            }

            .success-alert {
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%) translateY(-100px);
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                color: white;
                padding: 15px 25px;
                border-radius: 12px;
                z-index: 10000;
                box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
                transition: transform 0.3s ease;
                max-width: 400px;
                width: 90%;
            }

            .success-alert.show {
                transform: translateX(-50%) translateY(0);
            }

            .alert-content {
                display: flex;
                align-items: center;
                gap: 15px;
            }

            .success-alert i {
                font-size: 2rem;
            }

            .success-alert strong {
                display: block;
                font-size: 1rem;
                margin-bottom: 5px;
            }

            .success-alert p {
                margin: 2px 0;
                font-size: 0.9rem;
                opacity: 0.9;
            }
        `;
        
        document.head.appendChild(style);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    SettingsManager.init();
});

// Делаем методы глобально доступными
window.SettingsManager = SettingsManager;