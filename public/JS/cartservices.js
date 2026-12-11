fetch('http://localhost:3001/services')
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка сети при запросе к /services');
        }
        return response.json();
    })
    .then(categories => {
        const container = document.getElementById('services-container');
        container.innerHTML = '';

        if (!categories || categories.length === 0) {
            console.warn('Нет данных об услугах');
            container.innerHTML = '<tr><td colspan="4">Нет данных об услугах</td></tr>';
            return;
        }

        categories.forEach(category => {
          
            const categoryRow = document.createElement('tr');
            categoryRow.innerHTML = `
                <td colspan="5"><strong>${category.name}</strong></td>
            `;
            container.appendChild(categoryRow);

            
            category.services.forEach(service => {
                const serviceRow = document.createElement('tr');
                serviceRow.innerHTML = `
                    <td>${service.name}</td>
                    <td>${service.description}</td>
                    <td>${service.cost} руб.</td>
                    <td><button class="button" data-service-id="${service.id}">Записаться</button></td>
                `;
                container.appendChild(serviceRow);
            });
        });

        const buttons = document.querySelectorAll('.button');
        buttons.forEach(button => {
            button.addEventListener('click', handleBookingClick);
        });
    })
    .catch(error => console.error('Ошибка при загрузке услуг:', error));

function handleBookingClick(event) {
    const serviceId = event.target.getAttribute('data-service-id');
    const isLoggedIn = localStorage.getItem('client_id');

    window.location.href = `orderform.html?service_id=${serviceId}`;
}


function searchServices() {
    const searchTerm = document.getElementById('service-search-input-cart').value.toLowerCase();
    const rows = document.querySelectorAll('#services-container tr');
    let resultsFound = false;
    let lastCategory = '';

    rows.forEach(row => {
        const cells = row.getElementsByTagName('td');
        let rowContainsSearchTerm = false;


        for (let i = 0; i < cells.length; i++) {
            const cellText = cells[i].innerText.toLowerCase();
            if (cellText.includes(searchTerm)) {
                rowContainsSearchTerm = true;
                break;
            }
        }

        if (rowContainsSearchTerm) {
            row.style.display = '';
            resultsFound = true;
            lastCategory = cells[0].innerText;
        } else {
            row.style.display = 'none';
        }
    });




    const resetButton = document.getElementById('reset-button');
    const noResultsMessage = document.getElementById('service-no-results-message');

  

     if (searchTerm.trim()) {
        noResultsMessage.style.display = resultsFound ? 'none' : 'block';
        resetButton.style.display = 'inline-block';
    } else {
        noResultsMessage.style.display = 'none';
        resetButton.style.display = 'none';
    }
}

function resetSearch() {
    document.getElementById('service-search-input-cart').value = '';
    searchServices();
    document.getElementById('reset-button').style.display = 'none';
    document.getElementById('service-no-results-message').style.display = 'none';
}


document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const serviceId = params.get('service_id');


    if (serviceId) {
        const serviceSelect = document.getElementById('oservice');
        const options = serviceSelect.options;


        for (let i = 0; i < options.length; i++) {
            if (options[i].value === serviceId) {
                serviceSelect.selectedIndex = i;
                break;
            }
        }


        const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
        if (selectedOption) {
            console.log('Выбранная услуга:', selectedOption.text);
        }
    }


    try {
        const response = await fetch('http://localhost:3001/services');
        if (!response.ok) {
            throw new Error('Ошибка при загрузке услуг');
        }
        const categories = await response.json();

        categories.forEach(category => {
            const optgroup = document.createElement('optgroup');
            optgroup.label = category.name;

            category.services.forEach(service => {
                const option = document.createElement('option');
                option.value = service.id;
                option.textContent = service.name;
                optgroup.appendChild(option);
            });

            serviceSelect.appendChild(optgroup);
        });
    } catch (error) {
        console.error('Ошибка при загрузке услуг:', error);
    }
});

