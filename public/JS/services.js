let currentServiceId = null;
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

fetch('http://localhost:3001/services')
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка сети при запросе к /services');
        }
        return response.json();
    })
    .then(categories => {
        const tableBody = document.getElementById('services-table-body');
        tableBody.innerHTML = '';

        if (categories.length === 0) {
            console.warn('Нет данных об услугах');
            tableBody.innerHTML = '<tr><td colspan="6">Нет данных об услугах</td></tr>';
            return;
        }

        const allServices = [];
        categories.forEach(category => {
            category.services.forEach(service => {
                allServices.push({ ...service, category: category.name });
            });
        });

       
        allServices.sort((a, b) => a.id - b.id);

        allServices.forEach(service => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${service.id}</td>
                <td>${service.name}</td>
                <td>${service.category}</td>
                <td>${service.description}</td>
                <td>${service.cost} руб.</td>
                <td>
                    <button class="btn" onclick="editService(this)">Редактировать</button>
                    <button class="btn" onclick="deleteService(this)">Удалить</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    })
    .catch(error => console.error('Ошибка при загрузке услуг:', error));

function searchServices() {
    const searchTerm = document.getElementById('service-search-input').value.toLowerCase();
    const rows = document.querySelectorAll('#services-table-body tr');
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


    const noResultsMessage = document.getElementById('service-no-results-message');
    const resetButton = document.getElementById('reset-button');

    if (searchTerm.trim()) {
        noResultsMessage.style.display = resultsFound ? 'none' : 'block';
        resetButton.style.display = 'inline-block';
    } else {
        noResultsMessage.style.display = 'none';
        resetButton.style.display = 'none';
    }
}

function resetSearch() {
    document.getElementById('service-search-input').value = '';
    searchServices();
    document.getElementById('reset-button').style.display = 'none';
}

function addService() {
  
    document.getElementById('smodal-title').innerText = 'Добавить услугу';
    currentServiceId = null;
    document.getElementById('serviceName').value = '';
    document.getElementById('serviceCategory').value = '';
    document.getElementById('serviceDescription').value = '';
    document.getElementById('serviceCost').value = '';
    document.getElementById('pypypy').setAttribute('onclick', 'saveNewService()');
    document.getElementById('service-modal').style.display = 'block';
}

function editService(button) {
  
    const row = button.closest('tr');
    const cells = row.getElementsByTagName('td');
    currentServiceId = cells[0].innerText;
    document.getElementById('smodal-title').innerText = 'Редактировать услугу';
    document.getElementById('serviceName').value = cells[1].innerText;
    document.getElementById('serviceCategory').value = cells[2].innerText;
    document.getElementById('serviceDescription').value = cells[3].innerText;
    document.getElementById('pypypy').setAttribute('onclick', 'saveService()');
    document.getElementById('serviceCost').value = cells[4].innerText.replace(' руб.', '');
    document.getElementById('service-modal').style.display = 'block';
}

function deleteService(button) {
    const row = button.closest('tr');
    const cells = row.getElementsByTagName('td');
    const serviceId = cells[0].innerText;

    const confirmation = confirm(`Вы точно хотите удалить услугу с ID: ${serviceId}?`);
    if (!confirmation) {
        return;
    }


    fetch(`http://localhost:3001/services/${serviceId}`, {
        method: 'DELETE'
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка при удалении услуги');
            }
            row.remove();
        })
        .catch(error => console.error('Ошибка:', error));
}

function validateServiceData(serviceData) {
    let valid = true;

    document.getElementById('name-error').style.display = 'none';
    document.getElementById('category-error').style.display = 'none';
    document.getElementById('description-error').style.display = 'none';
    document.getElementById('cost-error').style.display = 'none';


    if (!serviceData.name || !serviceData.category || !serviceData.description || isNaN(serviceData.cost) || serviceData.cost <= 0) {
        valid = false;
        if (!serviceData.name) {
            document.getElementById('name-error').innerText = 'Это поле обязательно для заполнения.';
            document.getElementById('name-error').style.display = 'block';
        }
        if (!serviceData.category) {
            document.getElementById('category-error').innerText = 'Это поле обязательно для заполнения.';
            document.getElementById('category-error').style.display = 'block';
        }
        if (!serviceData.description) {
            document.getElementById('description-error').innerText = 'Это поле обязательно для заполнения.';
            document.getElementById('description-error').style.display = 'block';
        }
        if (isNaN(serviceData.cost) || serviceData.cost <= 0) {
            document.getElementById('cost-error').innerText = 'Цена должна быть положительным числом.';
            document.getElementById('cost-error').style.display = 'block';
        }
    }


    if (serviceData.name.charAt(0) !== serviceData.name.charAt(0).toUpperCase()) {
        valid = false;
        document.getElementById('name-error').innerText = 'Название должно начинаться с большой буквы.';
        document.getElementById('name-error').style.display = 'block';
    }
    if (serviceData.category.charAt(0) !== serviceData.category.charAt(0).toUpperCase()) {
        valid = false;
        document.getElementById('category-error').innerText = 'Категория должна начинаться с большой буквы.';
        document.getElementById('category-error').style.display = 'block';
    }
    if (serviceData.description.charAt(0) !== serviceData.description.charAt(0).toUpperCase()) {
        valid = false;
        document.getElementById('description-error').innerText = 'Описание должно начинаться с большой буквы.';
        document.getElementById('description-error').style.display = 'block';
    }
    if (!isNaN(serviceData.cost) && serviceData.cost > 0) {
        const costString = serviceData.cost.toString();
        const [integerPart, decimalPart = ''] = costString.split('.');

       
        const totalDigits = integerPart.length + decimalPart.length;
        if (totalDigits > 10) {
            valid = false;
            document.getElementById('cost-error').innerText = 'Цена не должна превышать 10 цифр в общей сложности.';
            document.getElementById('cost-error').style.display = 'block';
        }

       
        if (decimalPart.length > 2) {
            valid = false;
            document.getElementById('cost-error').innerText = 'Цена должна содержать не более 2 цифр после запятой.';
            document.getElementById('cost-error').style.display = 'block';
        }

      
        if (serviceData.cost > 99999999.99) {
            valid = false;
            document.getElementById('cost-error').innerText = 'Цена не должна превышать 99999999.99.';
            document.getElementById('cost-error').style.display = 'block';
        }
    }


    return valid;
}

