function reloadOrders() {
    fetch('http://localhost:3001/orders')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка сети при запросе к /orders');
            }
            return response.json();
        })
        .then(orders => {
            console.log('Данные о заказах:', orders);
            const tableBody = document.getElementById('orders-table-body');
            tableBody.innerHTML = ''; 

            const options = {
                year: 'numeric',
                month: 'long',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            };

            if (orders.length === 0) {
                console.warn('Нет данных о заказах');
                document.getElementById('order-no-results-message').style.display = 'block';
                return;
            }

        
            orders.sort((a, b) => new Date(b.order_date) - new Date(a.order_date));

            displayOrders(orders);

            document.getElementById('order-no-results-message').style.display = 'none';
        })
        .catch(error => {
            console.error('Fetch error:', error);
            document.getElementById('order-no-results-message').style.display = 'block';
        });
}

function confirmOrder(orderId) {
    console.log('Подтверждение заказа ID:', orderId);

    fetch(`/orders/${orderId}/confirm`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ approved: 'yes' }),
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => {
                throw new Error(`Ошибка при подтверждении заказа: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {
        const row = document.querySelector(`tr[data-id="${orderId}"]`);
        if (!row) {
            console.error(`Row with order ID ${orderId} not found.`);
            showNotification('Ошибка: строка заказа не найдена.');
            return;
        }

        row.cells[7].innerText = data.order_status || 'Подтверждён';
        const dateCell = row.cells[6];
        const formattedDate = data.order_date ? new Date(data.order_date).toLocaleString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }) : 'Дата не указана';
        dateCell.innerHTML = `${formattedDate}<br>Подтверждён`;

        const buttons = row.querySelectorAll('button');
        buttons.forEach(button => {
            if (!button.classList.contains('assign-worker-btn') && !button.classList.contains('change-status-btn')) {
                button.remove();
            }
        });

        showNotification('Заказ успешно подтверждён!');
    })
    .catch(error => {
        console.error('Ошибка:', error.message);
        showNotification(`Не удалось подтвердить заказ: ${error.message}. Попробуйте ещё раз.`);
    });
}

function searchOrders() {
    const searchTerm = document.getElementById('order-search-input').value.toLowerCase();
    const rows = document.querySelectorAll('#orders-table-body tr');
    let resultsFound = false;

    rows.forEach(row => {
        const cells = row.getElementsByTagName('td');
        let rowContainsSearchTerm = Array.from(cells).some(cell => cell.innerText.toLowerCase().includes(searchTerm));

        if (rowContainsSearchTerm) {
            row.style.display = '';
            resultsFound = true;
        } else {
            row.style.display = 'none';
        }
    });

    const noResultsMessage = document.getElementById('order-no-results-message');
    const resetButton = document.getElementById('order-reset-button');

    
    if (searchTerm.trim()) {
        noResultsMessage.style.display = resultsFound ? 'none' : 'block';
        resetButton.style.display = 'inline-block';
    } else {
        noResultsMessage.style.display = 'none';
        resetButton.style.display = 'none';
    }
}

function resetOrderSearch() {
    document.getElementById('order-search-input').value = '';
    searchOrders();
    document.getElementById('order-reset-button').style.display = 'none';
}

function changeStatus(orderId) {
    document.getElementById('status-modal').style.display = 'block';
    window.currentOrderId = orderId;
}

function saveStatus() {
    const selectedStatus = document.getElementById('status-select').value;

    fetch(`/orders/${window.currentOrderId}/status`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: selectedStatus }),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка при изменении статуса');
        }
        return response.json();
    })
    .then(data => {
        const row = document.querySelector(`tr[data-id="${window.currentOrderId}"]`);
        if (!row) {
            console.error(`Строка с orderId ${window.currentOrderId} не найдена в DOM`);
            showNotification('Ошибка: строка заказа не найдена. Попробуйте обновить страницу.');
            reloadOrders();
            return;
        }

        if (!row.cells || row.cells.length < 9) {
            console.error(`Недостаточно ячеек в строке для orderId ${window.currentOrderId}. Ожидается 9 ячеек, найдено: ${row.cells ? row.cells.length : 0}`);
            console.log('Содержимое строки:', row.innerHTML);
            showNotification('Ошибка: некорректная структура строки заказа. Попробуйте обновить страницу.');
            reloadOrders();
            return;
        }

        const updatedStatus = data.status || data.order_status || selectedStatus;
        row.cells[7].innerHTML = `${updatedStatus}<br><button class="btn change-status-btn" onclick="changeStatus(${window.currentOrderId})">Изменить статус</button>`;

        const updatedPaymentStatus = data.payment_status || 'no';
        row.cells[8].innerText = updatedPaymentStatus === 'yes' ? 'Оплачено' : 'Не оплачено';

        if (updatedStatus === 'Выполнен' || updatedStatus === 'Отменен') {
            const buttons = row.querySelectorAll('button');
            buttons.forEach(button => button.remove());
        }

        showNotification('Статус успешно изменён!');
        closeModal('status-modal');
    })
    .catch(error => {
        console.error('Ошибка:', error);
        showNotification('Не удалось изменить статус. Попробуйте ещё раз.');
    });
}


function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    if (modalId === 'date-modal') {
        document.getElementById('datetimeError').innerText = '';
    }
}

function changeDate(orderId) {
    document.getElementById('date-modal').style.display = 'block';
    window.currentOrderId = orderId;
}

function saveDate() {
    const selectedDate = document.getElementById('odate').value;
    const selectedTime = document.getElementById('otime').value;

    if (!selectedDate || !selectedTime) {
        document.getElementById('datetimeError').innerText = 'Пожалуйста, выберите дату и время.';
        return;
    }

    const fullDateTime = `${selectedDate}T${selectedTime}`; 

    fetch(`/orders/${window.currentOrderId}/date`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ order_date: fullDateTime }),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка при изменении даты');
        }
        return response.json();
    })
    .then(data => {
       
        fetch('http://localhost:3001/orders')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Ошибка сети при запросе к /orders');
                }
                return response.json();
            })
            .then(orders => {
             
                orders.sort((a, b) => new Date(b.order_date) - new Date(a.order_date));
               
                displayOrders(orders);
                showNotification('Дата успешно изменена!');
                closeModal('date-modal');
            })
            .catch(error => {
                console.error('Ошибка при обновлении таблицы:', error);
                showNotification('Не удалось обновить таблицу после изменения даты. Попробуйте ещё раз.');
            });
    })
    .catch(error => {
        console.error('Ошибка:', error);
        showNotification('Не удалось изменить дату. Попробуйте ещё раз.');
    });
}


function assignWorker(orderId) {
    console.log('Функция assignWorker вызвана для заказа ID:', orderId);
    window.currentOrderId = orderId;

    fetch('/workers')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка при загрузке работников');
            }
            return response.json();
        })
        .then(workers => {
            const container = document.getElementById('workers-container');
            container.innerHTML = '';

            if (workers.length > 0) {
                workers.forEach(worker => {
                    const listItem = document.createElement('li');
                    listItem.textContent = `${worker.name} ${worker.sername}`;

                    const assignButton = document.createElement('button');
                    assignButton.textContent = 'Назначить';
                    assignButton.onclick = () => {
                        appointWorker(worker.worker_id, orderId);
                    };

                    listItem.appendChild(assignButton);
                    container.appendChild(listItem);
                });
            } else {
                const listItem = document.createElement('li');
                listItem.textContent = 'Нет доступных работников';
                container.appendChild(listItem);
            }

            document.getElementById('worker-list').style.display = 'block';
        })
        .catch(error => console.error('Ошибка при загрузке работников:', error));
}

function closeWorkerList() {
    document.getElementById('worker-list').style.display = 'none';
}

function appointWorker(workerId, orderId) {
    console.log('Назначение работника с ID:', workerId);

    fetch(`/orders/${orderId}/assign`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ worker_id: workerId }),
    })
    .then(response => {
        console.log('Response status:', response.status);
        if (!response.ok) {
            throw new Error('Ошибка при назначении работника');
        }
        return response.json();
    })
    .then(data => {
        console.log('Assigned worker data:', data);
        const row = document.querySelector(`tr[data-id="${orderId}"]`);
        if (row) {
            row.cells[5].innerHTML = `
                ${data.worker_name || 'Не назначен'}<br>
                ${data.worker_sername || ''}<br>
                ${data.worker_phone || ''}<br>
                <button class="btn assign-worker-btn" onclick="assignWorker(${orderId})">Назначить работника</button>
            `;
        }
        const messageContainer = document.createElement('div');
        messageContainer.innerText = 'Работник успешно назначен!';
        messageContainer.style.color = 'green';
        messageContainer.style.margin = '10px 0';
        document.getElementById('worker-list').appendChild(messageContainer);
        closeWorkerList();
    })
    .catch(error => {
        console.error('Ошибка:', error);
        showNotification('Не удалось назначить работника. Попробуйте еще раз.');
    });
}

function clientConfirmOrder(orderId, action) {
    console.log(`Клиент выполняет действие ${action} для заказа ID: ${orderId}`);

    let bodyData = {};
    if (action === 'confirm') {
        bodyData = { approved: 'yes' };
    } else if (action === 'callback') {
        bodyData = { approved: 'callback', comment: 'Перезвонить' };
    } else {
        showNotification('Неверное действие.');
        return;
    }

    fetch(`/api/${action}-order/${orderId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyData),
    })
        .then(response => {
            if (!response.ok) {
                throw new Error(`Ошибка при выполнении действия ${action}`);
            }
            return response.json();
        })
        .then(data => {
            showNotification(`Заказ успешно ${action === 'confirm' ? 'подтверждён' : 'отмечен для перезвона'}!`);
            window.location.href = action === 'confirm' ? '/confirmation.html' : '/callback-confirmation.html';
        })
        .catch(error => {
            console.error('Ошибка:', error);
            showNotification(`Не удалось выполнить действие ${action}. Попробуйте ещё раз.`);
        });
}

