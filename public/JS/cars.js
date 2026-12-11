fetch('http://localhost:3001/cars')
  .then(response => {
    if (!response.ok) {
      console.error('Ошибка сети:', response.status);
      throw new Error('Ошибка сети при запросе к /cars');
    }
    return response.json();
  })
  .then(cars => {
    const tableBody = document.getElementById('cars-table-body');
    tableBody.innerHTML = '';


    cars.sort((a, b) => a.car_id - b.car_id);
    if (cars.length === 0) {
      console.warn('Нет данных о машинах');
      tableBody.innerHTML = '<tr><td colspan="8">Нет данных о машинах</td></tr>';
      return;
    }

    cars.forEach(car => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${car.car_id}</td>
        <td>${car.make}</td>
        <td>${car.model}</td>
        <td>${car.year}</td>
        <td>${car.name}</td>
        <td>${car.sername}</td>
       <td>${car.comment || ''}</td>
        <td>
            <button class="btn" onclick="editCar(this)">Редактировать</button>
            <button class="btn" onclick="deleteCar(this)">Удалить</button>
        </td>
    `;

      tableBody.appendChild(row);
    });
  })
  .catch(error => console.error('Fetch error:', error));

function searchCars() {
  const searchTerm = document.getElementById('car-search-input').value.toLowerCase();
  const rows = document.querySelectorAll('#cars-table-body tr');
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


  const noResultsMessage = document.getElementById('car-no-results-message');
  const resetButton = document.getElementById('car-reset-button');

   if (searchTerm.trim()) {
        noResultsMessage.style.display = resultsFound ? 'none' : 'block';
        resetButton.style.display = 'inline-block';
    } else {
        noResultsMessage.style.display = 'none';
        resetButton.style.display = 'none';
    }
}

function resetCarSearch() {
  document.getElementById('car-search-input').value = '';
  searchCars();
  document.getElementById('car-reset-button').style.display = 'none';
}

function addCar() {
  document.getElementById('mmodal-title').innerText = 'Добавить машину';
  currentCarId = null;
  document.getElementById('make').value = '';
  document.getElementById('model').value = '';
  document.getElementById('year').value = '';
  document.getElementById('carname').value = '';
  document.getElementById('carsername').value = '';
  document.getElementById('comment').value = '';
  document.getElementById('bebebe').setAttribute('onclick', 'saveNewCar()');
  document.getElementById('car-modal').style.display = 'block';
}


function editCar(button) {
  const row = button.closest('tr');
  const cells = row.getElementsByTagName('td');

  currentCarId = cells[0].innerText;
  document.getElementById('mmodal-title').innerText = 'Редактировать машину';
  document.getElementById('make').value = cells[1].innerText;
  document.getElementById('model').value = cells[2].innerText;
  document.getElementById('year').value = cells[3].innerText;
  document.getElementById('carname').value = cells[4].innerText;
  document.getElementById('carsername').value = cells[5].innerText;
  document.getElementById('comment').value = cells[6].innerText;
  document.getElementById('bebebe').setAttribute('onclick', 'saveCar()');
  document.getElementById('car-modal').style.display = 'block';
}


function deleteCar(button) {
  const row = button.closest('tr');
  const cells = row.getElementsByTagName('td');
  const carId = cells[0].innerText;

  const confirmation = confirm(`Вы точно хотите удалить машину с ID: ${carId}?`);
  if (!confirmation) {
    return;
  }

  fetch(`http://localhost:3001/cars/${carId}`, {
    method: 'DELETE'
  })
    .then(response => {
      if (!response.ok) {
        throw new Error('Ошибка при удалении машины');
      }
      row.remove();
    })
    .catch(error => console.error('Ошибка:', error));
}

