fetch('http://localhost:3001/questions')
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка сети при запросе к /questions');
        }
        return response.json();
    })
    .then(questions => {
        console.log('Данные о вопросах:', questions);
        const tableBody = document.getElementById('questions-table-body');
        if (questions.length === 0) {
            console.warn('Нет данных о вопросах');
        }
        questions.forEach(question => {
            const row = document.createElement('tr');
            row.id = `question-row-${question.question_id}`;
            row.innerHTML = `
                <td>${question.question_id}</td>
                <td>${question.question}</td>
                <td class="answer-cell">${question.answer || 'Нет ответа'}</td>
                <td>
                    ${question.answer ? '' : `<button class="btn" onclick="answerQuestion(${question.question_id})">Ответить</button>`}
                    <button class="btn" onclick="editQuestion(${question.question_id}, '${question.question}', '${question.answer || ''}')">Редактировать</button>
                    <button class="btn" onclick="deleteQuestion(${question.question_id})">Удалить</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    })
    .catch(error => console.error('Fetch error:', error));

function searchQuestions() {
    const searchTerm = document.getElementById('question-search-input').value.toLowerCase();
    const rows = document.querySelectorAll('#questions-table-body tr');
    let resultsFound = false;

    rows.forEach(row => {
        const cells = row.getElementsByTagName('td');
        let rowContainsSearchTerm = false;

        for (let i = 0; i < cells.length - 1; i++) {
            const cellText = cells[i].innerText.toLowerCase();
            if (cellText.includes(searchTerm)) {
                rowContainsSearchTerm = true;
                break;
            }
        }

        if (rowContainsSearchTerm) {
            row.style.display = '';
            resultsFound = true;
        } else {
            row.style.display = 'none';
        }
    });

    const noResultsMessage = document.getElementById('question-no-results-message');
    const resetButton = document.getElementById('question-reset-button');

    if (searchTerm.trim()) {
        noResultsMessage.style.display = resultsFound ? 'none' : 'block';
        resetButton.style.display = 'inline-block';
    } else {
        noResultsMessage.style.display = 'none';
        resetButton.style.display = 'none';
    }
}

function resetQuestionSearch() {
    document.getElementById('question-search-input').value = '';
    searchQuestions();
    document.getElementById('question-reset-button').style.display = 'none';
}

function answerQuestion(questionId) {
    document.getElementById('question-id').value = questionId;
    document.getElementById('answer-form').style.display = 'block';
}

function editQuestion(questionId, questionText, answerText) {
    document.getElementById('edit-question-id').value = questionId;
    document.getElementById('edit-question').value = questionText;
    document.getElementById('edit-answer').value = answerText || '';
    document.getElementById('edit-form').style.display = 'block';
}

function closeAnswerForm() {
    document.getElementById('answer-form').style.display = 'none';
}

function closeEditForm() {
    document.getElementById('edit-form').style.display = 'none';
}

document.getElementById('form-answer').addEventListener('submit', function (event) {
    event.preventDefault();

    const questionId = document.getElementById('question-id').value;
    const answer = document.getElementById('answer').value;

    fetch(`http://localhost:3001/questions/${questionId}/answer`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answer }),
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка сети при отправке ответа');
            }
            return response.json();
        })
        .then(data => {
            console.log('Ответ сохранен:', data);
            showNotification('Ответ успешно сохранен!');
            updateAnswerInTable(questionId, answer);
            closeAnswerForm(); // Ensure the form closes after success
        })
        .catch(error => {
            console.error('Fetch error:', error);
            showNotification('Произошла ошибка при сохранении ответа.');
        });
});

