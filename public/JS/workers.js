fetch('http://localhost:3001/workers')
    .then(response => {
        if (!response.ok) {
            console.error('Ошибка сети:', response.status);
            throw new Error('Ошибка сети при запросе к /workers');
        }
        return response.json();
    })
    .then(workers => {
        console.log('Данные о работниках:', workers);
        const tableBody = document.getElementById('workers-table-body');
        if (workers.length === 0) {
            console.warn('Нет данных о работниках');
        } else {

            tableBody.innerHTML = '';
        }
        workers.sort((a, b) => a.worker_id - b.worker_id);

        workers.forEach(worker => {
            const row = document.createElement('tr');
            row.setAttribute('data-id', worker.worker_id);
            row.innerHTML = `
                <td>${worker.worker_id}</td>
                <td>${worker.name}</td>
                <td>${worker.sername}</td>
                <td>${worker.position}</td>
                <td>${worker.phone}</td>
                <td>
                    <button class="btn" onclick="editWorker(this)">Редактировать</button>
                    <button class="btn" onclick="deleteWorker(this)">Удалить</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    })
    .catch(error => console.error('Fetch error:', error));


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


function searchWorkers() {
    const searchTerm = document.getElementById('worker-search-input').value.toLowerCase();
    const rows = document.querySelectorAll('#workers-table-body tr');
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

  
    const noResultsMessage = document.getElementById('worker-no-results-message');
    const resetButton = document.getElementById('worker-reset-button');

    if (searchTerm.trim()) {
        noResultsMessage.style.display = resultsFound ? 'none' : 'block';
        resetButton.style.display = 'inline-block';
    } else {
        noResultsMessage.style.display = 'none';
        resetButton.style.display = 'none';
    }
}

function resetWorkerSearch() {
    document.getElementById('worker-search-input').value = ''; 
    searchWorkers(); 
    document.getElementById('worker-reset-button').style.display = 'none'; 
}

let currentWorkerId;

function addWorker() {
    document.getElementById('wmodal-title').innerText = 'Добавить работника';
    currentWorkerId = null;
    document.getElementById('wname').value = '';
    document.getElementById('wsername').value = '';
    document.getElementById('wposition').value = '';
    document.getElementById('wphone').value = '';
    document.getElementById('tralala').setAttribute('onclick', 'saveNewWorker()');
    document.getElementById('worker-modal').style.display = 'block';
}

function editWorker(button) {
    const row = button.closest('tr');
    const cells = row.getElementsByTagName('td');

    currentWorkerId = cells[0].innerText;
    document.getElementById('wmodal-title').innerText = 'Редактировать работника';
    document.getElementById('wname').value = cells[1].innerText;
    document.getElementById('wsername').value = cells[2].innerText;
    document.getElementById('wposition').value = cells[3].innerText;
    document.getElementById('wphone').value = cells[4].innerText;
    document.getElementById('tralala').setAttribute('onclick', 'saveWorker()');
    document.getElementById('worker-modal').style.display = 'block';
}

function deleteWorker(button) {
    const row = button.closest('tr');
    const cells = row.getElementsByTagName('td');
    const workerId = cells[0].innerText;

    if (confirm(`Вы точно хотите удалить работника с ID: ${workerId}?`)) {
        fetch(`/workers/${workerId}`, {
            method: 'DELETE',
        })
            .then(response => {
                if (response.ok) {
                    row.remove();
                } else {
                    showNotification('Ошибка при удалении работника');
                }
            })
            .catch(error => {
                console.error('Ошибка при удалении:', error);
                showNotification('Произошла ошибка. Попробуйте еще раз.');
            });
    }
}

function validateInput(workerData) {
    let errors = {};

    const nameRegex = /^[А-ЯЁ][а-яё]+$/;

    // Проверка имени
    if (!workerData.name || !nameRegex.test(workerData.name.trim())) {
        errors.name = 'Имя должно начинаться с большой буквы и содержать только русские буквы.';
    }

    // Проверка фамилии
    if (!workerData.sername || !nameRegex.test(workerData.sername.trim())) {
        errors.sername = 'Фамилия должна начинаться с большой буквы и содержать только русские буквы.';
    }

    // Проверка должности
    if (!workerData.position || workerData.position.trim().charAt(0) !== workerData.position.charAt(0).toUpperCase()) {
        errors.position = 'Должность должна начинаться с заглавной буквы.';
    }

    // Проверка телефона
    const phoneRegex = /^\+375\d{9}$/;
    if (!workerData.phone || !phoneRegex.test(workerData.phone)) {
        errors.phone = 'Телефон должен начинаться с +375 и содержать 13 цифр.';
    }

    return errors; 
}

function saveWorker() {
    const workerData = {
        name: document.getElementById('wname').value,
        sername: document.getElementById('wsername').value,
        position: document.getElementById('wposition').value,
        phone: document.getElementById('wphone').value,
    };

    const errors = validateInput(workerData); 
    displayErrors(errors); 

    if (Object.keys(errors).length > 0) {
        return; 
    }

   
    fetch(`http://localhost:3001/workers/${currentWorkerId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(workerData),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка при обновлении работника: ' + response.statusText);
        }
        return response.json();
    })
    .then(data => {
      
        const row = document.querySelector(`tr[data-id="${currentWorkerId}"]`);
        const cells = row.getElementsByTagName('td');
        cells[1].innerText = data.name;
        cells[2].innerText = data.sername;
        cells[3].innerText = data.position;
        cells[4].innerText = data.phone;

        const tableBody = document.getElementById('workers-table-body');
        const existingRows = tableBody.getElementsByTagName('tr');
        let inserted = false;

        for (let i = 0; i < existingRows.length; i++) {
            const existingId = parseInt(existingRows[i].getAttribute('data-id'));
            if (data.worker_id < existingId) {
                tableBody.insertBefore(row, existingRows[i]);
                inserted = true;
                break;
            }
        }

       
        if (!inserted) {
            tableBody.appendChild(row);
        }

        document.getElementById('worker-modal').style.display = 'none';
        clearErrors();
    })
    .catch(error => {
        console.error('Ошибка:', error);
        showNotification('Произошла ошибка при обновлении работника.');
    });
}

