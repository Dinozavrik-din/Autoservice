fetch('http://localhost:3001/clients')
  .then(response => {
    if (!response.ok) {
      throw new Error('Ошибка сети при запросе к /clients');
    }
    return response.json();
  })
  .then(clients => {
    console.log('Данные о пользователях:', clients);
    const tableBody = document.getElementById('clients-table-body');
    tableBody.innerHTML = ''; 

    if (clients.length === 0) {
      console.warn('Нет данных о пользователях');
      tableBody.innerHTML = '<tr><td colspan="6">Нет данных о пользователях</td></tr>';
      return;
    }


    clients.sort((a, b) => a.client_id - b.client_id);

    clients.forEach(client => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${client.client_id}</td>
        <td>${client.name}</td>
        <td>${client.sername}</td>
        <td>${client.phone}</td>
        <td>${client.email}</td>
        <td>
         <!-- <button class="btn" onclick="editUser(this)">Редактировать</button>-->
          <button class="btn" onclick="deleteUser(this)">Удалить</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  })
  .catch(error => console.error('Fetch error:', error));

let currentUserId = null; 

function searchUsers() {
  const searchTerm = document.getElementById('search-input').value.toLowerCase();
  const rows = document.querySelectorAll('#clients-table-body tr');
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

  const noResultsMessage = document.getElementById('user-no-results-message');
  const resetButton = document.getElementById('user-reset-button');

   if (searchTerm.trim()) {
        noResultsMessage.style.display = resultsFound ? 'none' : 'block';
        resetButton.style.display = 'inline-block';
    } else {
        noResultsMessage.style.display = 'none';
        resetButton.style.display = 'none';
    }
}

function resetUserSearch() {
  document.getElementById('search-input').value = '';
  searchUsers();
  document.getElementById('user-reset-button').style.display = 'none';
}

function addUser() {
  document.getElementById('umodal-title').innerText = 'Добавить пользователя';
  currentUserId = null; 
  
  document.getElementById('uname').value = '';
  document.getElementById('username').value = '';
  document.getElementById('uphone').value = '';
  document.getElementById('uemail').value = '';
  document.getElementById('user-modal').style.display = 'block'; 
}

/*
function editUser(button) {
 
  const row = button.closest('tr');
  const cells = row.getElementsByTagName('td');
  document.getElementById('upassword').value = generateRandomPassword(8);
  currentUserId = cells[0].innerText;
  document.getElementById('umodal-title').innerText = 'Редактировать пользователя';
  document.getElementById('uname').value = cells[1].innerText;
  document.getElementById('username').value = cells[2].innerText;
  document.getElementById('uphone').value = cells[3].innerText;
  document.getElementById('uemail').value = cells[4].innerText;
  document.getElementById('user-modal').style.display = 'block';
}*/

function deleteUser(button) {
  const row = button.closest('tr');
  const cells = row.getElementsByTagName('td');
  const userId = cells[0].innerText;

  const confirmation = confirm(`Вы точно хотите удалить пользователя с ID: ${userId}?`);
  if (!confirmation) {
      return; 
  }

  console.log(`Попытка удалить клиента с id: ${userId}`); 

  fetch(`http://localhost:3001/clients/${userId}`, {
      method: 'DELETE'
  })
  .then(response => {
      if (!response.ok) {
          throw new Error('Ошибка при удалении пользователя');
      }
      row.remove(); 
  })
  .catch(error => console.error('Ошибка:', error));
}

function validateForm() {
  let valid = true;
  

  document.getElementById('nameError').innerText = '';
  document.getElementById('surnameError').innerText = '';
  document.getElementById('telError').innerText = '';
  document.getElementById('emailError').innerText = '';

  const phone = document.getElementById('uphone').value;
  const name = document.getElementById('uname').value;
  const sername = document.getElementById('username').value;
  const email = document.getElementById('uemail').value;

  // Валидация имени
  const nameRegex = /^[А-ЯЁ][а-яё]+$/;
  if (!nameRegex.test(name)) {
    document.getElementById('nameError').innerText = 'Имя должно начинаться с большой буквы и содержать только русские буквы.';
    valid = false;
  }
  if (name.length > 50) {
        document.getElementById('nameError').innerText = 'Имя не должно превышать 50 символов';
        return;
    }
  
  // Валидация фамилии
  if (!nameRegex.test(sername)) {
    document.getElementById('surnameError').innerText = 'Фамилия должна начинаться с большой буквы и содержать только русские буквы.';
    valid = false;
  }
  if (sername.length > 50) {
        document.getElementById('surnameError').innerText = 'Фамилия не должна превышать 50 символов';
        return;
    }

  // Валидация телефона
  const phoneRegex = /^\+375\d{9}$/;
  if (!phoneRegex.test(phone)) {
    document.getElementById('telError').innerText = 'Телефон должен начинаться с +375 и содержать 13 цифр.';
    valid = false;
  }
  if (!/^\+?\d{0,13}$/.test(phone)) {
        document.getElementById('telError').innerText = 'Телефон должен содержать только цифры и может начинаться с + (максимум 15 символов)';
        return;
    }


  // Валидация электронной почты
  const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|mail\.ru|yandex\.ru|[a-zA-Z0-9.-]{2,})$/;
  if (!emailRegex.test(email)) {
    document.getElementById('emailError').innerText = 'Некорректный формат почты. Используйте формат: example@gmail.com';
    valid = false;
  }
  if (email.length > 100) {
        document.getElementById('emailError').innerText = 'Email не должен превышать 100 символов';
        return;
    }

  return valid; 
}