document.getElementById('form-edit').addEventListener('submit', function (event) {
    event.preventDefault();

    const questionId = document.getElementById('edit-question-id').value;
    const questionText = document.getElementById('edit-question').value;
    const answerText = document.getElementById('edit-answer').value;

    fetch(`http://localhost:3001/questions/${questionId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: questionText, answer: answerText }),
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка сети при обновлении вопроса');
            }
            return response.json();
        })
        .then(data => {
            console.log('Вопрос обновлен:', data);
            showNotification('Вопрос успешно обновлен!');
            updateQuestionInTable(questionId, questionText, answerText);
            closeEditForm();
        })
        .catch(error => console.error('Fetch error:', error));
});

function updateQuestionInTable(questionId, questionText, answerText) {
    const questionCell = document.querySelector(`#question-row-${questionId} td:nth-child(2)`);
    const answerCell = document.querySelector(`#question-row-${questionId} .answer-cell`);
    const actionCell = document.querySelector(`#question-row-${questionId} td:nth-child(4)`);

    if (questionCell) {
        questionCell.innerText = questionText;
    }
    if (answerCell) {
        answerCell.innerText = answerText || 'Нет ответа';
    }
    if (actionCell) {
        actionCell.innerHTML = `
            <button class="btn" onclick="editQuestion(${questionId}, '${questionText}', '${answerText || ''}')">Редактировать</button>
            <button class="btn" onclick="deleteQuestion(${questionId})">Удалить</button>
        `;
    }
}

function deleteQuestion(questionId) {
    if (confirm(`Вы точно хотите удалить опрос с ID: ${questionId}?`)) {
        fetch(`http://localhost:3001/questions/${questionId}`, {
            method: 'DELETE',
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Ошибка сети при удалении вопроса');
                }
                showNotification('Вопрос успешно удален!');
                const questionRow = document.getElementById(`question-row-${questionId}`);
                if (questionRow) {
                    questionRow.remove();
                } else {
                    console.warn(`Строка с ID ${questionId} не найдена.`);
                }
            })
            .catch(error => {
                console.error('Fetch error:', error);
                showNotification('Произошла ошибка при удалении вопроса. Попробуйте еще раз.');
            });
    }
}

function updateAnswerInTable(questionId, answer) {
    const answerCell = document.querySelector(`#question-row-${questionId} .answer-cell`);
    const actionCell = document.querySelector(`#question-row-${questionId} td:nth-child(4)`);
    if (answerCell) {
        answerCell.innerText = answer;
    }
    if (actionCell) {
        const questionText = answerCell.previousElementSibling.innerText;
        actionCell.innerHTML = `
            <button class="btn" onclick="editQuestion(${questionId}, '${questionText}', '${answer}')">Редактировать</button>
            <button class="btn" onclick="deleteQuestion(${questionId})">Удалить</button>
        `;
    }
}

function filterAnsweredQuestions() {
    const rows = document.querySelectorAll('#questions-table-body tr');
    let resultsFound = false;

    rows.forEach(row => {
        const answerCell = row.querySelector('.answer-cell');
        if (answerCell && answerCell.innerText !== 'Нет ответа') {
            row.style.display = '';
            resultsFound = true;
        } else {
            row.style.display = 'none';
        }
    });

    toggleFilterButtons(resultsFound);
}

function filterUnansweredQuestions() {
    const rows = document.querySelectorAll('#questions-table-body tr');
    let resultsFound = false;

    rows.forEach(row => {
        const answerCell = row.querySelector('.answer-cell');
        if (answerCell && answerCell.innerText === 'Нет ответа') {
            row.style.display = '';
            resultsFound = true;
        } else {
            row.style.display = 'none';
        }
    });

    toggleFilterButtons(resultsFound);
}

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

function toggleFilterButtons(resultsFound) {
    const noResultsMessage = document.getElementById('question-no-results-message');
    const resetButton = document.getElementById('question-filter-reset-button');

    if (resultsFound) {
        noResultsMessage.style.display = 'none';
        resetButton.style.display = 'inline-block';
    } else {
        noResultsMessage.style.display = 'block';
        resetButton.style.display = 'none';
    }
}

function resetQuestionFilter() {
    const rows = document.querySelectorAll('#questions-table-body tr');
    rows.forEach(row => {
        row.style.display = '';
    });

    document.getElementById('question-no-results-message').style.display = 'none';
    document.getElementById('question-filter-reset-button').style.display = 'none';
}

function exportQuestionsToExcel() {
    const tableBody = document.getElementById('questions-table-body');
    const rows = Array.from(tableBody.querySelectorAll('tr')).filter(row => row.style.display !== 'none');

    const questionButtons = document.querySelectorAll('#questions .btn');
    questionButtons.forEach(button => button.style.display = 'none');

    const data = [];
    const headers = ['ID', 'Вопрос', 'Ответ'];
    data.push(headers);

    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td'));

        if (cells.length < 3) {
            return;
        }

        const questionId = cells[0].innerText;
        const question = cells[1].innerText;
        const answer = cells[2].innerText;

        data.push([
            questionId,
            question,
            answer
        ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Вопросы');
    XLSX.writeFile(workbook, 'questions.xlsx');
    questionButtons.forEach(button => button.style.display = 'inline-block');
    const resetButton = document.getElementById('question-reset-button');
    const searchInput = document.getElementById('question-search-input');
    if (!searchInput.value.trim()) {
        resetButton.style.display = 'none';
    }
}