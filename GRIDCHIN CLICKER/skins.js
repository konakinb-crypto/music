class SkinsManager {
    static skins = {
        'standard': {
            id: 'standard',
            name: 'Прогрессивный',
            price: 0,
            description: 'Автоматически улучшается при достижении коинов',
            unlocked: true,
            equipped: true,
            type: 'coin',
            isProgressive: true
        },
        'bored': {
            id: 'bored',
            name: 'I was bored',
            price: 300000,
            description: 'Для тех, кому скучно',
            unlocked: false,
            equipped: false,
            type: 'coin'
        },
        'elephant': {
            id: 'elephant',
            name: 'Борец слонов',
            price: 300000,
            description: 'Мощный и сильный',
            unlocked: false,
            equipped: false,
            type: 'coin'
        },
        'just-marchenko': {
            id: 'just-marchenko',
            name: 'Just Marcenko',
            price: 0,
            description: 'Эксклюзивный скин из GRIDCHIN Pass',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromPass: true
        },
        'marchenko-old': {
            id: 'marchenko-old',
            name: 'Marchenko Old',
            price: 500000,
            description: 'Классический стиль',
            unlocked: false,
            equipped: false,
            type: 'coin'
        },
        'marchenko-new': {
            id: 'marchenko-new',
            name: 'Marchenko New',
            price: 15,
            description: 'Современный стиль',
            unlocked: false,
            equipped: false,
            type: 'coin',
            gemPrice: true
        },
        'skin-67': {
            id: 'skin-67',
            name: '67 (Анимированный)',
            price: 2000000,
            description: 'Анимированный скин с вечной анимацией',
            unlocked: false,
            equipped: false,
            type: 'coin',
            isAnimated: true,
            isGif: true,
            gifSrc: 'images/skin-67-animated.gif'
        },
        // НАБОР "Злой GRIDCHIN"
        'angry-gridchin-set': {
            id: 'angry-gridchin-set',
            name: 'Злой GRIDCHIN',
            price: 10,
            description: 'Набор: Скин, звук и фон',
            unlocked: false,
            equipped: false,
            type: 'set',
            gemPrice: true,
            originalPrice: 20,
            items: {
                skin: 'angry-gridchin-skin',
                sound: 'demonic-click-sound',
                background: 'burgundy-background'
            }
        },
        'angry-gridchin-skin': {
            id: 'angry-gridchin-skin',
            name: 'Angry GRIDCHIN',
            price: 0,
            description: 'Эксклюзивный скин из набора "Злой GRIDCHIN"',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromSet: 'angry-gridchin-set'
        },
        'new-year-gridchin': {
            id: 'new-year-gridchin',
            name: 'Новогодний GRIDCHIN',
            price: 0,
            description: 'Эксклюзивный скин из GRIDCHIN Pass',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromPass: true
        },
        // МУЗЫКАЛЬНЫЙ НАБОР
        'music-set': {
            id: 'music-set',
            name: 'Музыкальный набор',
            price: 15,
            description: 'Набор для любителей музыки: скин, песня и звук клика',
            unlocked: false,
            equipped: false,
            type: 'set',
            gemPrice: true,
            originalPrice: 25,
            items: {
                skin: 'music-set-skin',
                sound: 'cash-register-sound',
                music: 'murder-she-wrote-music'
            }
        },
        'music-set-skin': {
            id: 'music-set-skin',
            name: 'GRIDCHIN в наушниках',
            price: 0,
            description: 'Эксклюзивный скин из Музыкального набора',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromSet: 'music-set'
        },
        'cash-register-sound': {
            id: 'cash-register-sound',
            name: 'Открытие кассы',
            price: 0,
            description: 'Эксклюзивный звук из Музыкального набора',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/cash-register.mp3',
            fromSet: 'music-set'
        },
        // ЛОХМАТЫЙ НАБОР (Эксклюзив 1 сезона)
        'shaggy-set': {
            id: 'shaggy-set',
            name: 'Лохматый набор',
            price: 30,
            description: 'ЭКСКЛЮЗИВНЫЙ НАБОР 1 СЕЗОНА! 2 скина, 2 песни, фон и звук',
            unlocked: false,
            equipped: false,
            type: 'set',
            gemPrice: true,
            originalPrice: 50,
            exclusive: true,
            season: 1,
            items: {
                skin1: 'shaggy-skin',
                skin2: 'fashion-skin',
                sound: 'shaggy-click-sound',
                music1: 'for-fun-music',
                music2: 'i-dont-think-they-love-me-music',
                background: 'dark-purple-background'
            }
        },
        'shaggy-skin': {
            id: 'shaggy-skin',
            name: 'Лохматый скин',
            price: 0,
            description: 'Эксклюзивный скин из Лохматого набора',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromSet: 'shaggy-set'
        },
        'fashion-skin': {
            id: 'fashion-skin',
            name: 'Модный скин',
            price: 0,
            description: 'Эксклюзивный скин из Лохматого набора',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromSet: 'shaggy-set'
        },
        'shaggy-click-sound': {
            id: 'shaggy-click-sound',
            name: 'Из набора "Лохматый"',
            price: 0,
            description: 'Эксклюзивный звук из Лохматого набора',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/shaggy-click.mp3',
            fromSet: 'shaggy-set'
        },
        // STANDOFF 2 НАБОР
        'standoff2-set': {
            id: 'standoff2-set',
            name: 'Standoff 2 набор',
            price: 20,
            description: 'Набор для фанатов Standoff 2',
            unlocked: false,
            equipped: false,
            type: 'set',
            gemPrice: true,
            originalPrice: 30,
            items: {
                skin: 'standoff2-player-skin',
                sound: 'akr-shot-sound',
                music: 'c4-music'
            }
        },
        'standoff2-player-skin': {
            id: 'standoff2-player-skin',
            name: 'Обычный игрок Standoff 2',
            price: 0,
            description: 'Эксклюзивный скин из Standoff 2 набора',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromSet: 'standoff2-set'
        },
        'akr-shot-sound': {
            id: 'akr-shot-sound',
            name: 'Выстрел AKR',
            price: 0,
            description: 'Эксклюзивный звук из Standoff 2 набора',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/akr-shot.mp3',
            fromSet: 'standoff2-set'
        },
        // PLAYBOI CARTI НАБОР (Эксклюзив 1 сезона)
        'playboi-carti-set': {
            id: 'playboi-carti-set',
            name: 'Playboi Carti набор',
            price: 55,
            description: 'ЭКСКЛЮЗИВНЫЙ НАБОР 1 СЕЗОНА! 2 скина, 2 песни, звук и фон',
            unlocked: false,
            equipped: false,
            type: 'set',
            gemPrice: true,
            originalPrice: 85,
            exclusive: true,
            season: 1,
            items: {
                skin1: 'carti-supreme-skin',
                skin2: 'carti-skin',
                sound: 'apple-pay-sound',
                music1: 'evil-jordan-music',
                music2: 'miss-the-rage-music',
                background: 'acid-pink-background'
            }
        },
        'carti-supreme-skin': {
            id: 'carti-supreme-skin',
            name: 'Carti in Supreme',
            price: 0,
            description: 'Эксклюзивный скин из Playboi Carti набора',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromSet: 'playboi-carti-set'
        },
        'carti-skin': {
            id: 'carti-skin',
            name: 'Carti',
            price: 0,
            description: 'Эксклюзивный скин из Playboi Carti набора',
            unlocked: false,
            equipped: false,
            type: 'coin',
            fromSet: 'playboi-carti-set'
        },
        'apple-pay-sound': {
            id: 'apple-pay-sound',
            name: 'Оплата Apple Pay',
            price: 0,
            description: 'Эксклюзивный звук из Playboi Carti набора',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/apple-pay.mp3',
            fromSet: 'playboi-carti-set'
        },
        'evil-jordan-music': {
            id: 'evil-jordan-music',
            name: 'EVIL JORDAN',
            artist: 'Playboi Carti',
            price: 0,
            description: 'Эксклюзивная песня из Playboi Carti набора',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/evil-jordan.mp3',
            cover: 'music-covers/evil-jordan-cover.jpg',
            fromSet: 'playboi-carti-set'
        },
        'miss-the-rage-music': {
            id: 'miss-the-rage-music',
            name: 'Miss The Rage',
            artist: 'Trippie Redd, Playboi Carti',
            price: 0,
            description: 'Эксклюзивная песня из Playboi Carti набора',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/miss-the-rage.mp3',
            cover: 'music-covers/miss-the-rage-cover.jpg',
            fromSet: 'playboi-carti-set'
        },
        'acid-pink-background': {
            id: 'acid-pink-background',
            name: 'Кислотно-розовый фон',
            price: 0,
            description: 'Эксклюзивный фон из Playboi Carti набора',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #ff00ff 0%, #ff0066 100%)',
            fromSet: 'playboi-carti-set'
        },
        // ЗВУКИ
        'standard-sound': {
            id: 'standard-sound',
            name: 'Стандартный звук',
            price: 0,
            description: 'Классический звук клика',
            unlocked: true,
            equipped: true,
            type: 'sound',
            sound: 'sounds/coin-click.mp3'
        },
        'new-sound': {
            id: 'new-sound',
            name: 'Клик NEW',
            price: 7,
            description: 'Современный звук клика',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/click-new.mp3'
        },
        'cough-sound': {
            id: 'cough-sound',
            name: 'Кашель',
            price: 20,
            description: 'Звук кашля при клике',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/cashell.mp3'
        },
        'demonic-click-sound': {
            id: 'demonic-click-sound',
            name: 'Демонический клик',
            price: 0,
            description: 'Эксклюзивный звук из набора "Злой GRIDCHIN"',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/demonic-click.mp3',
            fromSet: 'angry-gridchin-set'
        },
        'groan-sound': {
            id: 'groan-sound',
            name: 'Стон',
            price: 10,
            description: 'Для тех кто любит острые ощущения',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/groan.mp3',
            gemPrice: true
        },
        'ye-sound': {
            id: 'ye-sound',
            name: 'ъэ',
            price: 500000,
            description: 'Звук ъэ при клике',
            unlocked: false,
            equipped: false,
            type: 'sound',
            sound: 'sounds/ye-click.mp3'
        },
        // ФОНЫ
        'default-background': {
            id: 'default-background',
            name: 'Стандартный фон',
            price: 0,
            description: 'Тёмный градиентный фон',
            unlocked: true,
            equipped: true,
            type: 'background',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
        },
        'red-background': {
            id: 'red-background',
            name: 'Красный',
            price: 15000,
            description: 'Яркий красный фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)'
        },
        'orange-background': {
            id: 'orange-background',
            name: 'Оранжевый',
            price: 15000,
            description: 'Тёплый оранжевый фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #ea580c 0%, #9a3412 100%)'
        },
        'yellow-background': {
            id: 'yellow-background',
            name: 'Жёлтый',
            price: 15000,
            description: 'Солнечный жёлтый фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #ca8a04 0%, #854d0e 100%)'
        },
        'green-background': {
            id: 'green-background',
            name: 'Зелёный',
            price: 15000,
            description: 'Свежий зелёный фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #16a34a 0%, #166534 100%)'
        },
        'lightblue-background': {
            id: 'lightblue-background',
            name: 'Голубой',
            price: 15000,
            description: 'Лёгкий голубой фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
        },
        'blue-background': {
            id: 'blue-background',
            name: 'Синий',
            price: 15000,
            description: 'Глубокий синий фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)'
        },
        'purple-background': {
            id: 'purple-background',
            name: 'Фиолетовый',
            price: 15000,
            description: 'Таинственный фиолетовый фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)'
        },
        'black-background': {
            id: 'black-background',
            name: 'Чёрный',
            price: 15000,
            description: 'Чистый чёрный фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #000000 0%, #1c1917 100%)'
        },
        'white-background': {
            id: 'white-background',
            name: 'Белый',
            price: 15000,
            description: 'Чистый белый фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)'
        },
        'gray-background': {
            id: 'gray-background',
            name: 'Серый',
            price: 25000,
            description: 'Серый градиентный фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #6b7280 0%, #374151 100%)'
        },
        'red-purple-gradient-background': {
            id: 'red-purple-gradient-background',
            name: 'Красно-фиолетовый градиент',
            price: 5,
            description: 'Красивый градиентный фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #dc2626 0%, #7c3aed 100%)',
            gemPrice: true
        },
        'burgundy-background': {
            id: 'burgundy-background',
            name: 'Бордовый фон',
            price: 0,
            description: 'Эксклюзивный фон из набора "Злой GRIDCHIN"',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #800000 0%, #4a0000 100%)',
            fromSet: 'angry-gridchin-set'
        },
        'dark-purple-background': {
            id: 'dark-purple-background',
            name: 'Тёмно-фиолетовый фон',
            price: 0,
            description: 'Эксклюзивный фон из Лохматого набора',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #2d1065 0%, #1a0939 100%)',
            fromSet: 'shaggy-set'
        },
        'brown-background': {
            id: 'brown-background',
            name: 'Коричневый',
            price: 15000,
            description: 'Тёплый коричневый фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #92400e 0%, #7c2d12 100%)'
        },
        'pink-background': {
            id: 'pink-background',
            name: 'Розовый',
            price: 25000,
            description: 'Нежный розовый фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #db2777 0%, #be185d 100%)'
        },
        'gray-white-gradient-background': {
            id: 'gray-white-gradient-background',
            name: 'Серо-белый градиент',
            price: 5,
            description: 'Элегантный градиентный фон',
            unlocked: false,
            equipped: false,
            type: 'background',
            background: 'linear-gradient(135deg, #d1d5db 0%, #ffffff 100%)',
            gemPrice: true
        },
        // МУЗЫКА
        'no-music': {
            id: 'no-music',
            name: 'Без музыки',
            price: 0,
            description: 'Музыка отключена',
            unlocked: true,
            equipped: true,
            type: 'music',
            music: null
        },
        // ПЕСНИ ГРИДЧИНА
        'leshka-loh-music': {
            id: 'leshka-loh-music',
            name: 'Лёшка лох',
            artist: 'ЕБАНЬКО',
            price: 5,
            description: 'Песня Гридчина',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/leshka-loh.mp3',
            cover: 'music-covers/leshka-loh-cover.jpg',
            gemPrice: true,
            category: 'gridchin'
        },
        'island-music': {
            id: 'island-music',
            name: 'Остров',
            artist: 'MY',
            price: 5,
            description: 'Песня Гридчина',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/island.mp3',
            cover: 'music-covers/island-cover.jpg',
            gemPrice: true,
            category: 'gridchin'
        },
        'cute-cat-dansing-music': {
            id: 'cute-cat-dansing-music',
            name: 'Cute Cat Dancing',
            artist: 'aaron smith',
            price: 5,
            description: 'Песня Гридчина',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/cute-cat-dansing.mp3',
            cover: 'music-covers/cute-cat-dancing-cover.jpg',
            gemPrice: true,
            category: 'gridchin'
        },
        // ПЕСНИ МАРЧЕНКО
        'heritage-music': {
            id: 'heritage-music',
            name: 'Наследство',
            artist: 'Icegergert',
            price: 5,
            description: 'Песня Марченко',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/heritage.mp3',
            cover: 'music-covers/heritage-cover.jpg',
            gemPrice: true,
            category: 'marchenko'
        },
        'bank-music': {
            id: 'bank-music',
            name: 'Банк',
            artist: 'Zivert, Icegergert',
            price: 5,
            description: 'Песня Марченко',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/bank.mp3',
            cover: 'music-covers/bank-cover.jpg',
            gemPrice: true,
            category: 'marchenko'
        },
        'nobody-music': {
            id: 'nobody-music',
            name: 'Nobody',
            artist: 'Icegergert, Big Baby Tape',
            price: 5,
            description: 'Песня Марченко',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/nobody.mp3',
            cover: 'music-covers/nobody-cover.jpg',
            gemPrice: true,
            category: 'marchenko'
        },
        // ПЕСНИ ИЗ НАБОРОВ
        'murder-she-wrote-music': {
            id: 'murder-she-wrote-music',
            name: 'Murder She Wrote',
            artist: 'Tay-K',
            price: 0,
            description: 'Эксклюзивная песня из Музыкального набора',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/murder-she-wrote.mp3',
            cover: 'music-covers/murder-she-wrote-cover.jpg',
            gemPrice: true,
            fromSet: 'music-set'
        },
        'for-fun-music': {
            id: 'for-fun-music',
            name: 'FOR FUN',
            artist: 'Lil Uzi Vert',
            price: 0,
            description: 'Эксклюзивная песня из Лохматого набора',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/for-fun.mp3',
            cover: 'music-covers/for-fun-cover.jpg',
            fromSet: 'shaggy-set'
        },
        'i-dont-think-they-love-me-music': {
            id: 'i-dont-think-they-love-me-music',
            name: 'I Don\'t Think They Love Me',
            artist: 'Chief Keef',
            price: 0,
            description: 'Эксклюзивная песня из Лохматого набора',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/i-dont-think-they-love-me.mp3',
            cover: 'music-covers/i-dont-think-they-love-me-cover.jpg',
            fromSet: 'shaggy-set'
        },
        'c4-music': {
            id: 'c4-music',
            name: 'C4',
            artist: 'Веля',
            price: 0,
            description: 'Эксклюзивная песня из Standoff 2 набора',
            unlocked: false,
            equipped: false,
            type: 'music',
            music: 'music/c4.mp3',
            cover: 'music-covers/c4-cover.jpg',
            fromSet: 'standoff2-set'
        }
    };

    // Обновленные пороги для прогрессивных скинов с новыми значениями
    static progressiveSkinThresholds = [
        1000, 2500, 5000, 7500, 10000, 15000, 25000, 50000, 
        75000, 100000, 150000, 250000, 
        375000, 500000, 600000, 
        800000, 1000000, 
        1500000, 2000000, 
        3000000, 5000000, 7500000, 10000000, 
        17500000, 25000000, 50000000, 70000000, 100000000,
        120000000, 150000000, 170000000, 200000000, 500000000, 750000000, 1000000000
    ];

    static musicPlayer = null;
    static animationFrameId = null;
    static isAnimating = false;
    static gifRestartInterval = null;

    static init() {
        this.loadSkins();
        this.render();
        this.updateCoinSkin();
        this.loadCurrentSound();
        this.applyBackground();
        this.initMusicPlayer();
        this.startAnimationLoop();
    }

    static startAnimationLoop() {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        if (this.gifRestartInterval) {
            clearInterval(this.gifRestartInterval);
        }
        
        // Для GIF анимации используем интервал
        this.gifRestartInterval = setInterval(() => {
            this.updateGifAnimation();
        }, 1000); // Перезапуск каждую секунду
        
        // Для других анимаций используем requestAnimationFrame
        const animate = (timestamp) => {
            this.updateOtherAnimations(timestamp);
            this.animationFrameId = requestAnimationFrame(animate);
        };
        
        this.animationFrameId = requestAnimationFrame(animate);
    }

    static updateGifAnimation() {
        const coin = document.getElementById('coin');
        if (!coin) return;
        
        const equippedSkin = this.getEquippedCoinSkin();
        
        if (equippedSkin.id === 'skin-67' && equippedSkin.isGif) {
            // Перезагружаем GIF для создания эффекта перезапуска
            coin.src = '';
            setTimeout(() => {
                coin.src = equippedSkin.gifSrc;
            }, 50);
        }
    }

    static updateOtherAnimations(timestamp) {
        // Здесь можно добавить другие анимации в будущем
    }

    static initMusicPlayer() {
        this.musicPlayer = document.getElementById('backgroundMusic') || this.createMusicPlayer();
        this.loadCurrentMusic();
    }

    static createMusicPlayer() {
        const audio = document.createElement('audio');
        audio.id = 'backgroundMusic';
        audio.loop = true;
        audio.volume = 0.5;
        audio.style.display = 'none';
        document.body.appendChild(audio);
        return audio;
    }

    static loadSkins() {
        const saved = localStorage.getItem('gridchinSkins');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                
                for (const id in data) {
                    if (this.skins[id]) {
                        this.skins[id].unlocked = data[id].unlocked !== undefined ? data[id].unlocked : this.skins[id].unlocked;
                        this.skins[id].equipped = data[id].equipped !== undefined ? data[id].equipped : this.skins[id].equipped;
                    }
                }
            } catch (e) {
                console.error('Ошибка при загрузке скинов:', e);
            }
        }
    }

    static saveSkins() {
        const data = {};
        for (const id in this.skins) {
            data[id] = {
                unlocked: this.skins[id].unlocked,
                equipped: this.skins[id].equipped
            };
        }
        localStorage.setItem('gridchinSkins', JSON.stringify(data));
    }

    static render() {
        const content = document.getElementById('skinsContent');
        if (!content) return;

        content.innerHTML = `
            <div class="skins-container">
                <div class="skins-tabs">
                    <button class="tab-btn active" data-tab="coin-skins">Скины монеты</button>
                    <button class="tab-btn" data-tab="sound-skins">Звуки клика</button>
                    <button class="tab-btn" data-tab="background-skins">Фоны</button>
                    <button class="tab-btn" data-tab="sets-skins">Наборы</button>
                    <button class="tab-btn" data-tab="music-skins">Музыка</button>
                </div>
                
                <div class="tab-content active" id="coin-skinsTab">
                    <div class="current-skin">
                        <h3>Текущий скин</h3>
                        <div class="current-skin-preview">
                            <img src="${this.getCurrentCoinSkinImage()}" alt="Текущий скин" class="skin-preview-img">
                            <div class="current-skin-info">
                                <div class="skin-name">${this.getEquippedCoinSkin().name}</div>
                                <div class="skin-description">${this.getEquippedCoinSkin().description}</div>
                                ${this.getEquippedCoinSkin().id === 'standard' ? 
                                    `<div class="skin-progress-info">Текущий уровень: ${this.getCurrentProgressiveSkinLevel()}</div>` : ''}
                            </div>
                        </div>
                    </div>
                    
                    <div class="available-skins">
                        <h3>Доступные скины</h3>
                        
                        <!-- Обычные скины -->
                        <div class="skin-subgroup">
                            <h4 class="subgroup-title">🎨 Обычные скины</h4>
                            <p class="subgroup-description">Доступны для покупки отдельно</p>
                            <div class="skin-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'coin' && 
                                            !skin.fromSet && 
                                            !skin.fromPass && 
                                            skin.price > 0 && 
                                            skin.id !== 'standard')
                                    .map(skin => this.renderSkinItem(skin))
                                    .join('')}
                            </div>
                        </div>
                        
                        <!-- Скины из наборов -->
                        <div class="skin-subgroup">
                            <h4 class="subgroup-title">🎁 Скины из наборов</h4>
                            <p class="subgroup-description">Разблокируются при покупке наборов</p>
                            <div class="skin-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'coin' && skin.fromSet)
                                    .map(skin => this.renderSkinItem(skin))
                                    .join('')}
                            </div>
                        </div>
                        
                        <!-- Скины из Pass -->
                        <div class="skin-subgroup">
                            <h4 class="subgroup-title">👑 Скины из GRIDCHIN Pass</h4>
                            <p class="subgroup-description">Эксклюзивные скины из системы Pass</p>
                            <div class="skin-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'coin' && skin.fromPass)
                                    .map(skin => this.renderSkinItem(skin))
                                    .join('')}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="tab-content" id="sound-skinsTab">
                    <div class="current-sound">
                        <h3>Текущий звук</h3>
                        <div class="current-sound-preview">
                            <div class="sound-icon">🔊</div>
                            <div class="current-sound-info">
                                <div class="sound-name">${this.getEquippedSoundSkin().name}</div>
                                <div class="sound-description">${this.getEquippedSoundSkin().description}</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="available-sounds">
                        <h3>Доступные звуки</h3>
                        
                        <!-- Обычные звуки -->
                        <div class="sound-subgroup">
                            <h4 class="subgroup-title">🔊 Обычные звуки</h4>
                            <p class="subgroup-description">Доступны для покупки отдельно</p>
                            <div class="sound-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'sound' && 
                                            !skin.fromSet && 
                                            skin.price > 0 && 
                                            skin.id !== 'standard-sound')
                                    .map(skin => this.renderSkinItem(skin))
                                    .join('')}
                            </div>
                        </div>
                        
                        <!-- Звуки из наборов -->
                        <div class="sound-subgroup">
                            <h4 class="subgroup-title">🎁 Звуки из наборов</h4>
                            <p class="subgroup-description">Разблокируются при покупке наборов</p>
                            <div class="sound-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'sound' && skin.fromSet)
                                    .map(skin => this.renderSkinItem(skin))
                                    .join('')}
                            </div>
                        </div>
                        
                        <!-- Бесплатные звуки -->
                        <div class="sound-subgroup">
                            <h4 class="subgroup-title">🎵 Бесплатные звуки</h4>
                            <div class="sound-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'sound' && 
                                            skin.price === 0)
                                    .map(skin => this.renderSkinItem(skin))
                                    .join('')}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="tab-content" id="background-skinsTab">
                    <div class="current-background">
                        <h3>Текущий фон</h3>
                        <div class="current-background-preview" style="background: ${this.getEquippedBackgroundSkin().background}">
                            <div class="background-name">${this.getEquippedBackgroundSkin().name}</div>
                        </div>
                        <div class="current-background-info">
                            <div class="background-description">${this.getEquippedBackgroundSkin().description}</div>
                        </div>
                    </div>
                    
                    <div class="available-backgrounds">
                        <h3>Доступные фоны</h3>
                        
                        <!-- Обычные фоны -->
                        <div class="background-subgroup">
                            <h4 class="subgroup-title">🎨 Обычные фоны</h4>
                            <p class="subgroup-description">Доступны для покупки отдельно</p>
                            <div class="background-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'background' && 
                                            !skin.fromSet && 
                                            skin.price > 0 && 
                                            skin.id !== 'default-background')
                                    .map(skin => this.renderBackgroundItem(skin))
                                    .join('')}
                            </div>
                        </div>
                        
                        <!-- Фоны из наборов -->
                        <div class="background-subgroup">
                            <h4 class="subgroup-title">🎁 Фоны из наборов</h4>
                            <p class="subgroup-description">Разблокируются при покупке наборов</p>
                            <div class="background-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'background' && skin.fromSet)
                                    .map(skin => this.renderBackgroundItem(skin))
                                    .join('')}
                            </div>
                        </div>
                        
                        <!-- Бесплатные фоны -->
                        <div class="background-subgroup">
                            <h4 class="subgroup-title">🎨 Бесплатные фоны</h4>
                            <div class="background-subgroup-content">
                                ${Object.values(this.skins)
                                    .filter(skin => skin.type === 'background' && 
                                            skin.price === 0)
                                    .map(skin => this.renderBackgroundItem(skin))
                                    .join('')}
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="tab-content" id="sets-skinsTab">
                <div class="available-sets">
                    <h3>Наборы кастомизации</h3>
                    <div class="sets-info">
                        <p>💡 <strong>Наборы</strong> - включают несколько предметов по выгодной цене</p>
                        <p>💡 После покупки набора все предметы становятся доступны отдельно</p>
                        <p>💡 Применить набор можно нажав кнопку "Применить набор"</p>
                        <p>💡 <strong>Эксклюзивные наборы 1 сезона</strong> доступны только сейчас!</p>
                    </div>
                    
                    <!-- Эксклюзивные наборы 1 сезона -->
                    <div class="sets-subgroup">
                        <h4 class="subgroup-title">👑 ЭКСКЛЮЗИВ 1 СЕЗОНА</h4>
                        <p class="subgroup-description">Ограниченное время!</p>
                        <!-- Playboi Carti набор -->
                        <div class="set-item exclusive-set">
                            ${this.renderSetItem(this.skins['playboi-carti-set'])}
                        </div>
                        
                        <!-- ЛОХМАТЫЙ НАБОР -->
                        <div class="set-item exclusive-set">
                            ${this.renderSetItem(this.skins['shaggy-set'])}
                        </div>
                    </div>
                    
                    <!-- Обычные наборы -->
                    <div class="sets-subgroup">
                        <h4 class="subgroup-title">🎁 Постоянные наборы</h4>
                        <!-- STANDOFF 2 НАБОР -->
                        <div class="set-item">
                            ${this.renderSetItem(this.skins['standoff2-set'])}
                        </div>
                        
                        <!-- МУЗЫКАЛЬНЫЙ НАБОР -->
                        <div class="set-item">
                            ${this.renderSetItem(this.skins['music-set'])}
                        </div>
                        
                        <!-- Старый набор -->
                        <div class="set-item">
                            ${this.renderSetItem(this.skins['angry-gridchin-set'])}
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="tab-content" id="music-skinsTab">
                <div class="current-music">
                    <h3>Текущая музыка</h3>
                    <div class="current-music-preview">
                        <div class="music-cover-preview square-cover">
                            ${this.getEquippedMusicSkin().cover ? 
                                `<img src="${this.getEquippedMusicSkin().cover}" alt="${this.getEquippedMusicSkin().name}" class="music-cover-img" onerror="this.style.display='none'; this.parentElement.innerHTML='🎵';">` :
                                `<div class="music-icon">🎵</div>`
                            }
                        </div>
                        <div class="current-music-info">
                            <div class="music-name">${this.getEquippedMusicSkin().name}</div>
                            ${this.getEquippedMusicSkin().artist ? 
                                `<div class="music-artist">${this.getEquippedMusicSkin().artist}</div>` : ''}
                            <div class="music-description">${this.getEquippedMusicSkin().description}</div>
                        </div>
                    </div>
                </div>
                
                <!-- Музыка из наборов -->
                <div class="music-subgroup">
                    <h4 class="subgroup-title">🎁 Музыка из наборов</h4>
                    <p class="subgroup-description">Разблокируются при покупке наборов</p>
                    <div class="music-subgroup-content">
                        ${Object.values(this.skins)
                            .filter(skin => skin.type === 'music' && skin.fromSet)
                            .map(skin => this.renderMusicItem(skin))
                            .join('')}
                    </div>
                </div>
                
                <!-- Песни Гридчина -->
                <div class="music-subgroup">
                    <h4 class="subgroup-title">🎵 Песни Гридчина</h4>
                    <div class="music-subgroup-content">
                        ${Object.values(this.skins)
                            .filter(skin => skin.type === 'music' && skin.category === 'gridchin')
                            .map(skin => this.renderMusicItem(skin))
                            .join('')}
                    </div>
                </div>
                
                <!-- Песни Марченко -->
                <div class="music-subgroup">
                    <h4 class="subgroup-title">🎵 Песни Марченко</h4>
                    <div class="music-subgroup-content">
                        ${Object.values(this.skins)
                            .filter(skin => skin.type === 'music' && skin.category === 'marchenko')
                            .map(skin => this.renderMusicItem(skin))
                            .join('')}
                    </div>
                </div>
                
                <!-- Playboi Carti песни -->
                <div class="music-subgroup">
                    <h4 class="subgroup-title">🎵 Playboi Carti</h4>
                    <div class="music-subgroup-content">
                        ${Object.values(this.skins)
                            .filter(skin => skin.type === 'music' && 
                                   (skin.id === 'evil-jordan-music' || skin.id === 'miss-the-rage-music'))
                            .map(skin => this.renderMusicItem(skin))
                            .join('')}
                    </div>
                </div>
                
                <div class="music-info">
                    <p>💡 <strong>Музыка</strong> - играет фоном в игре на повторении</p>
                    <p>💡 Можно выбрать "Без музыки" для отключения</p>
                    <p>💡 Громкость музыки регулируется автоматически при появлении звуков</p>
                </div>
            </div>
            
            <div class="skins-info">
                <p>💡 <strong>Прогрессивный скин</strong> - автоматически меняется при достижении определенного количества коинов</p>
                <p>💡 <strong>Звуки клика</strong> - покупаются за гемы или коины</p>
                <p>💡 <strong>Эксклюзивные наборы 1 сезона</strong> - доступны только в течение ограниченного времени!</p>
            </div>
        </div>
    `;

        this.setupSkinsTabs();
        this.addSkinsStyles();
        this.setupSkinButtons();
        this.setupSetButtons();
        this.setupMusicButtons();
    }

    static renderBackgroundItem(skin) {
        const isOwned = skin.price === 0 ? true : skin.unlocked;
        const isEquipped = skin.equipped;
        const priceLabel = skin.gemPrice ? `${skin.price} 💎` : `${window.game.formatNumber(skin.price)}`;
        const ownedLabel = skin.price === 0 ? 'По умолчанию' : 'Владеете';
        
        return `
            <div class="background-item ${isOwned ? 'owned' : 'locked'} ${isEquipped ? 'equipped' : ''}">
                <div class="background-preview" style="background: ${skin.background}">
                    ${isEquipped ? '<div class="equipped-badge">✓</div>' : ''}
                </div>
                <div class="background-details">
                    <div class="background-header">
                        <div class="background-name">${skin.name}</div>
                        ${!isOwned ? 
                            `<div class="background-price">${priceLabel}</div>` : 
                            `<div class="background-owned">✓ ${ownedLabel}</div>`
                        }
                    </div>
                    <div class="background-description">${skin.description}</div>
                    <div class="background-actions">
                        ${!isOwned ? 
                            `<button class="background-buy-btn" data-skin-id="${skin.id}">
                                Купить
                            </button>` :
                            (isEquipped ? 
                                `<button class="background-equipped-btn" disabled>Активен</button>` :
                                `<button class="background-equip-btn" data-skin-id="${skin.id}">
                                    Применить
                                </button>`
                            )
                        }
                    </div>
                </div>
            </div>
        `;
    }

    static setupSkinsTabs() {
        const tabBtns = document.querySelectorAll('.skins-tabs .tab-btn');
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
        
        const closeBtn = document.querySelector('#skinsModal .close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                document.getElementById('skinsModal').style.display = 'none';
            });
        }
    }

    static setupSkinButtons() {
        setTimeout(() => {
            document.querySelectorAll('.skin-buy-btn:not(.disabled)').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const skinId = e.target.getAttribute('data-skin-id');
                    if (skinId) {
                        this.buySkin(skinId);
                    }
                });
            });

            document.querySelectorAll('.skin-equip-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const skinId = e.target.getAttribute('data-skin-id');
                    if (skinId) {
                        this.equipSkin(skinId);
                    }
                });
            });

            document.querySelectorAll('.background-buy-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const skinId = e.target.getAttribute('data-skin-id');
                    if (skinId) {
                        this.buySkin(skinId);
                    }
                });
            });

            document.querySelectorAll('.background-equip-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const skinId = e.target.getAttribute('data-skin-id');
                    if (skinId) {
                        this.equipSkin(skinId);
                    }
                });
            });
        }, 100);
    }

    static setupSetButtons() {
        setTimeout(() => {
            document.querySelectorAll('.set-buy-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const setId = e.target.getAttribute('data-set-id');
                    if (setId) {
                        this.buySet(setId);
                    }
                });
            });

            document.querySelectorAll('.set-equip-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const setId = e.target.getAttribute('data-set-id');
                    if (setId) {
                        this.equipSet(setId);
                    }
                });
            });
        }, 100);
    }

    static setupMusicButtons() {
        setTimeout(() => {
            document.querySelectorAll('.music-buy-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const musicId = e.target.getAttribute('data-music-id');
                    if (musicId) {
                        this.buySkin(musicId);
                    }
                });
            });

            document.querySelectorAll('.music-equip-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const musicId = e.target.getAttribute('data-music-id');
                    if (musicId) {
                        this.equipSkin(musicId);
                    }
                });
            });
        }, 100);
    }

    static renderSkinItem(skin) {
        const currency = (skin.gemPrice || skin.type === 'sound' || skin.type === 'music') ? 'gems' : 'coins';
        const canAfford = window.game[currency] >= skin.price;
        const isOwned = skin.price === 0 ? true : skin.unlocked;
        const isEquipped = skin.equipped;
        const priceLabel = (skin.gemPrice || skin.type === 'sound' || skin.type === 'music') ? 
            `${skin.price} 💎` : `${window.game.formatNumber(skin.price)}`;
        const ownedLabel = skin.price === 0 ? 'По умолчанию' : 'Владеете';
        const isExclusive = skin.id === 'just-marchenko' || skin.id === 'new-year-gridchin';
        const isFromSet = skin.fromSet;
        const isFromPass = skin.fromPass;
        
        return `
            <div class="skin-item ${isOwned ? 'owned' : 'locked'} ${isEquipped ? 'equipped' : ''} ${isExclusive ? 'exclusive' : ''} ${isFromSet ? 'from-set' : ''} ${isFromPass ? 'from-pass' : ''}">
                <div class="skin-preview">
                    ${skin.type === 'sound' ? 
                        `<div class="sound-icon">🔊</div>` :
                        `<img src="${this.getSkinImage(skin)}" alt="${skin.name}" class="skin-img ${skin.isAnimated ? 'animated-skin' : ''} ${skin.isGif ? 'gif-skin' : ''}">`
                    }
                    ${isExclusive && !isOwned ? '<div class="exclusive-badge">PASS</div>' : ''}
                    ${isFromSet && !isOwned ? '<div class="set-badge-small">НАБОР</div>' : ''}
                    ${isFromPass && !isOwned ? '<div class="pass-badge-small">PASS</div>' : ''}
                </div>
                <div class="skin-details">
                    <div class="skin-header">
                        <div class="skin-name">${skin.name}</div>
                        ${!isOwned ? 
                            `<div class="skin-price">${priceLabel}</div>` : 
                            `<div class="skin-owned">✓ ${ownedLabel}</div>`
                        }
                    </div>
                    <div class="skin-description">${skin.description}</div>
                    <div class="skin-actions">
                        ${!isOwned ? 
                            (isExclusive || isFromPass ? 
                                `<button class="skin-exclusive-btn" disabled>
                                    GRIDCHIN Pass
                                </button>` :
                                (isFromSet ?
                                    `<button class="skin-set-btn" disabled>
                                        В наборе
                                    </button>` :
                                    `<button class="skin-buy-btn ${canAfford ? '' : 'disabled'}" 
                                             data-skin-id="${skin.id}"
                                             ${canAfford ? '' : 'disabled'}>
                                        Купить
                                    </button>`
                                )
                            ) : 
                            (isEquipped ? 
                                `<button class="skin-equipped-btn" disabled>Надет</button>` :
                                `<button class="skin-equip-btn" data-skin-id="${skin.id}">
                                    Надеть
                                </button>`
                            )
                        }
                    </div>
                </div>
            </div>
        `;
    }

    static renderSetItem(set) {
        const isOwned = set.unlocked;
        const isEquipped = set.equipped;
        const originalPrice = set.originalPrice || set.price * 2;
        const discountPercent = Math.round((1 - set.price / originalPrice) * 100);
        const isExclusive = set.exclusive;
        
        let itemsHTML = '';
        if (set.items) {
            itemsHTML = '<div class="set-items-grid">';
            for (const [type, itemId] of Object.entries(set.items)) {
                const item = this.skins[itemId];
                if (item) {
                    let icon = '🎨';
                    let itemType = 'Скин';
                    
                    if (item.type === 'sound') {
                        icon = '🔊';
                        itemType = 'Звук';
                    } else if (item.type === 'music') {
                        icon = '🎵';
                        itemType = 'Музыка';
                    } else if (item.type === 'background') {
                        icon = '🖼️';
                        itemType = 'Фон';
                    }
                    
                    itemsHTML += `
                        <div class="set-item-preview">
                            <span class="set-item-icon">${icon}</span>
                            <div class="set-item-name">${item.name}</div>
                            <div class="set-item-type">${itemType}</div>
                        </div>
                    `;
                }
            }
            itemsHTML += '</div>';
        }
        
        let exclusiveBanner = '';
        if (isExclusive) {
            exclusiveBanner = `<div class="set-exclusive-banner">ЭКСКЛЮЗИВ ${set.season || ''} СЕЗОНА</div>`;
        }
        
        const benefitsHTML = isExclusive ? `
            <div class="set-benefits">
                <h4>🎁 Преимущества набора:</h4>
                <ul>
                    <li>Доступ к эксклюзивным предметам</li>
                    <li>Экономия ${discountPercent}% по сравнению с покупкой по отдельности</li>
                    <li>Тематическая коллекция предметов</li>
                    <li>Доступ только в течение сезона</li>
                </ul>
            </div>
        ` : `
            <div class="set-benefits">
                <h4>🎁 Преимущества набора:</h4>
                <ul>
                    <li>Экономия ${discountPercent}% по сравнению с покупкой по отдельности</li>
                    <li>Полная тематическая коллекция</li>
                    <li>Автоматическая разблокировка всех предметов</li>
                </ul>
            </div>
        `;
        
        return `
            <div class="set-preview ${isExclusive ? 'exclusive-set' : ''}">
                ${exclusiveBanner}
                <div class="set-preview-header">
                    <span class="set-icon">${isExclusive ? '👑' : '🎁'}</span>
                    <div>
                        <h3 class="set-title">${set.name}</h3>
                        <p class="set-description">${set.description}</p>
                    </div>
                </div>
                
                ${itemsHTML}
                
                ${benefitsHTML}
                
                <div class="set-savings">
                    <p class="set-savings-text">💰 Экономия ${discountPercent}% по сравнению с покупкой по отдельности!</p>
                </div>
                
                <div class="set-price-container">
                    ${!isOwned ? `
                        <span class="set-original-price">${originalPrice} 💎</span>
                        <span class="set-current-price">${set.price} 💎</span>
                        <span class="set-discount-badge">-${discountPercent}%</span>
                    ` : `
                        <span class="set-current-price" style="color: #10b981;">✓ Разблокирован</span>
                    `}
                </div>
                
                <div class="set-actions">
                    ${!isOwned ? 
                        `<button class="set-buy-btn" data-set-id="${set.id}">
                            🛒 Купить набор за ${set.price} 💎
                        </button>` :
                        (isEquipped ? 
                            `<button class="set-equipped-btn" disabled>
                                ✅ Набор применён
                            </button>` :
                            `<button class="set-equip-btn" data-set-id="${set.id}">
                                ⚡ Применить набор
                            </button>`
                        )
                    }
                </div>
            </div>
        `;
    }

    static renderMusicItem(music) {
        const isOwned = music.price === 0 ? true : music.unlocked;
        const isEquipped = music.equipped;
        const priceLabel = music.gemPrice ? `${music.price} 💎` : `${window.game.formatNumber(music.price)}`;
        const ownedLabel = music.price === 0 ? 'По умолчанию' : 'Владеете';
        
        return `
            <div class="music-item ${isOwned ? 'owned' : 'locked'} ${isEquipped ? 'equipped' : ''}">
                <div class="music-preview">
                    <div class="music-cover square-cover">
                        ${music.cover ? 
                            `<img src="${music.cover}" alt="${music.name}" class="music-cover-img" onerror="this.style.display='none'; this.parentElement.innerHTML='🎵';">` :
                            `<div class="music-icon">🎵</div>`
                        }
                    </div>
                </div>
                <div class="music-details">
                    <div class="music-header">
                        <div class="music-name-artist">
                            <div class="music-name">${music.name}</div>
                            ${music.artist ? `<div class="music-artist">${music.artist}</div>` : ''}
                        </div>
                        ${!isOwned ? 
                            `<div class="music-price">${priceLabel}</div>` : 
                            `<div class="music-owned">✓ ${ownedLabel}</div>`
                        }
                    </div>
                    <div class="music-description">${music.description}</div>
                    <div class="music-actions">
                        ${!isOwned ? 
                            `<button class="music-buy-btn" data-music-id="${music.id}">
                                Купить
                            </button>` :
                            (isEquipped ? 
                                `<button class="music-equipped-btn" disabled>Играет</button>` :
                                `<button class="music-equip-btn" data-music-id="${music.id}">
                                    Включить
                                </button>`
                            )
                        }
                    </div>
                </div>
            </div>
        `;
    }

    static buySkin(skinId) {
        const skin = this.skins[skinId];
        if (!skin) {
            console.error('Скин не найден:', skinId);
            return;
        }
        
        if (skinId === 'just-marchenko' || skinId === 'new-year-gridchin') {
            this.showNotification('🔒', 'Этот скин доступен только через GRIDCHIN Pass!');
            return;
        }
        
        if (skin.fromSet) {
            const set = this.skins[skin.fromSet];
            if (set && !set.unlocked) {
                this.showNotification('🔒', 'Этот предмет доступен только в наборе!');
                return;
            }
        }
        
        const currency = (skin.gemPrice || skin.type === 'sound' || skin.type === 'music') ? 'gems' : 'coins';
        const price = skin.price;
        
        if (window.game[currency] >= price) {
            window.game[currency] -= price;
            skin.unlocked = true;
            
            if (skin.type !== 'background' && skin.type !== 'music') {
                this.equipSkin(skinId);
            }
            
            this.saveSkins();
            window.game.updateUI();
            window.game.saveGame();
            
            if (skin.type === 'coin' && window.GridchinPass && typeof window.GridchinPass.onSkinPurchase === 'function') {
                window.GridchinPass.onSkinPurchase();
            }
            
            this.render();
            
            let typeName = '';
            switch(skin.type) {
                case 'sound': typeName = 'Звук'; break;
                case 'background': typeName = 'Фон'; break;
                case 'music': typeName = 'Музыка'; break;
                case 'coin': typeName = 'Скин'; break;
                default: typeName = 'Предмет';
            }
            this.showNotification('🎨', `${typeName} "${skin.name}" куплен${skin.type !== 'background' && skin.type !== 'music' ? ' и надет' : ''}!`);
        } else {
            this.showNotification('❌', `Недостаточно ${currency === 'gems' ? 'гемов' : 'коинов'}!`);
        }
    }

    static buySet(setId) {
        const set = this.skins[setId];
        if (!set) {
            console.error('Набор не найден:', setId);
            return;
        }
        
        const price = set.price;
        
        if (window.game.gems >= price) {
            window.game.gems -= price;
            set.unlocked = true;
            
            if (set.items) {
                for (const [type, itemId] of Object.entries(set.items)) {
                    if (this.skins[itemId]) {
                        this.skins[itemId].unlocked = true;
                    }
                }
            }
            
            this.saveSkins();
            window.game.updateUI();
            window.game.saveGame();
            
            if (setId === 'angry-gridchin-set' && window.GridchinPass && typeof window.GridchinPass.onSetPurchase === 'function') {
                window.GridchinPass.onSetPurchase();
            }
            
            this.render();
            
            this.showNotification('🎁', `Набор "${set.name}" куплен! Все предметы разблокированы.`);
        } else {
            this.showNotification('❌', 'Недостаточно гемов!');
        }
    }

    static equipSet(setId) {
        const set = this.skins[setId];
        if (!set) {
            console.error('Набор не найден:', setId);
            return;
        }
        
        if (!set.unlocked) {
            this.showNotification('❌', 'Набор не разблокирован!');
            return;
        }
        
        if (set.items) {
            for (const [type, itemId] of Object.entries(set.items)) {
                if (this.skins[itemId]) {
                    this.equipSkin(itemId);
                }
            }
        }
        
        set.equipped = true;
        this.saveSkins();
        this.render();
        
        this.showNotification('🎁', `Набор "${set.name}" применён!`);
    }

    static equipSkin(skinId) {
        const skin = this.skins[skinId];
        if (!skin) {
            console.error('Скин не найден:', skinId);
            return;
        }
        
        if (skin.fromSet && !skin.unlocked) {
            const set = this.skins[skin.fromSet];
            if (set && !set.unlocked) {
                this.showNotification('🔒', 'Этот предмет доступен только в наборе!');
                return;
            }
        }
        
        if (skin.price > 0 && !skin.unlocked && !skin.fromSet) {
            this.showNotification('❌', 'Скин не разблокирован!');
            return;
        }
        
        if ((skinId === 'just-marchenko' || skinId === 'new-year-gridchin') && !skin.unlocked) {
            this.showNotification('🔒', 'Этот скин доступен только через GRIDCHIN Pass!');
            return;
        }
        
        for (const id in this.skins) {
            if (this.skins[id].type === skin.type) {
                this.skins[id].equipped = false;
            }
        }
        
        skin.equipped = true;
        
        if (skin.type === 'sound') {
            this.loadCurrentSound();
        } else if (skin.type === 'background') {
            this.applyBackground();
        } else if (skin.type === 'music') {
            this.loadCurrentMusic();
        } else {
            this.updateCoinSkin();
        }
        
        this.saveSkins();
        this.render();
        
        let typeName = '';
        switch(skin.type) {
            case 'sound': typeName = 'Звук'; break;
            case 'background': typeName = 'Фон'; break;
            case 'music': typeName = 'Музыка'; break;
            case 'coin': typeName = 'Скин'; break;
            default: typeName = 'Предмет';
        }
        
        this.showNotification('🎨', `${typeName} "${skin.name}" надет!`);
    }

    static loadCurrentSound() {
        const soundSkin = this.getEquippedSoundSkin();
        if (soundSkin && soundSkin.sound) {
            const audio = document.getElementById('clickSound');
            if (audio) {
                audio.src = soundSkin.sound;
                audio.load();
            }
        }
    }

    static loadCurrentMusic() {
        const musicSkin = this.getEquippedMusicSkin();
        if (musicSkin && this.musicPlayer) {
            if (musicSkin.music) {
                this.musicPlayer.src = musicSkin.music;
                this.musicPlayer.load();
                
                try {
                    this.musicPlayer.play().catch(e => {
                        console.log('Автовоспроизведение музыки заблокировано:', e);
                    });
                } catch (e) {
                    console.error('Ошибка воспроизведения музыки:', e);
                }
            } else {
                this.musicPlayer.pause();
                this.musicPlayer.currentTime = 0;
            }
        }
    }

    static applyBackground() {
        const backgroundSkin = this.getEquippedBackgroundSkin();
        if (backgroundSkin && backgroundSkin.background) {
            document.body.style.background = backgroundSkin.background;
            
            const isLightBackground = backgroundSkin.id === 'white-background' || 
                                     backgroundSkin.id === 'gray-white-gradient-background';
            const textColor = isLightBackground ? '#000000' : '#ffffff';
            const container = document.querySelector('.container');
            
            if (container) {
                container.style.color = textColor;
            }
        }
    }

    static getEquippedCoinSkin() {
        for (const id in this.skins) {
            const skin = this.skins[id];
            if (skin.type === 'coin' && skin.equipped) {
                return skin;
            }
        }
        return this.skins.standard;
    }

    static getEquippedSoundSkin() {
        for (const id in this.skins) {
            const skin = this.skins[id];
            if (skin.type === 'sound' && skin.equipped) {
                return skin;
            }
        }
        return this.skins['standard-sound'];
    }

    static getEquippedBackgroundSkin() {
        for (const id in this.skins) {
            const skin = this.skins[id];
            if (skin.type === 'background' && skin.equipped) {
                return skin;
            }
        }
        return this.skins['default-background'];
    }

    static getEquippedMusicSkin() {
        for (const id in this.skins) {
            const skin = this.skins[id];
            if (skin.type === 'music' && skin.equipped) {
                return skin;
            }
        }
        return this.skins['no-music'];
    }

    static getCurrentCoinSkinImage() {
        const equippedSkin = this.getEquippedCoinSkin();
        
        if (equippedSkin.id === 'standard' || equippedSkin.isProgressive) {
            const currentLevel = this.getCurrentProgressiveSkinLevel();
            return `images/coin-${currentLevel}.png`;
        } else if (equippedSkin.id === 'skin-67' && equippedSkin.isGif) {
            return equippedSkin.gifSrc;
        } else {
            return this.getSkinImageForId(equippedSkin.id);
        }
    }

    static getSkinImage(skin) {
        if (skin.id === 'standard' || skin.isProgressive) {
            const currentLevel = this.getCurrentProgressiveSkinLevel();
            return `images/coin-${currentLevel}.png`;
        } else if (skin.id === 'skin-67' && skin.isGif) {
            return skin.gifSrc;
        } else if (skin.type === 'coin') {
            return this.getSkinImageForId(skin.id);
        }
        return '';
    }

    static getSkinImageForId(skinId) {
        switch(skinId) {
            case 'bored':
                return 'images/skin-bored.png';
            case 'elephant':
                return 'images/skin-elephant.png';
            case 'just-marchenko':
                return 'images/skin-just-marchenko.png';
            case 'marchenko-old':
                return 'images/skin-marchenko-old.png';
            case 'marchenko-new':
                return 'images/skin-marchenko-new.png';
            case 'skin-67':
                return 'images/skin-67-animated.gif';
            case 'angry-gridchin-skin':
                return 'images/skin-angry-gridchin.png';
            case 'new-year-gridchin':
                return 'images/skin-new-year-gridchin.png';
            case 'music-set-skin':
                return 'images/skin-gridchin-headphones.png';
            case 'shaggy-skin':
                return 'images/skin-shaggy.png';
            case 'fashion-skin':
                return 'images/skin-fashion.png';
            case 'standoff2-player-skin':
                return 'images/skin-standoff2-player.png';
            case 'carti-supreme-skin':
                return 'images/skin-carti-supreme.png';
            case 'carti-skin':
                return 'images/skin-carti.png';
            default:
                return 'images/coin-default.png';
        }
    }

    static getCurrentProgressiveSkinLevel() {
        if (!window.game) return 'default';
        
        const coins = window.game.coins;
        const thresholds = this.progressiveSkinThresholds;
        
        let currentLevel = 'default';
        for (let i = thresholds.length - 1; i >= 0; i--) {
            if (coins >= thresholds[i]) {
                currentLevel = thresholds[i];
                break;
            }
        }
        
        return currentLevel;
    }

    static isProgressiveSkinActive() {
        const equippedSkin = this.getEquippedCoinSkin();
        return equippedSkin.id === 'standard' || equippedSkin.isProgressive;
    }

    static onGameUpdate() {
        if (this.isProgressiveSkinActive()) {
            this.updateCoinSkin();
            this.updateProgressiveSkinThresholds();
        }
    }

    static updateProgressiveSkinThresholds() {
        window.game.skinThresholds = this.progressiveSkinThresholds;
    }

    static updateCoinSkin() {
        const coin = document.getElementById('coin');
        if (!coin) return;
        
        const equippedSkin = this.getEquippedCoinSkin();
        
        if (equippedSkin.id === 'standard' || equippedSkin.isProgressive) {
            const currentLevel = this.getCurrentProgressiveSkinLevel();
            const newSrc = `images/coin-${currentLevel}.png`;
            
            const img = new Image();
            img.onload = () => {
                coin.src = newSrc;
                coin.style.borderRadius = '50%';
                coin.style.objectFit = 'cover';
                coin.style.border = 'none';
            };
            img.onerror = () => {
                coin.src = 'images/coin-default.png';
            };
            img.src = newSrc;
        } else if (equippedSkin.id === 'skin-67' && equippedSkin.isGif) {
            coin.src = equippedSkin.gifSrc;
            coin.style.borderRadius = '50%';
            coin.style.objectFit = 'cover';
            coin.style.border = '3px solid #8b5cf6';
            coin.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.5)';
            
            // Перезапускаем GIF анимацию
            this.restartGifAnimation();
        } else {
            const newSrc = this.getSkinImageForId(equippedSkin.id);
            
            const img = new Image();
            img.onload = () => {
                coin.src = newSrc;
                coin.style.borderRadius = '50%';
                coin.style.objectFit = 'cover';
                coin.style.border = '3px solid #fbbf24';
                coin.style.boxShadow = '0 0 20px rgba(251, 191, 36, 0.3)';
            };
            img.onerror = () => {
                coin.src = 'images/coin-default.png';
            };
            img.src = newSrc;
        }
    }

    static restartGifAnimation() {
        const coin = document.getElementById('coin');
        if (!coin) return;
        
        const equippedSkin = this.getEquippedCoinSkin();
        
        if (equippedSkin.id === 'skin-67' && equippedSkin.isGif) {
            // Техника перезагрузки GIF для перезапуска анимации
            const src = coin.src;
            coin.src = '';
            setTimeout(() => {
                coin.src = src;
            }, 50);
        }
    }

    static showNotification(icon, message) {
        const notification = document.createElement('div');
        notification.className = 'skin-notification notification';
        notification.innerHTML = `
            <div class="skin-notification-icon">${icon}</div>
            <div class="skin-notification-text">${message}</div>
        `;
        
        document.body.appendChild(notification);
        notification.style.bottom = '100px';
        notification.style.right = '20px';
        notification.style.border = '2px solid #8b5cf6';
        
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
        }, 2000);
    }

    static addSkinsStyles() {
        if (document.getElementById('skinsStyles')) return;

        const style = document.createElement('style');
        style.id = 'skinsStyles';
        style.textContent = `
            .skins-container {
                text-align: center;
            }
            
            .skins-tabs {
                display: grid;
                grid-template-columns: repeat(5, 1fr);
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 5px;
                margin-bottom: 20px;
                gap: 5px;
            }
            
            .skins-tabs .tab-btn {
                flex: 1;
                background: transparent;
                border: none;
                color: #94a3b8;
                padding: 8px 5px;
                border-radius: 12px;
                cursor: pointer;
                font-weight: 600;
                transition: all 0.3s ease;
                font-size: 0.85rem;
            }
            
            .skins-tabs .tab-btn.active {
                background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
                color: white;
            }
            
            .tab-content {
                display: none;
            }
            
            .tab-content.active {
                display: block;
            }
            
            .current-skin, .current-sound, .current-background, .current-music {
                margin-bottom: 25px;
            }
            
            .current-skin h3, .current-sound h3, .current-background h3, .current-music h3 {
                color: #fbbf24;
                margin-bottom: 15px;
                font-size: 1.2rem;
            }
            
            .current-music h3 {
                color: #8b5cf6;
            }
            
            .current-skin-preview {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 20px;
                display: flex;
                align-items: center;
                gap: 20px;
                border: 2px solid rgba(251, 191, 36, 0.3);
            }
            
            .current-sound-preview {
                background: rgba(59, 130, 246, 0.1);
                border-radius: 20px;
                padding: 20px;
                display: flex;
                align-items: center;
                gap: 20px;
                border: 2px solid rgba(59, 130, 246, 0.3);
            }
            
            .current-music-preview {
                background: rgba(139, 92, 246, 0.1);
                border-radius: 20px;
                padding: 20px;
                display: flex;
                align-items: center;
                gap: 20px;
                border: 2px solid rgba(139, 92, 246, 0.3);
            }
            
            .current-background-preview {
                border-radius: 20px;
                padding: 40px 20px;
                margin-bottom: 15px;
                border: 3px solid rgba(255, 255, 255, 0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                min-height: 100px;
            }
            
            .current-background-preview .background-name {
                font-size: 1.3rem;
                font-weight: bold;
                color: white;
                text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
            }
            
            .skin-preview-img {
                width: 100px;
                height: 100px;
                border-radius: 50%;
                object-fit: cover;
                border: 3px solid #fbbf24;
                box-shadow: 0 0 20px rgba(251, 191, 36, 0.3);
            }
            
            .animated-skin {
                border-radius: 50%;
                object-fit: cover;
            }
            
            .gif-skin {
                border-radius: 50%;
                object-fit: cover;
                animation: gifPulse 1s infinite;
            }
            
            @keyframes gifPulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.02); }
                100% { transform: scale(1); }
            }
            
            .current-sound-preview .sound-icon, .current-music-preview .music-icon {
                font-size: 3rem;
                width: 100px;
                height: 100px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
            }
            
            .current-sound-preview .sound-icon {
                background: rgba(59, 130, 246, 0.2);
                border: 3px solid #3b82f6;
            }
            
            .current-music-preview .music-icon {
                background: rgba(139, 92, 246, 0.2);
                border: 3px solid #8b5cf6;
            }
            
            .current-skin-info, .current-sound-info, .current-background-info, .current-music-info {
                flex: 1;
                text-align: left;
            }
            
            .current-skin-info .skin-name,
            .current-sound-info .sound-name,
            .current-music-info .music-name {
                font-size: 1.3rem;
                font-weight: bold;
                color: white;
                margin-bottom: 5px;
            }
            
            .skin-progress-info {
                color: #fbbf24;
                font-size: 0.9rem;
                margin-top: 5px;
                font-weight: bold;
            }
            
            .current-skin-info .skin-description,
            .current-sound-info .sound-description,
            .current-background-info .background-description,
            .current-music-info .music-description {
                color: #cbd5e1;
                font-size: 0.9rem;
            }
            
            .available-skins, .available-sounds, .available-backgrounds, .available-sets {
                margin-bottom: 20px;
            }
            
            .available-skins h3, .available-sets h3 {
                color: #fbbf24;
                margin-bottom: 15px;
                font-size: 1.2rem;
            }
            
            .available-sounds h3 {
                color: #3b82f6;
                margin-bottom: 15px;
                font-size: 1.2rem;
            }
            
            .available-backgrounds h3 {
                color: #10b981;
                margin-bottom: 15px;
                font-size: 1.2rem;
            }
            
            .skin-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                margin-bottom: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                gap: 15px;
                transition: all 0.3s ease;
            }
            
            .background-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                margin-bottom: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                gap: 15px;
                transition: all 0.3s ease;
            }
            
            .music-item {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                margin-bottom: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                gap: 15px;
                transition: all 0.3s ease;
            }
            
            .skin-item.exclusive {
                background: rgba(245, 158, 11, 0.1);
                border-color: rgba(245, 158, 11, 0.3);
            }
            
            .skin-item.from-set {
                background: rgba(139, 92, 246, 0.1);
                border-color: rgba(139, 92, 246, 0.3);
            }
            
            .skin-item.from-pass {
                background: rgba(16, 185, 129, 0.1);
                border-color: rgba(16, 185, 129, 0.3);
            }
            
            .skin-item.owned, .background-item.owned, .music-item.owned {
                background: rgba(59, 130, 246, 0.1);
                border-color: rgba(59, 130, 246, 0.3);
            }
            
            .skin-item.equipped, .background-item.equipped, .music-item.equipped {
                background: rgba(34, 197, 94, 0.1);
                border-color: rgba(34, 197, 94, 0.3);
                transform: scale(1.02);
            }
            
            .skin-item.locked, .background-item.locked, .music-item.locked {
                opacity: 0.8;
            }
            
            .skin-preview, .music-preview {
                flex-shrink: 0;
                position: relative;
            }
            
            .background-preview {
                flex-shrink: 0;
                position: relative;
                width: 80px;
                height: 80px;
                border-radius: 15px;
                border: 2px solid rgba(255, 255, 255, 0.2);
                overflow: hidden;
            }
            
            .background-item.owned .background-preview {
                border-color: #3b82f6;
            }
            
            .background-item.equipped .background-preview {
                border-color: #10b981;
                border-width: 3px;
            }
            
            .equipped-badge {
                position: absolute;
                top: 5px;
                right: 5px;
                background: #10b981;
                color: white;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.8rem;
                font-weight: bold;
            }
            
            .skin-img {
                width: 70px;
                height: 70px;
                border-radius: 50%;
                object-fit: cover;
                border: 2px solid rgba(255, 255, 255, 0.2);
            }
            
            .skin-item.owned .skin-img {
                border-color: #3b82f6;
            }
            
            .skin-item.equipped .skin-img {
                border-color: #10b981;
                border-width: 3px;
            }
            
            .skin-item.exclusive .skin-img {
                border-color: #f59e0b;
            }
            
            .skin-item.from-set .skin-img {
                border-color: #8b5cf6;
            }
            
            .skin-item.from-pass .skin-img {
                border-color: #10b981;
            }
            
            .skin-preview .sound-icon, .music-preview .music-icon {
                font-size: 2rem;
                width: 70px;
                height: 70px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                border: 2px solid rgba(255, 255, 255, 0.2);
            }
            
            .skin-preview .sound-icon {
                background: rgba(59, 130, 246, 0.1);
                border-color: rgba(59, 130, 246, 0.3);
            }
            
            .music-preview .music-icon {
                background: rgba(139, 92, 246, 0.1);
                border-color: rgba(139, 92, 246, 0.3);
            }
            
            .skin-item.owned .sound-icon, .music-item.owned .music-icon {
                border-color: #3b82f6;
            }
            
            .skin-item.equipped .sound-icon, .music-item.equipped .music-icon {
                border-color: #10b981;
                border-width: 3px;
            }
            
            .exclusive-badge, .set-badge-small, .pass-badge-small {
                position: absolute;
                top: -5px;
                right: -5px;
                font-size: 0.6rem;
                font-weight: bold;
                padding: 2px 6px;
                border-radius: 10px;
                border: 1px solid rgba(255, 255, 255, 0.3);
            }
            
            .exclusive-badge {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                color: white;
            }
            
            .set-badge-small {
                background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
                color: white;
            }
            
            .pass-badge-small {
                background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                color: white;
            }
            
            .skin-details, .background-details, .music-details {
                flex: 1;
                text-align: left;
            }
            
            .skin-header, .background-header, .music-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
            }
            
            .skin-name, .background-name, .music-name {
                font-weight: bold;
                font-size: 1.1rem;
                color: white;
            }
            
            .skin-price, .background-price, .music-price {
                background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
                padding: 3px 10px;
                border-radius: 15px;
                font-weight: bold;
                font-size: 0.8rem;
                color: white;
            }
            
            .background-price {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            }
            
            .music-price {
                background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
            }
            
            .skin-owned, .background-owned, .music-owned {
                background: rgba(59, 130, 246, 0.3);
                padding: 3px 10px;
                border-radius: 15px;
                font-weight: bold;
                font-size: 0.8rem;
                color: #3b82f6;
            }
            
            .background-owned {
                background: rgba(245, 158, 11, 0.3);
                color: #f59e0b;
            }
            
            .music-owned {
                background: rgba(139, 92, 246, 0.3);
                color: #8b5cf6;
            }
            
            .skin-description, .background-description, .music-description {
                color: #cbd5e1;
                font-size: 0.9rem;
                margin-bottom: 10px;
                line-height: 1.4;
            }
            
            .skin-actions, .background-actions, .music-actions {
                display: flex;
                gap: 10px;
            }
            
            .skin-buy-btn, .skin-equip-btn, .skin-equipped-btn, .skin-exclusive-btn, .skin-set-btn,
            .background-buy-btn, .background-equip-btn, .background-equipped-btn,
            .music-buy-btn, .music-equip-btn, .music-equipped-btn {
                padding: 8px 15px;
                border-radius: 12px;
                border: none;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                flex: 1;
            }
            
            .skin-buy-btn, .background-buy-btn, .music-buy-btn {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                color: white;
            }
            
            .skin-buy-btn.disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.7;
            }
            
            .skin-equip-btn, .background-equip-btn, .music-equip-btn {
                background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
                color: white;
            }
            
            .skin-equipped-btn, .background-equipped-btn, .music-equipped-btn {
                background: rgba(34, 197, 94, 0.3);
                color: #10b981;
                cursor: default;
            }
            
            .skin-exclusive-btn {
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                color: white;
                cursor: default;
            }
            
            .skin-set-btn {
                background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
                color: white;
                cursor: default;
            }
            
            .skin-buy-btn:active:not(.disabled),
            .skin-equip-btn:active,
            .background-buy-btn:active,
            .background-equip-btn:active,
            .music-buy-btn:active,
            .music-equip-btn:active {
                transform: scale(0.98);
            }
            
            /* Подгруппы */
            .skin-subgroup, .sound-subgroup, .background-subgroup, .music-subgroup, .sets-subgroup {
                margin-bottom: 25px;
                padding: 20px;
                background: rgba(255, 255, 255, 0.03);
                border-radius: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .sets-subgroup {
                border: 2px solid rgba(245, 158, 11, 0.3);
                background: rgba(245, 158, 11, 0.05);
            }
            
            .sets-subgroup .subgroup-title {
                color: #f59e0b;
            }
            
            .subgroup-title {
                color: #fbbf24;
                font-size: 1.1rem;
                margin-bottom: 8px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .subgroup-description {
                color: #94a3b8;
                font-size: 0.9rem;
                margin-bottom: 15px;
            }
            
            .skin-subgroup-content, .sound-subgroup-content, .background-subgroup-content, .music-subgroup-content {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                gap: 15px;
            }
            
            /* Обложки музыки квадратные */
            .music-cover {
                width: 80px;
                height: 80px;
                border-radius: 10px;
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(139, 92, 246, 0.1);
                border: 2px solid rgba(139, 92, 246, 0.3);
                flex-shrink: 0;
            }
            
            .square-cover {
                border-radius: 10px !important;
            }
            
            .music-cover-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            .music-item .music-preview {
                width: 80px;
                height: 80px;
            }
            
            .music-item.owned .music-cover {
                border-color: #3b82f6;
            }
            
            .music-item.equipped .music-cover {
                border-color: #10b981;
                border-width: 3px;
            }
            
            .music-name-artist {
                flex: 1;
            }
            
            .music-artist {
                color: #8b5cf6;
                font-size: 0.9rem;
                font-weight: 500;
                margin-top: 2px;
            }
            
            .current-music-preview .music-cover-preview {
                width: 100px;
                height: 100px;
                border-radius: 15px;
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(139, 92, 246, 0.1);
                border: 3px solid rgba(139, 92, 246, 0.3);
                flex-shrink: 0;
            }
            
            .current-music-preview .music-cover-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            .current-music-info .music-artist {
                color: #8b5cf6;
                font-size: 1rem;
                font-weight: 600;
                margin-bottom: 5px;
            }
            
            /* Стили для наборов */
            .available-sets {
                padding: 10px;
            }
            
            .set-preview {
                position: relative;
                background: rgba(30, 41, 59, 0.7);
                border-radius: 20px;
                padding: 25px;
                margin-bottom: 25px;
                border: 2px solid #8b5cf6;
                transition: all 0.3s ease;
            }
            
            .set-preview:hover {
                transform: translateY(-5px);
                box-shadow: 0 10px 25px rgba(139, 92, 246, 0.3);
            }
            
            .set-preview.exclusive-set {
                background: linear-gradient(135deg, 
                    rgba(245, 158, 11, 0.15) 0%, 
                    rgba(217, 119, 6, 0.15) 50%, 
                    rgba(30, 41, 59, 0.7) 100%);
                border: 3px solid #f59e0b;
            }
            
            .set-exclusive-banner {
                position: absolute;
                top: -15px;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
                color: white;
                padding: 8px 20px;
                border-radius: 20px;
                font-weight: bold;
                font-size: 0.9rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                box-shadow: 0 5px 15px rgba(245, 158, 11, 0.3);
                z-index: 2;
            }
            
            .set-preview-header {
                display: flex;
                align-items: center;
                gap: 15px;
                margin-bottom: 20px;
                justify-content: center;
            }
            
            .set-icon {
                font-size: 2.5rem;
                color: #8b5cf6;
            }
            
            .set-preview.exclusive-set .set-icon {
                color: #f59e0b;
            }
            
            .set-title {
                font-size: 1.5rem;
                font-weight: bold;
                color: white;
                margin-bottom: 5px;
            }
            
            .set-description {
                color: #cbd5e1;
                font-size: 1rem;
                line-height: 1.4;
            }
            
            .set-items-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
                margin: 20px 0;
            }
            
            .set-item-preview {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 15px;
                text-align: center;
                transition: all 0.3s ease;
            }
            
            .set-item-preview:hover {
                background: rgba(255, 255, 255, 0.1);
                transform: scale(1.05);
            }
            
            .set-item-icon {
                font-size: 2rem;
                margin-bottom: 10px;
                display: block;
            }
            
            .set-item-name {
                font-weight: 600;
                color: white;
                margin-bottom: 5px;
            }
            
            .set-item-type {
                font-size: 0.8rem;
                color: #94a3b8;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            
            .set-benefits {
                background: rgba(34, 197, 94, 0.1);
                border-radius: 15px;
                padding: 15px;
                margin: 20px 0;
                border-left: 4px solid #10b981;
            }
            
            .set-benefits h4 {
                color: #10b981;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .set-benefits ul {
                list-style: none;
                padding: 0;
                margin: 0;
            }
            
            .set-benefits li {
                color: #cbd5e1;
                margin-bottom: 8px;
                padding-left: 20px;
                position: relative;
            }
            
            .set-benefits li:before {
                content: "✓";
                color: #10b981;
                position: absolute;
                left: 0;
                font-weight: bold;
            }
            
            .set-savings {
                background: rgba(245, 158, 11, 0.1);
                border-radius: 15px;
                padding: 15px;
                margin: 20px 0;
                text-align: center;
                border: 2px dashed #f59e0b;
            }
            
            .set-savings-text {
                color: #fbbf24;
                font-weight: bold;
                font-size: 1.1rem;
            }
            
            .set-price-container {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 20px;
                margin: 25px 0;
            }
            
            .set-original-price {
                color: #94a3b8;
                text-decoration: line-through;
                font-size: 1.2rem;
            }
            
            .set-current-price {
                color: #fbbf24;
                font-size: 2rem;
                font-weight: bold;
                text-shadow: 0 2px 5px rgba(251, 191, 36, 0.3);
            }
            
            .set-discount-badge {
                background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
                color: white;
                padding: 5px 15px;
                border-radius: 20px;
                font-weight: bold;
                font-size: 0.9rem;
                transform: rotate(-5deg);
            }
            
            .set-actions {
                display: flex;
                gap: 15px;
                justify-content: center;
                margin-top: 20px;
            }
            
            .set-buy-btn {
                background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 15px;
                font-weight: bold;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 10px;
                justify-content: center;
                flex: 1;
                max-width: 300px;
            }
            
            .set-equip-btn {
                background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 15px;
                font-weight: bold;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 10px;
                justify-content: center;
                flex: 1;
                max-width: 300px;
            }
            
            .set-equipped-btn {
                background: rgba(34, 197, 94, 0.2);
                color: #10b981;
                border: 2px solid #10b981;
                padding: 15px 30px;
                border-radius: 15px;
                font-weight: bold;
                font-size: 1rem;
                cursor: default;
                flex: 1;
                max-width: 300px;
                text-align: center;
            }
            
            .set-buy-btn:hover:not(:disabled),
            .set-equip-btn:hover {
                transform: translateY(-3px);
                box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
            }
            
            .set-buy-btn:active:not(:disabled),
            .set-equip-btn:active {
                transform: translateY(0);
            }
            
            .set-buy-btn:disabled {
                background: #64748b;
                cursor: not-allowed;
                opacity: 0.7;
            }
            
            /* Анимация для эксклюзивных наборов */
            @keyframes exclusiveGlow {
                0%, 100% { box-shadow: 0 0 20px rgba(245, 158, 11, 0.5); }
                50% { box-shadow: 0 0 40px rgba(245, 158, 11, 0.8); }
            }
            
            .exclusive-set {
                animation: exclusiveGlow 3s infinite alternate;
            }
            
            /* Стили для музыки */
            .music-category {
                margin-bottom: 25px;
            }
            
            .music-category h4 {
                color: #fbbf24;
                margin-bottom: 15px;
                font-size: 1.1rem;
                padding-bottom: 5px;
                border-bottom: 2px solid rgba(251, 191, 36, 0.3);
            }
            
            .music-items {
                display: grid;
                gap: 10px;
            }
            
            .music-info {
                color: #94a3b8;
                font-size: 0.9rem;
                margin-top: 20px;
                padding: 15px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .music-info p {
                margin-bottom: 8px;
                line-height: 1.4;
            }
            
            /* Информационные блоки */
            .sets-info {
                color: #94a3b8;
                font-size: 0.9rem;
                margin-bottom: 20px;
                padding: 15px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .sets-info p {
                margin-bottom: 8px;
                line-height: 1.4;
            }
            
            .skins-info {
                color: #94a3b8;
                font-size: 0.9rem;
                margin-top: 20px;
                padding: 15px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .skins-info p {
                margin-bottom: 8px;
                line-height: 1.4;
            }
            
            .skins-info p:last-child {
                margin-bottom: 0;
            }
            
            .skins-info strong {
                color: #fbbf24;
            }
            
            /* Уведомления */
            .skin-notification {
                position: fixed;
                bottom: 100px;
                right: 20px;
                background: rgba(30, 41, 59, 0.95);
                border: 2px solid #8b5cf6;
                border-radius: 15px;
                padding: 15px 20px;
                display: flex;
                align-items: center;
                gap: 15px;
                max-width: 350px;
                transform: translateX(150%);
                transition: transform 0.3s ease;
                z-index: 1000;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            }
            
            .skin-notification.show {
                transform: translateX(0);
            }
            
            .skin-notification-icon {
                font-size: 2rem;
            }
            
            .skin-notification-text {
                color: white;
                font-weight: 500;
                flex: 1;
            }
            
            /* Адаптивность для наборов */
            @media (max-width: 768px) {
                .skins-tabs {
                    grid-template-columns: 1fr;
                }
                
                .set-items-grid {
                    grid-template-columns: 1fr;
                }
                
                .set-actions {
                    flex-direction: column;
                }
                
                .set-buy-btn,
                .set-equip-btn,
                .set-equipped-btn {
                    max-width: 100%;
                    width: 100%;
                }
                
                .set-price-container {
                    flex-direction: column;
                    gap: 10px;
                }
                
                .current-skin-preview,
                .current-sound-preview,
                .current-music-preview {
                    flex-direction: column;
                    text-align: center;
                }
                
                .current-skin-info,
                .current-sound-info,
                .current-music-info {
                    text-align: center;
                }
                
                .skin-item,
                .background-item,
                .music-item {
                    flex-direction: column;
                    text-align: center;
                }
                
                .skin-details,
                .background-details,
                .music-details {
                    text-align: center;
                }
                
                .skin-header,
                .background-header,
                .music-header {
                    flex-direction: column;
                    gap: 10px;
                }
                
                .skin-subgroup-content, .sound-subgroup-content, 
                .background-subgroup-content, .music-subgroup-content {
                    grid-template-columns: 1fr;
                }
                
                .skin-subgroup, .sound-subgroup, .background-subgroup, 
                .music-subgroup, .sets-subgroup {
                    padding: 15px;
                }
                
                .subgroup-title {
                    font-size: 1rem;
                }
                
                .music-cover {
                    width: 70px;
                    height: 70px;
                }
                
                .music-item .music-preview {
                    width: 70px;
                    height: 70px;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    SkinsManager.init();
});

window.SkinsManager = SkinsManager;