function saveUser() {
  if (!validateForm()) {
      return; 
  }

  const user = {
      name: document.getElementById('uname').value,
      sername: document.getElementById('username').value,
      phone: document.getElementById('uphone').value,
      email: document.getElementById('uemail').value,
  };

  document.getElementById('telError').innerText = '';


  fetch(`http://localhost:3001/clients/check-phone?phone=${encodeURIComponent(user.phone)}`)
      .then(response => {
          if (response.status === 409) {
              document.getElementById('telError').innerText = 'Пользователь с таким номером телефона уже существует.';
              return Promise.reject('Duplicate phone number');
          } else if (!response.ok) {
              throw new Error('Ошибка при проверке телефона');
          }

          const method = currentUserId ? 'PUT' : 'POST'; 
          const url = currentUserId ? `http://localhost:3001/clients/${currentUserId}` : 'http://localhost:3001/clients';

          return fetch(url, {
              method: method,
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify(user)
          });
      })
      .then(response => {
          if (!response.ok) {
              throw new Error('Ошибка при сохранении пользователя');
          }
          return response.json();
      })
      .then(data => {
          updateClientTable(data); 
          cancel(); 
      })
      .catch(error => {
          console.error('Ошибка:', error);
      });
}


function updateClientTable(data) {
  const tableBody = document.getElementById('clients-table-body');

  if (currentUserId) {
 
      const rows = document.querySelectorAll('#clients-table-body tr');
      rows.forEach(row => {
          const cells = row.getElementsByTagName('td');
          if (cells[0].innerText == currentUserId) {
              cells[1].innerText = data.name;
              cells[2].innerText = data.sername;
              cells[3].innerText = data.phone;
              cells[4].innerText = data.email;
          }
      });
  } else {
    
      const row = document.createElement('tr');
      row.innerHTML = `
          <td>${data.client_id}</td>
          <td>${data.name}</td>
          <td>${data.sername}</td>
          <td>${data.phone}</td>
          <td>${data.email}</td>
          <td>
              <button class="btn" onclick="deleteUser(this)">Удалить</button>
          </td>
      `;

      
      const existingRows = tableBody.getElementsByTagName('tr');
      let inserted = false;

      for (let i = 0; i < existingRows.length; i++) {
          const existingId = parseInt(existingRows[i].getElementsByTagName('td')[0].innerText);
          if (data.client_id < existingId) {
              tableBody.insertBefore(row, existingRows[i]);
              inserted = true;
              break;
          }
      }

      if (!inserted) {
          tableBody.appendChild(row);
      }
  }
}

function cancel() {
  document.getElementById('user-modal').style.display = 'none';
  document.getElementById('upassword').value = '';
  document.getElementById('uname').value = '';
  document.getElementById('username').value = '';
  document.getElementById('uphone').value = '';
  document.getElementById('uemail').value = '';
}

function exportClientsToExcel() {
    const tableBody = document.getElementById('clients-table-body');
    const rows = Array.from(tableBody.querySelectorAll('tr')).filter(row => row.style.display !== 'none');
    
    // Скрываем только кнопки в секции "Пользователи"
    const userButtons = document.querySelectorAll('#users .btn');
    userButtons.forEach(button => button.style.display = 'none');

    const data = [];
    const headers = ['ID', 'Имя', 'Фамилия', 'Телефон', 'Email'];
    data.push(headers);

    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td'));

        if (cells.length < 5) {
            return;
        }

        const clientId = cells[0].innerText;
        const name = cells[1].innerText;
        const sername = cells[2].innerText;
        const phone = cells[3].innerText;
        const email = cells[4].innerText;

        data.push([
            clientId,
            name,
            sername,
            phone,
            email
        ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Клиенты');
    XLSX.writeFile(workbook, 'clients.xlsx');
    userButtons.forEach(button => button.style.display = 'inline-block');

   
    const resetButton = document.getElementById('user-reset-button');
    const searchInput = document.getElementById('search-input');
    if (!searchInput.value.trim()) {
        resetButton.style.display = 'none';
    }
}