function saveNewService() {
    const serviceData = {
        name: document.getElementById('serviceName').value.trim(),
        category: document.getElementById('serviceCategory').value.trim(),
        description: document.getElementById('serviceDescription').value.trim(),
        cost: parseFloat(document.getElementById('serviceCost').value),
    };

    if (!validateServiceData(serviceData)) {
        return;
    }

    fetch('http://localhost:3001/services', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(serviceData),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Сервер вернул ошибку: ' + response.statusText);
        }
        return response.json();
    })
    .then(data => {
        const tableBody = document.getElementById('services-table-body');
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${data.service_id}</td>
            <td>${data.name}</td>
            <td>${data.category}</td>
            <td>${data.description}</td>
            <td>${data.cost} руб.</td>
            <td>
                <button class="btn" onclick="editService(this)">Редактировать</button>
                <button class="btn" onclick="deleteService(this)">Удалить</button>
            </td>
        `;

       
        const existingRows = tableBody.getElementsByTagName('tr');
        let inserted = false;

        for (let i = 0; i < existingRows.length; i++) {
            const existingId = parseInt(existingRows[i].getElementsByTagName('td')[0].innerText);
            if (data.service_id < existingId) {
                tableBody.insertBefore(row, existingRows[i]);
                inserted = true;
                break;
            }
        }

      
        if (!inserted) {
            tableBody.appendChild(row);
        }

        document.getElementById('service-modal').style.display = 'none';
    })
    .catch(error => {
        console.error('Ошибка:', error);
        showNotification('Произошла ошибка при добавлении услуги.');
    });
}

function saveService() {
    const serviceData = {
        name: document.getElementById('serviceName').value.trim(),
        category: document.getElementById('serviceCategory').value.trim(),
        description: document.getElementById('serviceDescription').value.trim(),
        cost: parseFloat(document.getElementById('serviceCost').value),
    };

    if (!validateServiceData(serviceData)) {
        return;
    }

    fetch(`http://localhost:3001/services/${currentServiceId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(serviceData),
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => {
                throw new Error('Ошибка при сохранении услуги: ' + text);
            });
        }
        return response.json();
    })
    .then(data => {
        const rows = document.querySelectorAll('#services-table-body tr');
        const rowToUpdate = Array.from(rows).find(row => row.getElementsByTagName('td')[0].innerText === currentServiceId);
        const updatedRow = rowToUpdate.cloneNode(true);
        
        updatedRow.innerHTML = `
            <td>${data.service_id}</td>
            <td>${data.name}</td>
            <td>${data.category}</td>
            <td>${data.description}</td>
            <td>${data.cost} руб.</td>
            <td>
                <button class="btn" onclick="editService(this)">Редактировать</button>
                <button class="btn" onclick="deleteService(this)">Удалить</button>
            </td>
        `;

       
        rowToUpdate.remove();
        const tableBody = document.getElementById('services-table-body');
        const existingRows = tableBody.getElementsByTagName('tr');
        let inserted = false;

        for (let i = 0; i < existingRows.length; i++) {
            const existingId = parseInt(existingRows[i].getElementsByTagName('td')[0].innerText);
            if (data.service_id < existingId) {
                tableBody.insertBefore(updatedRow, existingRows[i]);
                inserted = true;
                break;
            }
        }

     
        if (!inserted) {
            tableBody.appendChild(updatedRow);
        }

        document.getElementById('service-modal').style.display = 'none';
    })
    .catch(error => {
        console.error('Ошибка:', error);
        showNotification('Произошла ошибка при редактировании услуги.');
    });
}


function cancelService() {
    document.getElementById('service-modal').style.display = 'none';
}

function exportServicesToExcel() {
    const tableBody = document.getElementById('services-table-body');
    const rows = Array.from(tableBody.querySelectorAll('tr')).filter(row => row.style.display !== 'none');
    
    
    const serviceButtons = document.querySelectorAll('#services .btn');
    serviceButtons.forEach(button => button.style.display = 'none');

    const data = [];
    const headers = ['ID', 'Название', 'Категория', 'Описание', 'Цена'];
    data.push(headers);

    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td'));

        if (cells.length < 5) {
            return;
        }

        const serviceId = cells[0].innerText;
        const name = cells[1].innerText;
        const category = cells[2].innerText;
        const description = cells[3].innerText;
        const cost = cells[4].innerText.replace(' руб.', '');

        data.push([
            serviceId,
            name,
            category,
            description,
            cost
        ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Услуги');
    XLSX.writeFile(workbook, 'services.xlsx');
    serviceButtons.forEach(button => button.style.display = 'inline-block');
    const resetButton = document.getElementById('reset-button');
    const searchInput = document.getElementById('service-search-input');
    if (!searchInput.value.trim()) {
        resetButton.style.display = 'none';
    }
}