function filterOrders() {
    const statusFilter = document.getElementById('order-status-filter').value;
    const workerFilter = document.getElementById('worker-filter').value;
    const dateConfirmedFilter = document.getElementById('date-confirmed-filter').value;
    const tomorrowFilter = document.getElementById('tomorrow-filter').value;
    console.log('Фильтры:', { statusFilter, workerFilter, dateConfirmedFilter, tomorrowFilter });

  
    const areFiltersApplied = 
        statusFilter !== 'all' ||
        workerFilter !== 'all' ||
        dateConfirmedFilter !== 'all' ||
        tomorrowFilter !== 'all';

 
    document.getElementById('active-filters').style.display = areFiltersApplied ? 'block' : 'none';

    fetch('http://localhost:3001/orders')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка сети при запросе к /orders');
            }
            return response.json();
        })
        .then(orders => {
            const filteredOrders = orders.filter(order => {
                const matchesStatus = statusFilter === 'all' || order.order_status === statusFilter;
                const hasWorker = order.worker_name !== null && order.worker_name !== undefined && order.worker_name.trim() !== '';
                const matchesWorker = workerFilter === 'all' || 
                                      (workerFilter === 'assigned' && hasWorker) || 
                                      (workerFilter === 'null' && !hasWorker);
                const matchesDateConfirmed = dateConfirmedFilter === 'all' ||
                    (dateConfirmedFilter === 'yes' && order.approved === 'yes') ||
                    (dateConfirmedFilter === 'no' && order.approved === 'no') ||
                    (dateConfirmedFilter === 'callback' && order.approved === 'callback');
                let matchesTomorrow = tomorrowFilter === 'all';
                if (tomorrowFilter === 'tomorrow' && order.order_date) {
                    const tomorrowDate = new Date();
                    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
                    const startOfTomorrow = new Date(tomorrowDate.setHours(0, 0, 0, 0));
                    const endOfTomorrow = new Date(tomorrowDate.setHours(23, 59, 59, 999));
                    const orderDate = new Date(order.order_date);
                    matchesTomorrow = orderDate >= startOfTomorrow && orderDate <= endOfTomorrow;
                } else if (tomorrowFilter === 'tomorrow' && !order.order_date) {
                    matchesTomorrow = false;
                }

                return matchesStatus && matchesWorker && matchesDateConfirmed && matchesTomorrow;
            });

            displayOrders(filteredOrders);
        })
        .catch(error => {
            console.error('Fetch error:', error);
            document.getElementById('order-no-results-message').style.display = 'block';
        });
}

