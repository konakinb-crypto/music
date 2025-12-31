document.addEventListener('DOMContentLoaded', function() {
    const progressBar = document.getElementById('progressBar');
    const loadingText = document.getElementById('loadingText');
    const texts = ["Загрузка игры...", "Подготовка анимаций...", "Почти готово...", "Вход..."];
    let progress = 0;
    let textIndex = 0;
    
    const interval = setInterval(() => {
        progress += 1;
        progressBar.style.width = progress + '%';
        
        if (progress % 25 === 0 && textIndex < texts.length) {
            loadingText.textContent = texts[textIndex];
            textIndex++;
        }
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                window.location.href = 'index_game.html';
            }, 500);
        }
    }, 30); // 3 секунды загрузки
});