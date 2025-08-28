// Сообщение при нажатии на изображение
document.querySelector("img").onclick = function () {
  // Показ всплывающего окна с сообщением при клике
  alert("Сайт создал cyberbatch, спасибо за просмотр ^^");
};

// Плавная прокрутка к якорям
document.querySelectorAll('#menulist a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // Отменяет стандартное поведение ссылки
        const targetId = this.getAttribute('href'); // Получает ID целевого элемента
        const targetElement = document.querySelector(targetId); // Находит элемент по ID
        // Плавная прокрутка к целевому элементу
        targetElement.scrollIntoView({
            behavior: 'smooth', // Анимация плавной прокрутки
            block: 'start'      // Выравнивание по верху viewport
        });
    });
});

// Переключатель темы
const themeToggle = document.createElement('button');
themeToggle.textContent = '🌙'; // Текст кнопки
// Стилизация кнопки (inline стили)
themeToggle.style.background = '#442b4bff';
themeToggle.style.position = 'fixed';     // Фиксированное позиционирование
themeToggle.style.top = '10px';           // Отступ сверху
themeToggle.style.right = '10px';         // Отступ справа
themeToggle.style.zIndex = '1000';        // Высокий z-index поверх других элементов
document.body.appendChild(themeToggle);   // Добавление кнопки в DOM

let isDarkMode = false; // Флаг для отслеживания текущего режима
// Обработчик клика по кнопке темы
themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode; // Переключение режима
    // Изменение цвета фона body в зависимости от режима
    document.body.style.backgroundColor = isDarkMode ? '#442b4bff' : '#a566b6';
    themeToggle.style.background = isDarkMode ? '#a566b6' : '#442b4bff';
    // Изменение текста и иконки кнопки
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// Случайные факты при наведении на преимущества
const facts = [
    "Качество контента зашкаливает, ведь мы используем магию вместо кода.",
    "Современные технологии на с табуретки в деревне. Табуретка — наш главный сервер.",
    "Поддержка 24/7 матом повышает продуктивность на 300%.",
    "Чай с печеньками на самом деле не существует...",
    "Сырые котики не вкусные, не ешь котиков!!!",
];

// Добавление обработчиков для каждого пункта списка в разделе "Преимущества"
document.querySelectorAll('#home li').forEach((li, index) => {
    li.addEventListener('mouseenter', () => {
        const originalText = li.textContent; // Сохранение оригинального текста
        li.textContent = facts[index] || "Секретная информация!"; // Замена текста
        
        // Восстановление оригинального текста при уходе курсора
        li.addEventListener('mouseleave', () => {
            li.textContent = originalText;
        }, { once: true }); // Обработчик сработает только один раз
    });
});

// Случайные факты при наведении на мои проекты
const fact = [
    "Корпоративные сайты для контор-пидарасов.",
    "Интернет-магазины для нетакусь.",
    "Веб-приложения для микрозаймов.",
];

// Аналогичная функциональность для пунктов списка проектов
document.querySelectorAll('#about li').forEach((li, index) => {
    li.addEventListener('mouseenter', () => {
        const originalText = li.textContent;
        li.textContent = fact[index] || "Секретная информация!";
        
        li.addEventListener('mouseleave', () => {
            li.textContent = originalText;
        }, { once: true });
    });
});

// Сортировка таблицы по клику на заголовок
document.querySelectorAll('th').forEach(th => {
    th.style.cursor = 'pointer'; // Изменение курсора при наведении на заголовок
    th.addEventListener('click', () => {
        // Определение индекса колонки для сортировки
        const columnIndex = Array.from(th.parentNode.children).indexOf(th);
        const tbody = th.closest('table').querySelector('tbody'); // Нахождение тела таблицы
        const rows = Array.from(tbody.querySelectorAll('tr')); // Получение всех строк
        
        // Сортировка строк по тексту в выбранной колонке
        rows.sort((a, b) => {
            const aText = a.children[columnIndex].textContent;
            const bText = b.children[columnIndex].textContent;
            return aText.localeCompare(bText); // Сравнение строк
        });
        
        // Перезапись строк в отсортированном порядке
        rows.forEach(row => tbody.appendChild(row));
    });
});

// Валидация формы в реальном времени
const inputs = document.querySelectorAll('input, textarea');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        // Проверка на пустое поле после потери фокуса
        if (this.value.trim() === '') {
            this.style.borderColor = 'red'; // Красная рамка для пустых полей
        } else {
            this.style.borderColor = 'lightblue'; // Синяя рамка для заполненных
        }
    });
});

// Анимация отправки формы
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault(); // Предотвращение стандартной отправки формы
    const submitBtn = this.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Отправляем...'; // Изменение текста кнопки
    submitBtn.disabled = true; // Блокировка кнопки во время "отправки"
    
    // Имитация отправки с помощью setTimeout
    setTimeout(() => {
        alert('Сообщение отправлено! (Это демо)'); // Сообщение об успехе
        this.reset(); // Сброс формы
        submitBtn.textContent = 'Отправить'; // Восстановление текста
        submitBtn.disabled = false; // Разблокировка кнопки
    }, 2000); // Задержка 2 секунды
});

// Создание кнопки управления музыкой
const musicButton = document.createElement('button');
musicButton.textContent = '🎵 Включить музыку';
// Стилизация музыкальной кнопки
musicButton.style.position = 'fixed';
musicButton.style.bottom = '10px';
musicButton.style.left = '10px';
musicButton.style.zIndex = '1000';
musicButton.style.padding = '10px 15px';
musicButton.style.background = 'rgb(180, 255, 0)';
musicButton.style.color = '#a566b6';
musicButton.style.border = 'none';
musicButton.style.borderRadius = '8px';
musicButton.style.cursor = 'pointer';
musicButton.style.fontWeight = 'bold';
document.body.appendChild(musicButton);

let audio = null; // Переменная для аудио элемента

// Обработчик клика для управления музыкой
musicButton.addEventListener('click', async function() {
    try {
        if (!audio) {
            // Создание аудио элемента при первом клике
            audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3');
            audio.loop = true; // Зацикливание музыки
            audio.volume = 0.2; // Установка громкости (20%)
        }
        
        if (audio.paused) {
            await audio.play(); // Воспроизведение музыки
            musicButton.textContent = '🔇 Выключить';
            musicButton.style.background = 'rgb(255, 120, 245)';
            musicButton.style.color = 'white';
        } else {
            audio.pause(); // Пауза музыки
            musicButton.textContent = '🎵 Включить';
            musicButton.style.background = 'rgb(180, 255, 0)';
            musicButton.style.color = '#a566b6';
        }
    } catch (error) {
        // Обработка ошибок воспроизведения
        console.error('Ошибка с аудио:', error);
        musicButton.textContent = '❌ Ошибка';
        musicButton.style.background = '#ccc';
    }
});