function displayOrders(orders) {
    const tableBody = document.getElementById('orders-table-body');
    tableBody.innerHTML = '';

    if (orders.length === 0) {
        document.getElementById('order-no-results-message').style.display = 'block';
        return;
    } else {
        document.getElementById('order-no-results-message').style.display = 'none';
    }

    const options = {
        year: 'numeric',
        month: 'long',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    };

    orders.forEach(order => {
        const formattedDate = order.order_date ? new Date(order.order_date).toLocaleString('ru-RU', options) : 'Дата не указана';
        const row = document.createElement('tr');
        row.setAttribute('data-id', order.order_id);
        const isConfirmed = order.approved === 'yes' || order.approved === 'callback';
        const confirmButton = isConfirmed 
            ? (order.approved === 'callback' ? `<button class="btn confirm-btn" data-order-id="${order.order_id}">Подтвердить</button>` : 'Подтверждён')
            : `<button class="btn confirm-btn" data-order-id="${order.order_id}">Подтвердить</button>`;
        row.innerHTML = `
            <td>${order.order_id}</td>
            <td>
                <span>${order.order_name}</span><br>
                <span>${order.order_sername}</span><br>
                <span>${order.order_phone}</span><br>
                <span>${order.order_email}</span>
            </td>
            <td>${order.car_make}<br>${order.car_model}<br>${order.car_year}</td>
            <td>${order.comment || ''}</td>
            <td>${order.service_name}<br>${order.service_category}<br>${order.service_cost}</td>
            <td>
                ${order.worker_name || 'Не назначен'}<br>
                ${order.worker_sername || ''}<br>
                ${order.worker_phone || ''}
                <button class="btn assign-worker-btn" onclick="assignWorker(${order.order_id})">Назначить работника</button>
            </td>
            <td>
                ${formattedDate}
                <button class="btn change-date-btn" onclick="changeDate(${order.order_id})">Изменить дату</button>
                ${confirmButton}
                ${order.approved === 'callback' ? '<br>Перезвонить' : ''}
            </td>
            <td>
                ${order.order_status || 'Не указан'}
                <button class="btn change-status-btn" onclick="changeStatus(${order.order_id})">Изменить статус</button>
            </td>
            <td>${order.payment_status === 'yes' ? 'Оплачено' : 'Не оплачено'}</td>
        `;

        if (order.order_status === 'Выполнен' || order.order_status === 'Отменен') {
            const buttons = row.querySelectorAll('button');
            buttons.forEach(button => button.remove());
        } else if (isConfirmed) {
            const buttons = row.querySelectorAll('button');
            buttons.forEach(button => {
                if (
                    (order.approved === 'yes' && 
                     !button.classList.contains('assign-worker-btn') && 
                     !button.classList.contains('change-status-btn')) || 
                    (order.approved === 'callback' && 
                     !button.classList.contains('confirm-btn') && 
                     !button.classList.contains('change-date-btn') && 
                     !button.classList.contains('assign-worker-btn') && 
                     !button.classList.contains('change-status-btn'))
                ) {
                    button.remove();
                }
            });
        }

        tableBody.appendChild(row);
    });

    document.querySelectorAll('.confirm-btn').forEach(button => {
        button.addEventListener('click', () => {
            const orderId = button.dataset.orderId;
            if (!orderId || orderId === 'undefined') {
                console.error('Некорректный orderId:', orderId);
                showNotification('Ошибка: ID заказа не определён. Попробуйте перезагрузить страницу.');
                return;
            }
            confirmOrder(orderId);
        });
    });
}

