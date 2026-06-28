// Функция, которая идет в интернет на биржу и забирает курс Биткоина
function getBitcoinPrice() {
    const priceSpan = document.getElementById('btc-price');
    
    // Делаем официальный запрос к открытому API биржи CoinGecko
    fetch('https://coingecko.com')
        .then(response => response.json())
        .then(data => {
            // Извлекаем цифру цены из ответа биржи
            const price = data.bitcoin.usd;
            // Вставляем её на нашу страницу и добавляем значок доллара
            priceSpan.textContent = '$' + price.toLocaleString();
        })
        .catch(error => {
            priceSpan.textContent = 'Error loading';
            console.log(error);
        });
}
// Запускаем эту функцию автоматически при каждой загрузке страницы
getBitcoinPrice();
// 1. Находим кнопку и текст на странице и сохраняем их в память компьютера
const button = document.querySelector('.main-btn');
const paragraph = document.querySelector('.card p');
const title = document.querySelector('.card h1');

// 2. Вешаем на кнопку "слушатель клика". Компьютер будет ждать, пока пользователь нажмет на неё
button.addEventListener('click', function() {
    
    // 3. Магия: меняем заголовок и текст внутри карточки в момент клика
    title.textContent = "Great Job! 🎉";
    paragraph.textContent = "The code has come alive! You have successfully mastered HTML, CSS, and run your first JavaScript script. Keep moving forward!";
    
    // 4. Меняем текст на самой кнопке
    button.textContent = "Journey Started";
    button.style.backgroundColor = "#2ecc71"; // Перекрашиваем кнопку в зеленый цвет успеха
    button.style.color = "#ffffff";
});
// 1. Находим в памяти компьютера нашу вторую кнопку сброса
const resetSubon = document.querySelector('.reset-btn');

// 2. Вешаем на неё слушатель клика
resetSubon.addEventListener('click', function() {
    
    // 3. Возвращаем первоначальный текст и цвет заголовка
    title.textContent = "Welcome to my first project!";
    paragraph.textContent = "I have taken my first step into IT and I am learning the basics of web interfaces.";
    
    // 4. Возвращаем первой кнопке её исходный желтый цвет и текст
    button.textContent = "Start My Journey";
    button.style.backgroundColor = "#ffcc00";
    button.style.color = "#121212";
});