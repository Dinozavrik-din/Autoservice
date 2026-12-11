document.getElementById('reset-password-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;

    fetch('http://localhost:3001/api/request-password-reset', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
    })
    .then(response => {
        if (!response.ok) {
            return response.json().then(data => {
                throw new Error(data.message || 'Ошибка при отправке запроса.');
            });
        }
        return response.json();
    })
    .then(data => {
        showNotification(data.message);
        setTimeout(() => {
            window.location.href = 'loginform.html';
        }, 2000);
    })
    .catch(error => {
        console.error('Ошибка:', error);
        showNotification(error.message);
    });
});

function showNotification(message) {
    const notification = document.getElementById('error-notification1');
    const messageElement = document.getElementById('error-message1');
    if (notification && messageElement) {
        messageElement.textContent = message;
        notification.style.display = 'block';
        setTimeout(hideNotification, 5000);
    } else {
        console.error('Элемент error-message не найден.');
    }
}

function hideNotification() {
    const notification = document.getElementById('error-notification1');
    if (notification) notification.style.display = 'none';
}