function exportToExcel() {
    const tableBody = document.getElementById('orders-table-body');
    const rows = Array.from(tableBody.querySelectorAll('tr')).filter(row => row.style.display !== 'none');
    
 
    const orderButtons = document.querySelectorAll('#orders .btn');
    orderButtons.forEach(button => button.style.display = 'none');

    const data = [];
    const headers = ['ID', 'Имя', 'Фамилия', 'Телефон', 'Email', 'Марка', 'Модель', 'Год', 'Комментарий', 'Услуга', 'Категория услуги', 'Стоимость', 'Имя', 'Фамилия', 'Телефон', 'Дата', 'Статус', 'Статус оплаты'];
    data.push(headers);

    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td'));

        if (cells.length < 9) {
            return;
        }

        const clientInfo = cells[1].innerText.split('\n');
        const clientName = clientInfo[0] || '';
        const clientSurname = clientInfo[1] || '';
        const clientPhone = clientInfo[2] || '';
        const clientEmail = clientInfo[3] || '';

        const carInfo = cells[2].innerText.split('\n');
        const carMake = carInfo[0] || '';
        const carModel = carInfo[1] || '';
        const carYear = carInfo[2] || '';

        const serviceInfo = cells[4].innerText.split('\n');
        const serviceName = serviceInfo[0] || '';
        const serviceCategory = serviceInfo[1] || '';
        const serviceCost = serviceInfo[2] || '';

        const workerInfo = cells[5].innerText.split('\n');
        const workerName = workerInfo[0] || 'Не назначен';
        const workerSurname = workerInfo[1] || '';
        const workerPhone = workerInfo[2] || '';

        const comment = cells[3].innerText || '';
        const dateInfo = cells[6].innerText;
        const statusInfo = cells[7].innerText;
        const pay = cells[8].innerText;

        data.push([
            cells[0].innerText,
            clientName,
            clientSurname,
            clientPhone,
            clientEmail,
            carMake,
            carModel,
            carYear,
            comment,
            serviceName,
            serviceCategory,
            serviceCost,
            workerName,
            workerSurname,
            workerPhone,
            dateInfo,
            statusInfo,
            pay
        ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Заказы');
    XLSX.writeFile(workbook, 'orders.xlsx');
    orderButtons.forEach(button => button.style.display = 'inline-block');
    const resetButton = document.getElementById('order-reset-button');
    const searchInput = document.getElementById('order-search-input');
    if (!searchInput.value.trim()) {
        resetButton.style.display = 'none';
    }
}
function resetFilters() {
   
    document.getElementById('order-status-filter').value = 'all';
    document.getElementById('worker-filter').value = 'all';
    document.getElementById('date-confirmed-filter').value = 'all';
    document.getElementById('tomorrow-filter').value = 'all';
    
  
    document.getElementById('order-search-input').value = '';
    

    document.getElementById('active-filters').style.display = 'none';
    
   
    document.getElementById('order-reset-button').style.display = 'none';

 
    reloadOrders();
}

reloadOrders();  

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