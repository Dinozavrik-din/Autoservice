document.addEventListener('DOMContentLoaded', async () => {
    console.log('payment.js запущен');

    if (typeof Stripe === 'undefined') {
        console.error('Stripe.js не загружен. Проверьте подключение к https://js.stripe.com/v3/');
        document.getElementById('error-message').textContent = 'Ошибка загрузки Stripe. Проверьте интернет-соединение.';
        return;
    }

    let stripe;
    try {
        stripe = Stripe('pk_test_51RLN6JRAU7NIc4aW8JPPETEwYu0sfxB9H2sDoVKLfUzLxDZty1RHLSWOAkQvvp80GQElUX0de58lCwmgylYZjdYq004NosvvI8');
        console.log('Stripe инициализирован');
    } catch (error) {
        console.error('Ошибка инициализации Stripe:', error);
        document.getElementById('error-message').textContent = 'Ошибка инициализации Stripe. Проверьте консоль.';
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('order_id');
    const amountStr = urlParams.get('amount');
    const clientId = urlParams.get('client_id') || localStorage.getItem('client_id'); 
    const amount = amountStr ? parseFloat(amountStr) * 100 : 0;
    console.log('Извлечённые параметры:', { orderId, amountStr, amount, clientId });

    if (!orderId || amount <= 0 || isNaN(amount) || !clientId) {
        console.error('Недостаточно параметров или неверная сумма:', { orderId, amount, clientId });
        document.getElementById('error-message').textContent = 'Ошибка: Неверный номер заказа, сумма или отсутствует client_id.';
        document.getElementById('pay-button').disabled = true;
        return;
    }

    const orderIdElement = document.getElementById('order-id');
    const amountElement = document.getElementById('amount');
    const payButton = document.getElementById('pay-button');

    orderIdElement.textContent = orderId;
    amountElement.textContent = (amount / 100).toFixed(2);
    console.log('Параметры отображены:', { orderId, amount });

    payButton.addEventListener('click', async () => {
        payButton.disabled = true;
        document.getElementById('error-message').textContent = '';

        try {
            console.log('Отправка запроса на создание Checkout Session с суммой:', amount);
            const response = await fetch('http://localhost:3001/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount, orderId, clientId })
            });

            if (!response.ok) {
                throw new Error(`Ошибка сервера: ${response.status} ${response.statusText}`);
            }

            const { sessionId } = await response.json();
            console.log('Получен sessionId:', sessionId);

            const { error } = await stripe.redirectToCheckout({
                sessionId: sessionId
            });

            if (error) {
                console.error('Ошибка перенаправления:', error);
                document.getElementById('error-message').textContent = error.message;
                payButton.disabled = false;
            }
        } catch (error) {
            console.error('Ошибка при обработке оплаты:', error);
            document.getElementById('error-message').textContent = 'Ошибка: ' + error.message;
            payButton.disabled = false;
        }
    });
});