function saveNewWorker() {
    const workerData = {
        name: document.getElementById('wname').value,
        sername: document.getElementById('wsername').value,
        position: document.getElementById('wposition').value,
        phone: document.getElementById('wphone').value,
    };

    const errors = validateInput(workerData); 
    displayErrors(errors); 

    if (Object.keys(errors).length > 0) {
        return; 
    }

  
    fetch('http://localhost:3001/workers', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(workerData),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Сервер вернул ошибку: ' + response.statusText);
        }
        return response.json();
    })
    .then(data => {
        const tableBody = document.getElementById('workers-table-body');
        const row = document.createElement('tr');
        row.setAttribute('data-id', data.worker_id);
        row.innerHTML = `
            <td>${data.worker_id}</td>
            <td>${data.name}</td>
            <td>${data.sername}</td>
            <td>${data.position}</td>
            <td>${data.phone}</td>
            <td>
                <button class="btn" onclick="editWorker(this)">Редактировать</button>
                <button class="btn" onclick="deleteWorker(this)">Удалить</button>
            </td>
        `;
        const existingRows = tableBody.getElementsByTagName('tr');
        let inserted = false;

        for (let i = 0; i < existingRows.length; i++) {
            const existingId = parseInt(existingRows[i].getAttribute('data-id'));
            if (data.worker_id < existingId) {
                tableBody.insertBefore(row, existingRows[i]);
                inserted = true;
                break;
            }
        }

       
        if (!inserted) {
            tableBody.appendChild(row);
        }

        document.getElementById('worker-modal').style.display = 'none';
        clearErrors();
    })
    .catch(error => {
        console.error('Ошибка:', error);
        showNotification('Произошла ошибка при добавлении работника.');
    });
}

function displayErrors(errors) {
   
    clearErrors();

    
    if (errors.name) {
        document.getElementById('wname-error').innerText = errors.name;
        document.getElementById('wname-error').style.display = 'block';
    }
    if (errors.sername) {
        document.getElementById('sername-error').innerText = errors.sername;
        document.getElementById('sername-error').style.display = 'block';
    }
    if (errors.position) {
        document.getElementById('position-error').innerText = errors.position;
        document.getElementById('position-error').style.display = 'block';
    }
    if (errors.phone) {
        document.getElementById('phone-error').innerText = errors.phone;
        document.getElementById('phone-error').style.display = 'block';
    }
}

function clearErrors() {
    document.getElementById('wname-error').innerText = '';
    document.getElementById('wname-error').style.display = 'none';
    document.getElementById('sername-error').innerText = '';
    document.getElementById('sername-error').style.display = 'none';
    document.getElementById('position-error').innerText = '';
    document.getElementById('position-error').style.display = 'none';
    document.getElementById('phone-error').innerText = '';
    document.getElementById('phone-error').style.display = 'none';
}

function cancelWorker() {
    document.getElementById('worker-modal').style.display = 'none';
}

function exportWorkersToExcel() {
    const tableBody = document.getElementById('workers-table-body');
    const rows = Array.from(tableBody.querySelectorAll('tr')).filter(row => row.style.display !== 'none');
    
  
    const workerButtons = document.querySelectorAll('#workers .btn');
    workerButtons.forEach(button => button.style.display = 'none');

    const data = [];
    const headers = ['ID', 'Имя', 'Фамилия', 'Должность', 'Телефон'];
    data.push(headers);

    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td'));

        if (cells.length < 5) {
            return;
        }

        const workerId = cells[0].innerText;
        const name = cells[1].innerText;
        const sername = cells[2].innerText;
        const position = cells[3].innerText;
        const phone = cells[4].innerText;

        data.push([
            workerId,
            name,
            sername,
            position,
            phone
        ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Работники');
    XLSX.writeFile(workbook, 'workers.xlsx');
    workerButtons.forEach(button => button.style.display = 'inline-block');

    const resetButton = document.getElementById('worker-reset-button');
    const searchInput = document.getElementById('worker-search-input');
    if (!searchInput.value.trim()) {
        resetButton.style.display = 'none';
    }
}