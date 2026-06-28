const button = document.querySelector('.main-btn');
const paragraph = document.querySelector('.card p');
const title = document.querySelector('.card h1');
const priceSpan = document.getElementById('btc-price');
const resetBtn = document.querySelector('.reset-btn');
// Функция запроса к открытому API биржи Binance
function getBitcoinPrice() {
    fetch('https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT')
        .then(response => response.json())
        .then(data => {
            const price = parseFloat(data.price); // Превращаем текст в число
            priceSpan.textContent = '$' + Math.round(price).toLocaleString(); // Округляем и выводим
        })
        .catch(error => {
            priceSpan.textContent = 'Ошибка сервера';
            console.log(error);
        });
}
getBitcoinPrice();
button.addEventListener('click', function() {
    title.textContent = "Great Job! 🎉";
    paragraph.textContent = "The code has come alive! You have successfully mastered HTML, CSS, and run your first JavaScript script. Keep moving forward!";
    button.textContent = "Journey Started";
    button.style.backgroundColor = "#2ecc71";
    button.style.color = "#ffffff";
});
resetBtn.addEventListener('click', function() {
    title.textContent = "Welcome to my first project!";
    paragraph.textContent = "I have taken my first step into IT and I am learning the basics of web interfaces.";
    button.textContent = "Start My Journey";
    button.style.backgroundColor = "#ffcc00";
    button.style.color = "#121212";
});