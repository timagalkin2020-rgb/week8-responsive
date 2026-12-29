// ========== 1. Кастомная валидация второй формы ==========
const feedbackForm = document.getElementById('feedback-form');
const outputBox = document.getElementById('output');
const outputContent = document.getElementById('output-content');

function showError(inputId, message) {
    const errorSpan = document.getElementById('error-' + inputId);
    if (errorSpan) errorSpan.textContent = message;
}

function clearErrors() {
    document.querySelectorAll('.error').forEach(span => span.textContent = '');
}

feedbackForm.addEventListener('submit', function (event) {
    event.preventDefault();
    clearErrors();

    let isValid = true;

    const nameInput = document.getElementById('fb-name');
    const nameValue = nameInput.value.trim();
    if (nameValue.length < 2 || nameValue.length > 30) {
        showError('fb-name', 'Имя должно содержать от 2 до 30 символов.');
        isValid = false;
    }

    const emailInput = document.getElementById('fb-email');
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
        showError('fb-email', 'Введите корректный E-mail.');
        isValid = false;
    }

    const ageInput = document.getElementById('fb-age');
    const ageValue = ageInput.value.trim();
    const ageNumber = Number(ageValue);
    if (ageValue === '' || isNaN(ageNumber) || !Number.isInteger(ageNumber) || ageNumber < 18 || ageNumber > 100) {
        showError('fb-age', 'Возраст должен быть целым числом от 18 до 100.');
        isValid = false;
    }

    const messageInput = document.getElementById('fb-message');
    const messageValue = messageInput.value.trim();
    if (messageValue.length < 10) {
        showError('fb-message', 'Сообщение должно содержать не менее 10 символов.');
        isValid = false;
    }

    if (isValid) {
        outputBox.style.display = 'block';
        outputContent.textContent = JSON.stringify({
            'Имя': nameValue,
            'E-mail': emailValue,
            'Возраст': ageValue,
            'Сообщение': messageValue
        }, null, 2);

        alert(`Данные отправлены!\nИмя: ${nameValue}\nE-mail: ${emailValue}\nВозраст: ${ageValue}\nСообщение: ${messageValue}`);
        feedbackForm.reset();
    }
});

// ========== 2. Изменение CSS-стилей через JavaScript ==========
const h1 = document.getElementById('main-title');
const toggleBtn = document.getElementById('style-toggle-btn');

toggleBtn.addEventListener('click', function () {
    h1.classList.toggle('highlighted');
    toggleBtn.textContent = h1.classList.contains('highlighted')
        ? 'Вернуть исходный стиль заголовка'
        : 'Изменить стиль заголовка';
});

const greeting = document.getElementById('greeting');
greeting.addEventListener('mouseenter', function () {
    this.style.color = '#e74c3c';
    this.style.fontWeight = 'bold';
    this.style.transition = 'all 0.3s ease';
});
greeting.addEventListener('mouseleave', function () {
    this.style.color = '';
    this.style.fontWeight = '';
});