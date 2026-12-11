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

fetch('http://localhost:3001/questions')
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка сети при запросе к /questions');
        }
        return response.json();
    })
    .then(questions => {
        console.log('Данные о вопросах:', questions);
        const faqContainer = document.getElementById('faq-container');
        faqContainer.innerHTML = ''; 

        if (questions.length === 0) {
            console.warn('Нет данных о вопросах');
            return; 
        }

        questions.forEach(question => {
            
            if (question.answer) {
                const faqItem = document.createElement('div');
                faqItem.className = 'faq-item';
                faqItem.innerHTML = `
                    <h3>${question.question}</h3>
                    <p class="answer" style="display: none;">${question.answer}</p>
                `;
                faqContainer.appendChild(faqItem);
            }
        });

        
        faqContainer.addEventListener('click', (event) => {
            if (event.target.tagName === 'H3') {
                const answer = event.target.nextElementSibling;
                const isVisible = answer.style.display === 'block';
                document.querySelectorAll('.faq-item p').forEach((p) => (p.style.display = 'none'));
                answer.style.display = isVisible ? 'none' : 'block';
            }
        });
    })
    .catch(error => {
        console.error('Fetch error:', error);
        showNotification('Произошла ошибка при загрузке вопросов. Попробуйте ещё раз.');
    });

// Обработка события отправки вопроса
document.getElementById('submit-question-button').addEventListener('click', () => {
    const questionInput = document.getElementById('question-input');
    const questionText = questionInput.value.trim();

    const clientId = localStorage.getItem('client_id');
    if (!clientId) {
       showNotification('Вопрос может оставить только зарегистрированный пользователь.');
        return;
    }

    if (!questionText) {
        alert('Пожалуйста, введите вопрос.');
        return;
    }

    fetch('http://localhost:3001/questions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: questionText, client_id: clientId }),
    })
        .then(response => {
      
            if (!response.ok) {
                throw new Error('Ошибка при отправке вопроса: ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            console.log('Добавленный вопрос:', data);
          
            questionInput.value = ''; 
        })
        .catch(error => {
            console.error('Ошибка:', error);
            showNotification('Произошла ошибка при отправке вопроса: ' + error.message);
        });
});