// Находим элементы на странице
const button = document.querySelector('.main-btn');
const paragraph = document.querySelector('.card p');
const title = document.querySelector('.card h1');
const priceSpan = document.getElementById('btc-price');
const resetBtn = document.querySelector('.reset-btn');

// Функция запроса к новой бесплатной бирже Blockchain.info
function getBitcoinPrice() {
    fetch('https://blockchain.info')
        .then(response => response.json())
        .then(data => {
            const price = data.USD.last; // Берем последнюю цену в долларах
            priceSpan.textContent = '$' + price.toLocaleString();
        })
        .catch(error => {
            priceSpan.textContent = 'Ошибка сети';
            console.log(error);
        });
}

// Запускаем загрузку цены при старте сайта
getBitcoinPrice();

// Логика кнопки "Начать свой путь"
button.addEventListener('click', function() {
    title.textContent = "Отличная работа! 🎉";
    paragraph.textContent = "Код ожил! Вы успешно освоили HTML, CSS и запустили свой первый JavaScript скрипт. Двигайтесь только вперед!";
    button.textContent = "Путь начат";
    button.style.backgroundColor = "#2ecc71";
    button.style.color = "#ffffff";
});

// Логика кнопки "Сбросить настройки"
resetBtn.addEventListener('click', function() {
    title.textContent = "Добро пожаловать в мой первый проект!";
    paragraph.textContent = "Я сделал свой первый шаг в сфере IT и изучаю основы веб-интерфейсов.";
    button.textContent = "Начать свой путь";
    button.style.backgroundColor = "#ffcc00";
    button.style.color = "#121212";
});