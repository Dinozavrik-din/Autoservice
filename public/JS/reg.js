// Регистрация
console.log('JavaScript файл загружен');

document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM полностью загружен');

    document.getElementById('registration-form').addEventListener('submit', async function (event) {
        event.preventDefault();
        console.log('Форма отправлена');


        const name = document.getElementById('name').value;
        const sername = document.getElementById('sername').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;


        document.getElementById('message').innerText = '';
        document.getElementById('nameError').innerText = '';
        document.getElementById('surnameError').innerText = '';
        document.getElementById('telError').innerText = '';
        document.getElementById('emailError').innerText = '';
        document.getElementById('passError').innerText = '';
        document.getElementById('confirmPassError').innerText = '';

        let valid = true;


        const nameRegex = /^[А-ЯЁ][а-яё]+$/;
        if (!nameRegex.test(name)) {
            document.getElementById('nameError').innerText = 'Имя должно начинаться с большой буквы и содержать только русские буквы.';
            valid = false;
        }
        if (!nameRegex.test(sername)) {
            document.getElementById('surnameError').innerText = 'Фамилия должна начинаться с большой буквы и содержать только русские буквы.';
            valid = false;
        }


        const phoneRegex = /^\+375\d{9}$/;
        if (!phoneRegex.test(phone)) {
            document.getElementById('telError').innerText = 'Телефон должен начинаться с +375 и содержать 13 цифр.';
            valid = false;
        }


        const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|mail\.ru|yandex\.ru|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/;

        if (!emailRegex.test(email)) {
            document.getElementById('emailError').innerText = 'Некорректный формат почты. Используйте формат: example@gmail.com';
            valid = false;
        }


        if (password.length < 8) {
            document.getElementById('passError').innerText = 'Пароль должен содержать не менее 8 символов и не более 20 символов.';
            valid = false;
        }

    


        if (password !== confirmPassword) {
            document.getElementById('confirmPassError').innerText = 'Пароли не совпадают.';
            valid = false;
        }


        if (!valid) {
            return;
        }


        const response = await fetch('/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, sername, phone, email, password, confirmPassword }),
        });

        const result = await response.json();


        if (!result.success) {
            document.getElementById('message').innerText = result.message;
        } else {
            localStorage.setItem('client_id', result.client_id);
            window.location.href = `profile.html?client_id=${result.client_id}`;
        }
    });
});




document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function (event) {
            event.preventDefault();

            const phone = document.getElementById('logphone').value;
            const password = document.getElementById('logpass').value;

            document.getElementById('ltelError').innerText = '';
            document.getElementById('lpassError').innerText = '';
            document.getElementById('message').innerText = '';

            let valid = true;

            const phoneRegex = /^\+375\d{9}$/;
            if (!phoneRegex.test(phone)) {
                document.getElementById('ltelError').innerText = 'Телефон должен начинаться с +375 и содержать 13 цифр.';
                valid = false;
            }

            if (password.length < 8) {
                document.getElementById('lpassError').innerText = 'Пароль должен содержать не менее 8 символов и не более 20 символов.';
                valid = false;
            }

            console.log('Валидность формы:', valid);
            if (!valid) {
                return;
            }

            try {
                const response = await fetch('/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ logphone: phone, logpassword: password }),
                });

                const result = await response.json();

                if (!result.success) {
                    document.getElementById('message').innerText = result.message;
                } else {
                    if (result.isAdmin) {
                      
                        window.location.href = 'admin.html';
                    } else {
                      
                        localStorage.setItem('client_id', result.client_id);
                        window.location.href = `profile.html?client_id=${result.client_id}`;
                    }
                }
            } catch (error) {
                console.error('Произошла ошибка:', error);
                showNotification('Произошла ошибка. Попробуйте позже.');
            }
        });
    } else {
        console.error('Элемент с id "loginForm" не найден.');
    }
});

function showNotification(message) {
    const notification = document.getElementById('error-notification');
    const messageElement = document.getElementById('error-message');
    messageElement.textContent = message;
    notification.style.display = 'block';

    
    setTimeout(() => {
        hideNotification();
    }, 5000);
}


function hideNotification() {
    const notification = document.getElementById('error-notification');
    notification.style.display = 'none';
}

document.getElementById('togglePassword').addEventListener('click', function () {
    const passwordField = document.getElementById('logpass');
    const eyeIcon = document.getElementById('eyeIcon');


    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.src = './Images/eye.png';
    } else {
        passwordField.type = 'password';
        eyeIcon.src = './Images/глаз.png';
    }
});

// Функция переключения видимости пароля
function togglePasswordVisibility(inputId, eyeIconId) {
    const passwordField = document.getElementById(inputId);
    const eyeIcon = document.getElementById(eyeIconId);

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.src = './Images/eye.png';
    } else {
        passwordField.type = 'password';
        eyeIcon.src = './Images/глаз.png';
    }
}

// Обработчики событий для переключения видимости пароля
document.getElementById('togglePassword').addEventListener('click', function () {
    togglePasswordVisibility('password', 'passwordEyeIcon');
});

document.getElementById('toggleConfirmPassword').addEventListener('click', function () {
    togglePasswordVisibility('confirmPassword', 'confirmPasswordEyeIcon');
});