function validateCarData(carData) {
  let isValid = true;

  // Сброс ошибок
  document.getElementById('cnameError').innerText = '';
  document.getElementById('csurnameError').innerText = '';
  document.getElementById('cyearError').innerText = '';

  // Валидация имени
  const nameRegex = /^[А-ЯЁ][а-яё]+$/;
  if (!nameRegex.test(carData.name)) {
    document.getElementById('cnameError').innerText = 'Имя должно начинаться с большой буквы.';
    isValid = false;
  }

  // Валидация фамилии
  if (!nameRegex.test(carData.sername)) {
    document.getElementById('csurnameError').innerText = 'Фамилия должна начинаться с большой буквы.';
    isValid = false;
  }

  // Валидация года
  const currentYear = new Date().getFullYear();
  if (!carData.year || carData.year < 1886 || carData.year > currentYear) {
    document.getElementById('cyearError').innerText = 'Год должен быть в диапазоне от 1886 до текущего года.';
    isValid = false;
  }

  return isValid;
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

function saveNewCar() {
  const carData = {
    make: document.getElementById('make').value,
    model: document.getElementById('model').value,
    year: parseInt(document.getElementById('year').value),
    name: document.getElementById('carname').value,
    sername: document.getElementById('carsername').value,
    comment: document.getElementById('comment').value,
  };

  console.log('Отправляемые данные:', carData);

  if (!validateCarData(carData)) {
    console.error('Пожалуйста, исправьте ошибки в форме.');
    showNotification('Пожалуйста, исправьте ошибки в форме.');
    return;
  }


  if (!carData.make || !carData.model || !carData.year || isNaN(carData.year) || !carData.name || !carData.sername) {
    console.error('Пожалуйста, заполните все поля.');
    showNotification('Пожалуйста, заполните все поля.');
    return;
  }

  fetch(`http://localhost:3001/clients?name=${carData.name}&sername=${carData.sername}`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Ошибка при проверке клиента');
      }
      return response.json();
    })
    .then(client => {
      console.log('Клиент найден:', client);

      if (!client || client.length === 0) {
        showNotification('Клиент не найден. Пожалуйста, создайте клиента перед добавлением машины.');
        return;
      } else {
        const clientId = client[0].client_id;
        console.log('Добавляем машину с client_id:', clientId);

        fetch('http://localhost:3001/cars', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ...carData, client_id: clientId })
        })
          .then(response => {
            if (!response.ok) {
              return response.text().then(text => {
                throw new Error('Сервер вернул ошибку: ' + text);
              });
            }
            return response.json();
          })
          .then(data => {
            console.log('Добавленная машина:', data);
            console.log('Добавляем машину с client_id:', clientId);
            console.log('Данные перед отправкой на сервер:', {
              make: carData.make,
              model: carData.model,
              year: carData.year,
              client_id: clientId
            });


            const tableBody = document.getElementById('cars-table-body');
            const row = document.createElement('tr');
            row.innerHTML = `
                        <td>${data.car_id}</td>
                        <td>${data.make}</td>
                        <td>${data.model}</td>
                        <td>${data.year}</td>
                        <td>${carData.name}</td>
                        <td>${carData.sername}</td>
                         <td>${data.comment}</td>
                        <td>
                            <button class="btn" onclick="editCar(this)">Редактировать</button>
                            <button class="btn" onclick="deleteCar(this)">Удалить</button>
                        </td>
                    `;
            const existingRows = tableBody.getElementsByTagName('tr');
            let inserted = false;

            for (let i = 0; i < existingRows.length; i++) {
              const existingId = parseInt(existingRows[i].getElementsByTagName('td')[0].innerText);
              if (data.car_id < existingId) {
                tableBody.insertBefore(row, existingRows[i]);
                inserted = true;
                break;
              }
            }


            if (!inserted) {
              tableBody.appendChild(row);
            }

            document.getElementById('car-modal').style.display = 'none';
          })
          .catch(error => {
            console.error('Ошибка:', error);
            showNotification('Произошла ошибка при добавлении машины.');
          });
      }
    })
    .catch(error => {
      console.error('Ошибка при проверке клиента:', error);
      showNotification('Ошибка при проверке клиента: ' + error.message);
    });
}



function saveCar() {
  const carData = {
    make: document.getElementById('make').value.trim(),
    model: document.getElementById('model').value.trim(),
    year: parseInt(document.getElementById('year').value),
    name: document.getElementById('carname').value.trim(),
    sername: document.getElementById('carsername').value.trim(),
    comment: document.getElementById('comment').value.trim(),
  };

  console.log('Данные для отправки:', carData);

  if (!validateCarData(carData)) {
    showNotification('Пожалуйста, заполните все обязательные поля корректно.');
    return;
  }

  if (!carData.make || !carData.model || !carData.year || isNaN(carData.year) || !carData.name || !carData.sername) {
    console.error('Пожалуйста, заполните все поля.');
    showNotification('Пожалуйста, заполните все поля.');
    return;
  }

  fetch(`http://localhost:3001/cars/${currentCarId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(carData),
  })
    .then(response => {
      console.log('Статус ответа:', response.status);
      if (!response.ok) {
        return response.text().then(text => {
          throw new Error('Ошибка при обновлении машины: ' + text);
        });
      }
      return response.json();
    })
    .then(data => {
      const rows = document.querySelectorAll('#cars-table-body tr');
      const rowToUpdate = Array.from(rows).find(row => row.getElementsByTagName('td')[0].innerText === currentCarId);
      const updatedRow = rowToUpdate.cloneNode(true);
      
      updatedRow.innerHTML = `
        <td>${data.car_id}</td>
        <td>${data.make}</td>
        <td>${data.model}</td>
        <td>${data.year}</td>
        <td>${data.name}</td>
        <td>${data.sername}</td>
        <td>${data.comment || ''}</td>
        <td>
            <button class="btn" onclick="editCar(this)">Редактировать</button>
            <button class="btn" onclick="deleteCar(this)">Удалить</button>
        </td>
      `;
  
      rowToUpdate.remove();
      const tableBody = document.getElementById('cars-table-body');
      const existingRows = tableBody.getElementsByTagName('tr');
      let inserted = false;

      for (let i = 0; i < existingRows.length; i++) {
        const existingId = parseInt(existingRows[i].getElementsByTagName('td')[0].innerText);
        if (data.car_id < existingId) {
          tableBody.insertBefore(updatedRow, existingRows[i]);
          inserted = true;
          break;
        }
      }


      if (!inserted) {
        tableBody.appendChild(updatedRow);
      }
      cancelCar();
    })
    .catch(error => console.error('Ошибка:', error));
}

function cancelCar() {
  document.getElementById('car-modal').style.display = 'none';
}

function exportCarsToExcel() {
    const tableBody = document.getElementById('cars-table-body');
    const rows = Array.from(tableBody.querySelectorAll('tr')).filter(row => row.style.display !== 'none');

    const carButtons = document.querySelectorAll('#cars .btn');
    carButtons.forEach(button => button.style.display = 'none');

    const data = [];
    const headers = ['ID', 'Марка', 'Модель', 'Год', 'Имя', 'Фамилия', 'Комментарий'];
    data.push(headers);

    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td'));

        if (cells.length < 7) {
            return;
        }

        const carId = cells[0].innerText;
        const make = cells[1].innerText;
        const model = cells[2].innerText;
        const year = cells[3].innerText;
        const name = cells[4].innerText;
        const sername = cells[5].innerText;
        const comment = cells[6].innerText;

        data.push([
            carId,
            make,
            model,
            year,
            name,
            sername,
            comment
        ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Автомобили');
    XLSX.writeFile(workbook, 'cars.xlsx');
    carButtons.forEach(button => button.style.display = 'inline-block');
    const resetButton = document.getElementById('car-reset-button');
    const searchInput = document.getElementById('car-search-input');
    if (!searchInput.value.trim()) {
        resetButton.style.display = 'none';
    }
}