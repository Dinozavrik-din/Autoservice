const carMakes = [
    "Toyota", "Honda", "Ford", "Chevrolet", "Nissan",
    "Volkswagen", "Hyundai", "Kia", "Subaru", "Mazda",
    "BMW", "Mercedes-Benz", "Audi", "Lexus", "Jaguar",
    "Porsche", "Fiat", "Land Rover", "Chrysler", "Dodge",
    "Tesla", "Volvo", "Mitsubishi", "Peugeot", "Renault",
    "Skoda", "Buick", "Infiniti", "Acura", "Citroën",
    "Opel", "Seat", "Alfa Romeo", "Ferrari", "Lamborghini",
    "Maserati", "Bentley", "Rolls-Royce", "Aston Martin", "McLaren",
    "Jeep", "Ram", "GMC", "Cadillac", "Lincoln",
    "Genesis", "Suzuki", "Isuzu", "Daihatsu", "Dacia",
    "Lancia", "Mini", "Smart", "SsangYong", "Chery",
    "Geely", "BYD", "Great Wall", "Haval", "MG",
    "Rover", "Saab", "Daewoo", "Proton", "Lada",
    "NIO", "XPeng", "Li Auto", "VinFast", "Rivian",
    "Lucid", "Fisker", "Polestar", "Lightyear", "Aptera"
];

const carModels = {
    "Toyota": ["Camry", "Corolla", "RAV4", "Hilux", "Yaris", "Land Cruiser", "Prius", "Avalon", "Sienna", "Tacoma", "Tundra", "4Runner", "Highlander", "Sequoia", "Supra"],
    "Honda": ["Civic", "Accord", "CR-V", "Fit", "Pilot", "HR-V", "Odyssey", "Ridgeline", "Insight", "Passport", "Clarity", "NSX"],
    "Ford": ["Focus", "Mustang", "Explorer", "F-150", "Escape", "Fiesta", "Edge", "Bronco", "Ranger", "Expedition", "Fusion", "Transit", "EcoSport", "Mach-E"],
    "Chevrolet": ["Impala", "Malibu", "Equinox", "Tahoe", "Silverado", "Traverse", "Blazer", "Camaro", "Corvette", "Suburban", "Colorado", "Spark", "Volt", "Bolt"],
    "Nissan": ["Altima", "Maxima", "Rogue", "Sentra", "Murano", "Pathfinder", "Leaf", "Versa", "Titan", "Frontier", "Kicks", "Armada", "GT-R", "Z"],
    "Volkswagen": ["Golf", "Passat", "Tiguan", "Jetta", "Atlas", "Beetle", "Polo", "Touareg", "Arteon", "ID.3", "ID.4", "T-Roc", "Taos", "Sharan"],
    "Hyundai": ["Elantra", "Sonata", "Tucson", "Santa Fe", "Kona", "Veloster", "Palisade", "Ioniq", "Nexo", "Venue", "Accent", "Creta", "Staria", "Bayon"],
    "Kia": ["Forte", "Optima", "Sportage", "Sorento", "Soul", "Telluride", "Stinger", "Rio", "Seltos", "Niro", "EV6", "Carnival", "Picanto", "Cerato"],
    "Subaru": ["Impreza", "Outback", "Forester", "Crosstrek", "Legacy", "Ascent", "WRX", "BRZ", "Solterra", "XV"],
    "Mazda": ["Mazda3", "Mazda6", "CX-5", "CX-9", "MX-5 Miata", "CX-30", "CX-50", "CX-3", "RX-8", "BT-50"],
    "BMW": ["3 Series", "5 Series", "X3", "X5", "7 Series", "Z4", "1 Series", "4 Series", "X1", "X7", "i4", "iX", "M3", "M5", "8 Series"],
    "Mercedes-Benz": ["C-Class", "E-Class", "GLC", "GLE", "S-Class", "A-Class", "B-Class", "GLA", "GLB", "GLS", "AMG GT", "EQS", "EQC", "SL", "CLA"],
    "Audi": ["A3", "A4", "Q5", "Q7", "A6", "Q8", "A1", "A5", "Q3", "Q2", "e-tron", "RS3", "S4", "TT", "R8"],
    "Lexus": ["ES", "RX", "NX", "GX", "LS", "UX", "IS", "RC", "LC", "LX", "RZ", "LM"],
    "Jaguar": ["XE", "XF", "F-PACE", "E-PACE", "I-PACE", "F-Type", "XJ"],
    "Porsche": ["911", "Cayenne", "Macan", "Panamera", "Boxster", "Taycan", "718 Cayman"],
    "Fiat": ["500", "Panda", "Tipo", "500X", "500L", "124 Spider", "Doblò"],
    "Land Rover": ["Defender", "Discovery", "Range Rover", "Evoque", "Range Rover Sport", "Velar", "Discovery Sport"],
    "Chrysler": ["300", "Pacifica", "Voyager"],
    "Dodge": ["Charger", "Challenger", "Durango", "Journey", "Viper", "Caravan"],
    "Tesla": ["Model S", "Model 3", "Model X", "Model Y", "Cybertruck", "Roadster"],
    "Volvo": ["S60", "S90", "XC40", "XC60", "XC90", "V60", "V90", "C40"],
    "Mitsubishi": ["Outlander", "Eclipse Cross", "ASX", "Mirage", "Lancer", "Pajero", "L200"],
    "Peugeot": ["208", "308", "3008", "5008", "108", "2008", "508", "4008"],
    "Renault": ["Clio", "Megane", "Captur", "Koleos", "Zoe", "Twingo", "Kadjar", "Arkana"],
    "Skoda": ["Octavia", "Fabia", "Kodiaq", "Superb", "Karoq", "Scala", "Kamiq", "Rapid"],
    "Buick": ["Enclave", "Encore", "LaCrosse", "Regal", "Envision", "Verano"],
    "Infiniti": ["Q50", "Q60", "QX50", "QX80", "QX60", "QX30"],
    "Acura": ["TLX", "RDX", "MDX", "NSX", "ILX", "RLX"],
    "Citroën": ["C3", "C4", "C5 Aircross", "Berlingo", "C1", "C-Elysée", "Jumpy", "SpaceTourer"],
    "Opel": ["Corsa", "Astra", "Insignia", "Crossland", "Grandland", "Mokka", "Zafira"],
    "Seat": ["Ibiza", "Leon", "Ateca", "Arona", "Tarraco", "Alhambra"],
    "Alfa Romeo": ["Giulia", "Stelvio", "Tonale", "4C", "Giulietta"],
    "Ferrari": ["488", "812 Superfast", "SF90 Stradale", "Portofino", "Roma", "F8 Tributo", "Purosangue"],
    "Lamborghini": ["Aventador", "Huracán", "Urus", "Gallardo", "Sian"],
    "Maserati": ["Ghibli", "Levante", "Quattroporte", "GranTurismo", "MC20"],
    "Bentley": ["Continental GT", "Bentayga", "Flying Spur", "Mulsanne"],
    "Rolls-Royce": ["Phantom", "Ghost", "Wraith", "Cullinan", "Dawn"],
    "Aston Martin": ["DB11", "Vantage", "DBX", "Valkyrie", "Vanquish"],
    "McLaren": ["720S", "GT", "Artura", "P1", "570S", "Senna"],
    "Jeep": ["Wrangler", "Cherokee", "Grand Cherokee", "Compass", "Renegade", "Gladiator"],
    "Ram": ["1500", "2500", "3500", "ProMaster"],
    "GMC": ["Sierra", "Yukon", "Terrain", "Acadia", "Canyon"],
    "Cadillac": ["Escalade", "CT4", "CT5", "XT4", "XT5", "XT6"],
    "Lincoln": ["Navigator", "Aviator", "Corsair", "Nautilus", "MKZ"],
    "Genesis": ["G70", "G80", "G90", "GV70", "GV80", "GV60"],
    "Suzuki": ["Swift", "Vitara", "Jimny", "Ignis", "Baleno", "SX4"],
    "Isuzu": ["D-Max", "MU-X", "Trooper", "Rodeo"],
    "Daihatsu": ["Terios", "Mira", "Move", "Tanto", "Copen"],
    "Dacia": ["Duster", "Sandero", "Logan", "Dokker", "Spring"],
    "Lancia": ["Ypsilon", "Delta", "Thema"],
    "Mini": ["Cooper", "Countryman", "Clubman", "Paceman", "Electric"],
    "Smart": ["Fortwo", "Forfour", "#1"],
    "SsangYong": ["Tivoli", "Korando", "Rexton", "Musso", "Rodius"],
    "Chery": ["Tiggo 4", "Tiggo 7", "Tiggo 8", "Arrizo 5", "eQ"],
    "Geely": ["Coolray", "Atlas", "Emgrand", "Preface", "Tugella"],
    "BYD": ["Han", "Tang", "Song", "Yuan", "Dolphin", "Seal"],
    "Great Wall": ["Poer", "Wingle", "Steed", "Cannon"],
    "Haval": ["H6", "H9", "Jolion", "F7", "Big Dog"],
    "MG": ["ZS", "HS", "5", "4 EV", "Marvel R"],
    "Rover": ["75", "45", "25", "Streetwise"],
    "Saab": ["9-3", "9-5", "900", "9000"],
    "Daewoo": ["Lanos", "Nexia", "Matiz", "Leganza"],
    "Proton": ["Saga", "Persona", "Exora", "X70"],
    "Lada": ["Vesta", "Granta", "Kalina", "Niva", "Largus", "XRAY"],
    "NIO": ["ES8", "ES6", "EC6", "ET7", "ET5"],
    "XPeng": ["P7", "G3", "P5", "G9"],
    "Li Auto": ["Li ONE", "Li L9", "Li L7"],
    "VinFast": ["VF e34", "VF 8", "VF 9"],
    "Rivian": ["R1T", "R1S"],
    "Lucid": ["Air", "Gravity"],
    "Fisker": ["Ocean", "Pear"],
    "Polestar": ["1", "2", "3"],
    "Lightyear": ["0", "One"],
    "Aptera": ["Aptera EV"]
};

document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const clientId = urlParams.get('client_id') || localStorage.getItem('client_id');


    if (!clientId) {
        showNotification('ID клиента не найден. Пожалуйста, войдите в систему.');
        window.location.href = 'loginform.html';
        return;
    }
    const clientName = await loadUserProfile(clientId);
    await loadOrders();
    console.log('clientId:', clientId);
    await loadReviews(clientId);
    await loadQuestions(clientId);

    const paymentStatus = urlParams.get('payment');
    if (paymentStatus === 'yes') {
        console.log('Обнаружен параметр payment=yes, обновляем таблицу...');
        window.history.replaceState({}, document.title, window.location.pathname + `?client_id=${clientId}`);
        await loadOrders();
    }


    const reviewButtons = document.querySelectorAll('.leaveReviewBtn');
    reviewButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const orderId = button.getAttribute('data-order-id');
            const serviceId = button.getAttribute('data-service-id');
            console.log(`Order ID: ${orderId}, Service ID: ${serviceId}`);
            handleLeaveReviewClick(event, orderId, serviceId, clientId, clientName);
        });
    });
    window.addEventListener('beforeunload', closeForms);

    document.querySelectorAll('.sidebar a').forEach(link => {
        link.addEventListener('click', closeForms);
    });

    function closeForms() {
        document.getElementById('editProfileModal').style.display = 'none';
        document.getElementById('editCarModal').style.display = 'none';
        document.getElementById('addCarFormContainer').style.display = 'none';
    }

    document.getElementById('cancelEditButton').addEventListener('click', closeForms);
    document.getElementById('cancelEditCarButton').addEventListener('click', closeForms);
    document.getElementById('cancelAddCarButton').addEventListener('click', closeForms);

    // ----------------------------------------------------------------------------------Загрузка информации о пользователе
    async function loadUserProfile(clientId) {
        try {
            const response = await fetch(`http://localhost:3001/profile?client_id=${clientId}`);
            if (!response.ok) {
                const data = await response.json();
                showNotification(data.message || 'Ошибка при загрузке профиля.');
                return;
            }
            const profileData = await response.json();
            console.log('Profile Data:', profileData);

            const clientName = profileData.name;
            console.log('clientName:', clientName);


            document.getElementById('pname').innerText = clientName;


            document.getElementById('psername').innerText = profileData.sername;
            document.getElementById('pphone').innerText = profileData.phone;
            document.getElementById('pemail').innerText = profileData.email;

            return clientName;
        } catch (error) {
            console.error('Ошибка при загрузке профиля:', error);
            showNotification('Ошибка загрузки профиля. Попробуйте позже.');
        }
    }



    // ----------------------------------------------------------------------------------Загрузка информации о машине

    async function loadCars() {
        try {
            const response = await fetch(`http://localhost:3001/cars/${clientId}`);
            if (!response.ok) {
                showNotification('Ошибка при загрузке машин.');
                return;
            }

            const cars = await response.json();
            const carsContainer = document.getElementById('carsContainer');
            carsContainer.innerHTML = '';

            if (cars.length > 0) {
                cars.forEach(car => {
                    const carCard = document.createElement('div');
                    carCard.className = 'card-item2';
                    carCard.innerHTML = `
                        <div >
                            <strong>Марка:</strong> <span>${car.make}</span>
                        </div>
                        <div>
                            <strong>Модель:</strong> <span>${car.model}</span>
                        </div>
                        <div >
                            <strong>Год:</strong> <span>${car.year}</span>
                        </div>
                        <button  class="deleteCarBtn" data-car-id="${car.car_id}">Удалить</button>
                        <button class="editCarBtn" data-car-id="${car.car_id}">Редактировать</button>
                    `;
                    carsContainer.appendChild(carCard);

                    const editButton = carCard.querySelector('.editCarBtn');
                    editButton.addEventListener('click', () => {
                        openEditCarModal(car);
                    });
                });
                attachEditButtonListeners();
            } else {
                carsContainer.innerHTML = '<p>Машины не найдены.</p>';
            }
        } catch (error) {
            console.error('Ошибка при загрузке машин:', error);
            showNotification('Ошибка загрузки машин. Попробуйте позже.');
        }
    }


    function openEditCarModal(car) {
        document.getElementById('editMake').value = car.make;
        document.getElementById('editModel').value = car.model;
        document.getElementById('editYear').value = car.year;
        document.getElementById('editCarForm').dataset.carId = car.car_id;

    editMake.value = car.make;
    editModel.value = car.model;
    editYear.value = car.year;
    editCarForm.dataset.carId = car.car_id;


    let existingMakeDatalist = document.getElementById('editMakeOptions');
    if (existingMakeDatalist) {
        existingMakeDatalist.remove();
    }

   
    const makeDatalist = document.createElement('datalist');
    makeDatalist.id = 'editMakeOptions';
    editMake.setAttribute('list', 'editMakeOptions');
    carMakes.forEach(make => {
        const option = document.createElement('option');
        option.value = make;
        makeDatalist.appendChild(option);
    });
    editMake.parentNode.appendChild(makeDatalist);

    
    let existingModelDatalist = document.getElementById('editModelOptions');
    if (existingModelDatalist) {
        existingModelDatalist.remove();
    }

   
    if (carModels[car.make]) {
        const modelDatalist = document.createElement('datalist');
        modelDatalist.id = 'editModelOptions';
        editModel.setAttribute('list', 'editModelOptions');
        carModels[car.make].forEach(model => {
            const option = document.createElement('option');
            option.value = model;
            modelDatalist.appendChild(option);
        });
        editModel.parentNode.appendChild(modelDatalist);
    }

    
    editMake.addEventListener('input', function () {
        const make = this.value;
        const existingModelDatalist = document.getElementById('editModelOptions');
        if (existingModelDatalist) {
            existingModelDatalist.remove();
        }

        if (make && carModels[make]) {
            const modelDatalist = document.createElement('datalist');
            modelDatalist.id = 'editModelOptions';
            editModel.setAttribute('list', 'editModelOptions');
            carModels[make].forEach(model => {
                const option = document.createElement('option');
                option.value = model;
                modelDatalist.appendChild(option);
            });
            editModel.parentNode.appendChild(modelDatalist);
        } else {
            editModel.removeAttribute('list');
        }
    });

    document.getElementById('editCarModal').style.display = 'block';
}

    function attachEditButtonListeners() {
        const editButtons = document.querySelectorAll('.editCarBtn');
        editButtons.forEach(button => {
            button.addEventListener('click', () => {
                const carId = button.getAttribute('data-car-id');
                fetchCarDetails(carId);
            });
        });
    }


    async function fetchCarDetails(carId) {
        try {
            const response = await fetch(`/car-details/${carId}`);
            console.log('Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Error fetching car details:', errorText);
                showNotification('Не удалось загрузить данные для редактирования.');
                return;
            }

            const car = await response.json();
            document.getElementById('editMake').value = car.make;
            document.getElementById('editModel').value = car.model;
            document.getElementById('editYear').value = car.year;
            document.getElementById('editCarForm').dataset.carId = car.car_id;
            document.getElementById('editCarModal').style.display = 'block';
        } catch (error) {
            console.error('Ошибка при получении данных машины:', error);
            showNotification('Не удалось загрузить данные для редактирования.');
        }
    }


    //------------------------------------------------------------- Обработчик для отправки формы редактирования машины
    const editCarForm = document.getElementById('editCarForm');
    editCarForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const make = document.getElementById('editMake').value;
        const model = document.getElementById('editModel').value;
        const year = parseInt(document.getElementById('editYear').value, 10);
        const carId = editCarForm.dataset.carId;

        let valid = true;


        document.getElementById('makeError').innerText = '';
        document.getElementById('modelError').innerText = '';
        document.getElementById('yearError').innerText = '';


        const makeModelRegex = /^[A-Za-z0-9\s]+$/;
        if (!makeModelRegex.test(make)) {
            document.getElementById('makeError').innerText = 'Марка должна содержать только английские буквы.';
            valid = false;
        }


        if (!makeModelRegex.test(model)) {
            document.getElementById('modelError').innerText = 'Модель должна содержать только английские буквы и цифры.';
            valid = false;
        }


        if (isNaN(year) || year < 1886 || year.toString().length !== 4) {
            document.getElementById('yearError').innerText = 'Год должен быть 4-значным числом и не ранее 1886 года.';
            valid = false;
        }

        if (!carId) {
            console.error('Car ID не найден!');
            showNotification('Не удалось найти ID машины.');
            return;
        }


        if (valid) {
            try {
                const response = await fetch(`/update-car/${carId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ make, model, year }),
                });

                const result = await response.json();

                if (result.success) {
                    showNotification('Информация о машине успешно обновлена.');
                    document.getElementById('editCarModal').style.display = 'none';
                    await loadCars();
                } else {
                    showNotification(result.message);
                }
            } catch (error) {
                console.error('Ошибка при обновлении машины:', error);
                showNotification('Произошла ошибка. Попробуйте позже.');
            }
        }
    });



    // ---------------------------------------------------------------Обработчик для кнопки "Добавить машину"
    document.getElementById('addCarButton').addEventListener('click', () => {
        document.getElementById('addCarFormContainer').style.display = 'block';
  
        const pmake = document.getElementById('pmake');
        let existingMakeDatalist = document.getElementById('addMakeOptions');
        if (existingMakeDatalist) {
            existingMakeDatalist.remove();
        }
        const makeDatalist = document.createElement('datalist');
        makeDatalist.id = 'addMakeOptions';
        pmake.setAttribute('list', 'addMakeOptions');
        carMakes.forEach(make => {
            const option = document.createElement('option');
            option.value = make;
            makeDatalist.appendChild(option);
        });
        pmake.parentNode.appendChild(makeDatalist);

       
        pmake.addEventListener('input', function () {
            const make = this.value;
            const pmodel = document.getElementById('pmodel');
            const existingModelDatalist = document.getElementById('addModelOptions');
            if (existingModelDatalist) {
                existingModelDatalist.remove();
            }

            if (make && carModels[make]) {
                const modelDatalist = document.createElement('datalist');
                modelDatalist.id = 'addModelOptions';
                pmodel.setAttribute('list', 'addModelOptions');
                carModels[make].forEach(model => {
                    const option = document.createElement('option');
                    option.value = model;
                    modelDatalist.appendChild(option);
                });
                pmodel.parentNode.appendChild(modelDatalist);
            } else {
                pmodel.removeAttribute('list');
            }
        });

          });
    document.getElementById('cancelAddCarButton').addEventListener('click', () => {
        document.getElementById('addCarFormContainer').style.display = 'none';
    });

    document.getElementById('addCarForm').addEventListener('submit', async (event) => {
        event.preventDefault();

        const make = document.getElementById('pmake').value;
        const model = document.getElementById('pmodel').value;
        const year = parseInt(document.getElementById('pyear').value, 10);

        let valid = true;

        document.getElementById('makeError').innerText = '';
        document.getElementById('modelError').innerText = '';
        document.getElementById('yearError').innerText = '';

        const makeModelRegex = /^[A-Za-z0-9\s]+$/;
        if (!makeModelRegex.test(make)) {
            document.getElementById('makeError').innerText = 'Марка должна содержать только английские буквы.';
            valid = false;
        }

        if (!makeModelRegex.test(model)) {
            document.getElementById('modelError').innerText = 'Модель должна содержать только английские буквы и цифры.';
            valid = false;
        }

        if (isNaN(year) || year < 1886 || year.toString().length !== 4) {
            document.getElementById('yearError').innerText = 'Год должен быть 4-значным числом и не ранее 1886 года.';
            valid = false;
        }

        if (valid) {
            try {
                const response = await fetch('/add-car', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        client_id: clientId,
                        make: make,
                        model: model,
                        year: year,
                    }),
                });

                const result = await response.json();
                if (result.success) {
                    showNotification('Машина успешно добавлена.');
                    document.getElementById('addCarFormContainer').style.display = 'none';

                    document.getElementById('addCarForm').reset();

                    await loadCars();
                } else {
                    showNotification(result.message);
                }
            } catch (error) {
                console.error('Ошибка при добавлении машины:', error);
                showNotification('Произошла ошибка при добавлении машины. Попробуйте позже.');
            }
        }
    });


    //------------------------------------------------------------------------Удаление машины
    carsContainer.addEventListener('click', async (event) => {
        if (event.target.classList.contains('deleteCarBtn')) {
            const carId = event.target.getAttribute('data-car-id');
            console.log(`Полученный carId: ${carId}`);

            if (!carId) {
                console.error('ID машины не найден!');
                showNotification('Не удалось найти ID машины для удаления.');
                return;
            }

            const confirmDelete = confirm(`Вы уверены, что хотите удалить машину с ID: ${carId}?`);
            if (!confirmDelete) {
                return;
            }

            console.log('Кнопка удаления нажата для машины с ID:', carId);


            try {
                const response = await fetch(`http://localhost:3001/delete-car/${carId}`, {
                    method: 'DELETE',
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    console.error('Ошибка при удалении:', errorData);
                    showNotification('Ошибка при удалении машины: ' + (errorData.message || 'Неизвестная ошибка'));
                    return;
                }


                await loadCars();
                showNotification('Машина успешно удалена.');
            } catch (error) {
                console.error('Ошибка при удалении машины:', error);
                showNotification('Ошибка удаления машины. Попробуйте позже.');
            }
        }
    });


    loadCars();

    // ----------------------------------------------------------------------------------Загрузка информации о заказах клиента

    /* function handleDeleteOrderClick(event) {
         const orderId = event.target.getAttribute('data-order-id');
 
 
         if (!confirm('Вы уверены, что хотите удалить этот заказ из списка?')) {
             return;
         }
 
         const row = event.target.closest('tr');
         if (row) {
             row.remove();
 
             const deletedOrders = JSON.parse(localStorage.getItem('deletedOrders')) || [];
             deletedOrders.push(Number(orderId));
 
             localStorage.setItem('deletedOrders', JSON.stringify(deletedOrders));
 
             showNotification('Заказ успешно удален из списка!');
         }
     }*/



    async function loadOrders() {
    try {
      const response = await fetch(`http://localhost:3001/orders/${clientId}`);
        console.log('Response от /orders:', response);

        if (!response.ok) {
            showNotification('Ошибка при загрузке заказов.');
            return;
        }

        const orders = await response.json();
        console.log('Полученные заказы:', orders);

        const ordersContainer = document.getElementById('ordersContainer');
        if (!ordersContainer) {
            console.error('Элемент ordersContainer не найден на странице');
            return;
        }
        ordersContainer.innerHTML = '';

        const deletedOrders = JSON.parse(localStorage.getItem('deletedOrders')) || [];
        const filteredOrders = orders.filter(order => !deletedOrders.includes(order.order_id));

        filteredOrders.sort((a, b) => {
            const dateA = a.order_date ? new Date(a.order_date) : new Date(0);
            const dateB = b.order_date ? new Date(b.order_date) : new Date(0);
            return dateB - dateA;
        });

        if (filteredOrders.length > 0) {
            filteredOrders.forEach(order => {
                const row = document.createElement('tr');
                let actionButtons = `
                    <button style="font-size: 16px; margin-bottom: 0px; background-color: #ff3b3b; color: white;" class="leaveReviewBtn" data-order-id="${order.order_id}" data-service-id="${order.service_id}">Оставить отзыв</button>
                `;
                if (order.order_status === 'Оформлен' && order.payment_status !== 'yes') {
                    actionButtons += `
                        <button style="font-size: 16px; margin-bottom: 0px; background-color: #28a745; color: white;" class="payOrderBtn" data-order-id="${order.order_id}" data-cost="${order.service_cost}">Оплатить</button>
                    `;
                }

                let formattedDate = 'Н/Д';
                console.log(`Дата для заказа ${order.order_id}:`, order.order_date);
                if (order.order_date) {
                    const dateObj = new Date(order.order_date);
                    formattedDate = isNaN(dateObj) ? 'Н/Д (некорректная дата)' : dateObj.toLocaleString('ru-RU', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    });
                    if (formattedDate.includes('Н/Д')) {
                        console.warn(`Некорректный формат даты для заказа ${order.order_id}: ${order.order_date}`);
                    } else {
                        console.log(`Форматированная дата для заказа ${order.order_id}: ${formattedDate}`);
                    }
                } else {
                    console.warn(`Дата для заказа ${order.order_id} отсутствует`);
                    formattedDate = 'Н/Д (дата не указана)';
                }

                row.innerHTML = `
                    <td>${order.order_id}</td>
                    <td>${order.service_name || 'Н/Д'}</td>
                    <td>${formattedDate}</td>
                    <td>${order.service_cost || 'Н/Д'} руб</td>
                    <td>${order.order_status || 'Н/Д'}</td>
                    <td>${order.payment_status === 'yes' ? 'Оплачено' : 'Не оплачено'}</td>
                    <td>${actionButtons}</td>
                `;
                ordersContainer.appendChild(row);

                if (localStorage.getItem(`reviewed_${order.order_id}`)) {
                    const leaveReviewButton = row.querySelector('.leaveReviewBtn');
                    if (leaveReviewButton) {
                        leaveReviewButton.style.display = 'none';
                    }
                }
            });

         
            const payButtons = document.querySelectorAll('.payOrderBtn');
            payButtons.forEach(button => {
                button.addEventListener('click', (event) => {
                    const orderId = button.getAttribute('data-order-id');
                    const cost = button.getAttribute('data-cost');
                    window.location.href = `payment.html?order_id=${orderId}&amount=${cost}&client_id=${clientId}`;
                });
            });

          
            const leaveReviewButtons = document.querySelectorAll('.leaveReviewBtn');
            leaveReviewButtons.forEach(button => {
                button.addEventListener('click', handleLeaveReviewClick);
            });
        } else {
            ordersContainer.innerHTML = '<tr><td colspan="7">Заказы не найдены.</td></tr>';
        }
    } catch (error) {
        console.error('Ошибка при загрузке заказов:', error);
        showNotification('Ошибка загрузки заказов. Попробуйте позже.');
    }
}
    loadOrders();

    if (paymentStatus === 'yes') {
        loadOrders();
    }





    async function handleLeaveReviewClick(event) {
        const orderId = event.target.getAttribute('data-order-id');
        console.log(`Оставить отзыв для заказа с ID: ${orderId}`);

        const orderStatus = event.target.closest('tr').cells[4].innerText;

        if (orderStatus === 'Выполнен' || orderStatus === 'Отменен') {
            try {
                const response = await fetch(`http://localhost:3001/service/${orderId}`);
                if (!response.ok) {
                    throw new Error('Не удалось загрузить данные услуги.');
                }
                const serviceDetails = await response.json();
                console.log('Service Details:', serviceDetails);


                showReviewForm(orderId, clientId, clientName, serviceDetails.service_id, serviceDetails.service_name);
            } catch (error) {
                console.error('Ошибка при получении услуги:', error);
                showNotification('Ошибка загрузки данных услуги. Попробуйте позже.');
            }
        } else {
            showNotification('Вы пока не можете оставить отзыв для этого заказа.');
        }
    }


    //-----------------------------------------------------------------------------------------------Оставление отзыва
    async function showReviewForm(orderId, clientId, clientName, serviceId, serviceName) {
        const reviewForm = document.createElement('div');
        reviewForm.classList.add('review-form');
        reviewForm.innerHTML = `
        <h2>Оставьте свой отзыв</h2>
        <form id="reviewForm">
            <label>Ваше имя <span class="required">*</span></label>
            <input type="text" id="clientName" value="${clientName}" readonly required />

            <label>Ваша оценка <span class="required">*</span></label>
            <div class="stars" id="rating">
                <i class="star" data-value="1"><img src="../Images/звезда.png" /></i>
                <i class="star" data-value="2"><img src="../Images/звезда.png" /></i>
                <i class="star" data-value="3"><img src="../Images/звезда.png" /></i>
                <i class="star" data-value="4"><img src="../Images/звезда.png" /></i>
                <i class="star" data-value="5"><img src="../Images/звезда.png" /></i>
            </div>

            <label>Ваш отзыв <span class="required">*</span></label>
            <textarea rows="5" required></textarea>
            
            <button type="submit">Отправить</button>
            <button type="button" id="closeReviewForm">Закрыть</button>
        </form>
    `;

        document.body.appendChild(reviewForm);

        const stars = reviewForm.querySelectorAll('.star');
        let selectedRating = 0;

        stars.forEach(star => {
            star.addEventListener('click', () => {
                const ratingValue = parseInt(star.getAttribute('data-value'));
                selectedRating = ratingValue;


                stars.forEach(s => {
                    s.classList.toggle('selected', parseInt(s.getAttribute('data-value')) <= selectedRating);
                });
            });
        });

        //---------------------------------------------------------------------------------------------------Отправка на почту отзыва
        reviewForm.querySelector('#reviewForm').addEventListener('submit', async (e) => {
            e.preventDefault();

            const rating = selectedRating || 0;
            const comment = reviewForm.querySelector('textarea').value;

            console.log('Submitting review with clientId:', clientId, 'serviceId:', serviceId, 'Rating:', rating);

            try {
                const response = await fetch('http://localhost:3001/reviews', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        client_id: clientId,
                        client_name: clientName,
                        service_id: serviceId,
                        rating,
                        comment
                    }),
                });

                if (response.ok) {
                    showNotification('Ваш отзыв успешно отправлен!');
                    reviewForm.remove();


                    const leaveReviewButton = document.querySelector(`.leaveReviewBtn[data-order-id="${orderId}"]`);
                    if (leaveReviewButton) {
                        leaveReviewButton.style.display = 'none';

                        localStorage.setItem(`reviewed_${orderId}`, 'true');
                    }


                    await loadReviews(clientId);
                } else {
                    const errorData = await response.json();
                    showNotification('Ошибка: ' + errorData.error);
                }
            } catch (error) {
                console.error('Ошибка при отправке отзыва:', error);
                showNotification('Произошла ошибка при отправке отзыва.');
            }
        });


        reviewForm.querySelector('#closeReviewForm').addEventListener('click', () => {
            reviewForm.remove();
        });
    }
    // -----------------------------------------------------------------------------------------------Загрузка отзывов клиента

    async function loadReviews(clientId) {
        try {
            const response = await fetch(`http://localhost:3001/reviews/${clientId}`);
            const reviews = await response.json();
            console.log('Полученные отзывы:', reviews);

            const reviewsContainer = document.getElementById('reviewsContainer');
            reviewsContainer.innerHTML = '';

            if (reviews.length > 0) {
                reviews.forEach(review => {
                    const reviewCard = document.createElement('div');
                    reviewCard.className = 'card-item2';
                    reviewCard.innerHTML = `
                    <div >
                        <strong>Услуга:</strong> <span >${review.service_name}</span>
                    </div>
                    <div >
                        <strong>Отзыв:</strong> <span >${review.comment}</span>
                    </div>
                    <div >
                        <strong>Рейтинг:</strong> <span >${review.rating}</span>
                    </div>
                   <!-- <button style="font-size: 24px; margin-bottom: 0px; background-color: #ff3b3b; color: white;" class="deleteReviewBtn" data-id="${review.review_id}">Удалить</button>-->
                `;
                    reviewsContainer.appendChild(reviewCard);
                });
            } else {
                reviewsContainer.innerHTML = '<p>Отзывы не найдены.</p>';
            }
        } catch (error) {
            console.error('Ошибка при загрузке отзывов:', error);
        }
    }

    // Обработка кнопки удаления отзыва
    /*reviewsContainer.addEventListener('click', async (event) => {
        if (event.target.classList.contains('deleteReviewBtn')) {
            const reviewId = event.target.getAttribute('data-id');
            console.log('Полученный reviewId:', reviewId);
    
            if (!reviewId) {
                showNotification('ID отзыва не найден.');
                return;
            }
    
            const confirmDelete = confirm('Вы уверены, что хотите удалить этот отзыв?');
            if (!confirmDelete) {
                return;
            }
    
            console.log('Кнопка удаления нажата для отзыва с ID:', reviewId);
    
            try {
                const response = await fetch(`http://localhost:3001/reviews/${reviewId}`, {
                    method: 'DELETE',
                });
    
                if (!response.ok) {
                    const errorData = await response.json();
                    showNotification('Ошибка при удалении отзыва: ' + (errorData.message || 'Неизвестная ошибка'));
                    return;
                }
    
                event.target.closest('.card-item2').remove();
                showNotification('Отзыв успешно удалён.');
            } catch (error) {
                console.error('Ошибка при удалении отзыва:', error);
                showNotification('Ошибка удаления отзыва. Попробуйте позже.');
            }
        }
    });*/

    // ------------------------------------------------------------------------------------------------Загрузка вопросов клиента
   async function loadQuestions(clientId) {
    try {
        console.log('Запрашиваю вопросы для clientId:', clientId);
        const response = await fetch(`http://localhost:3001/questions/${clientId}`);
        console.log('Response от /questions:', response);

        const questionsContainer = document.getElementById('questionsContainer');
        questionsContainer.innerHTML = '';

        if (!response.ok) {
            if (response.status === 404) {
               
                console.log('Вопросы не найдены для clientId:', clientId);
                questionsContainer.innerHTML = '<p>Вопросы не найдены.</p>';
                return;
            } else {
              
                const errorText = await response.text();
                console.error('Неуспешный ответ сервера:', response.status, errorText);
                throw new Error(`Ошибка при загрузке вопросов: ${response.status} - ${errorText || 'Нет дополнительной информации'}`);
            }
        }

        const questions = await response.json();
        console.log('Полученные вопросы:', questions);

        if (Array.isArray(questions) && questions.length > 0) {
            questions.forEach(question => {
                const questionId = question.question_id;
                const questionText = question.text;
                const questionAnswer = question.answer;

                console.log('Создание карточки для вопроса с ID:', questionId);

                const questionCard = document.createElement('div');
                questionCard.className = 'card-item2';
                questionCard.innerHTML = `
                    <strong>Вопрос:</strong> ${questionText}<br>
                    <strong>Ответ:</strong> ${questionAnswer || 'Ответ ещё не предоставлен.'}<br>
                    <button class="deleteQuestionBtn" data-question-id="${questionId}">Удалить</button>
                `;
                questionsContainer.appendChild(questionCard);
            });
        } else {
            questionsContainer.innerHTML = '<p>Вопросы не найдены.</p>';
        }
    } catch (error) {
        console.error('Ошибка при загрузке вопросов:', error.message);
        const questionsContainer = document.getElementById('questionsContainer');
        if (questionsContainer) {
            questionsContainer.innerHTML = '<p>Ошибка загрузки вопросов. Попробуйте позже.</p>';
        }
    }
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


    // ---------------------------------------------------------------------------------------Обработка удаления вопроса
    document.getElementById('questionsContainer').addEventListener('click', async (event) => {
        if (event.target.classList.contains('deleteQuestionBtn')) {
            const questionId = event.target.getAttribute('data-question-id');
            console.log('Удаляем вопрос с ID:', questionId);

            if (!questionId) {
                showNotification('ID вопроса не найден.');
                return;
            }

            const parsedId = parseInt(questionId, 10);
            console.log('Преобразованный ID вопроса:', parsedId);

            if (isNaN(parsedId)) {
                showNotification('ID вопроса некорректен: ' + questionId);
                return;
            }

            try {
                const response = await fetch(`http://localhost:3001/questions/${parsedId}`, {
                    method: 'DELETE',
                });

                if (!response.ok) {
                    const errorText = await response.json();
                    showNotification('Ошибка при удалении вопроса: ' + errorText.message);
                    return;
                }

                const result = await response.json();
                if (result.success) {
                    event.target.closest('.card-item2').remove();
                    showNotification('Вопрос успешно удалён.');
                } else {
                    showNotification('Не удалось удалить вопрос: ' + result.message);
                }
            } catch (error) {
                console.error('Ошибка при удалении вопроса:', error);
                showNotification('Ошибка удаления вопроса. Попробуйте позже.');
            }
        }
    });



    // Открытие модального окна для редактирования
    document.getElementById('editButton').addEventListener('click', () => {
        document.getElementById('editProfileModal').style.display = 'block';
        document.getElementById('editName').value = document.getElementById('pname').innerText;
        document.getElementById('editSername').value = document.getElementById('psername').innerText;
        document.getElementById('editPhone').value = document.getElementById('pphone').innerText;
        document.getElementById('editEmail').value = document.getElementById('pemail').innerText;
    });



    // ---------------------------------------------------------------------------------------Редактирование профиля
    document.getElementById('editProfileForm').addEventListener('submit', async (event) => {
        event.preventDefault();

        const updatedName = document.getElementById('editName').value;
        const updatedSername = document.getElementById('editSername').value;
        const updatedPhone = document.getElementById('editPhone').value;
        const updatedEmail = document.getElementById('editEmail').value;

        const newPassword = document.getElementById('newPassword').value;
        const confirmNewPassword = document.getElementById('confirmNewPassword').value;

        let valid = true;


        document.getElementById('nameError').innerText = '';
        document.getElementById('surnameError').innerText = '';
        document.getElementById('telError').innerText = '';
        document.getElementById('emailError').innerText = '';


        const nameRegex = /^[А-ЯЁ][а-яё]+$/;
        if (!nameRegex.test(updatedName)) {
            document.getElementById('nameError').innerText = 'Имя должно начинаться с большой буквы и содержать только русские буквы.';
            valid = false;
        }


        if (!nameRegex.test(updatedSername)) {
            document.getElementById('surnameError').innerText = 'Фамилия должна начинаться с большой буквы и содержать только русские буквы.';
            valid = false;
        }


        const phoneRegex = /^\+375\d{9}$/;
        if (!phoneRegex.test(updatedPhone)) {
            document.getElementById('telError').innerText = 'Телефон должен начинаться с +375 и содержать 13 цифр.';
            valid = false;
        }


        const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|mail\.ru|yandex\.ru|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/;
        if (!emailRegex.test(updatedEmail)) {
            document.getElementById('emailError').innerText = 'Некорректный формат почты. Используйте формат: example@gmail.com';
            valid = false;
        }


        if (newPassword && newPassword !== confirmNewPassword) {
            showNotification('Пароли не совпадают.');
            valid = false;
        }


        if (valid) {
            try {
                const response = await fetch(`http://localhost:3001/update-profile/${clientId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        name: updatedName,
                        sername: updatedSername,
                        phone: updatedPhone,
                        email: updatedEmail,
                        newPassword: newPassword || undefined,
                    }),
                });

                console.log('Статус ответа:', response.status);

                if (!response.ok) {
                    const errorText = await response.text();
                    console.error('Ошибка сервера:', errorText);
                    showNotification('Произошла ошибка на сервере. Попробуйте позже.');
                    return;
                }

                const result = await response.json();

                if (result.success) {
                    showNotification('Профиль успешно обновлён.');
                    document.getElementById('pname').innerText = updatedName;
                    document.getElementById('psername').innerText = updatedSername;
                    document.getElementById('pphone').innerText = updatedPhone;
                    document.getElementById('pemail').innerText = updatedEmail;
                    document.getElementById('editProfileModal').style.display = 'none';
                } else {
                    showNotification(result.message);
                }
            } catch (error) {
                console.error('Ошибка при обновлении профиля:', error);
                showNotification('Произошла ошибка. Попробуйте позже.');
            }
        }
    });
    //------------------------------------------------------------------------------------------Удаление профиля
    document.getElementById('deleteButton').addEventListener('click', async () => {
        const clientId = urlParams.get('client_id');

        if (confirm('Вы уверены, что хотите удалить свой профиль? Это действие нельзя отменить.')) {
            try {
                const response = await fetch(`http://localhost:3001/delete-profile/${clientId}`, {
                    method: 'DELETE',
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    console.error('Ошибка сервера:', errorText);
                    showNotification('Произошла ошибка при удалении профиля. Попробуйте позже.');
                    return;
                }

                const result = await response.json();
                showNotification(result.message);


                localStorage.removeItem('client_id');


                window.location.href = 'index.html';
            } catch (error) {
                console.error('Ошибка при удалении профиля:', error);
                showNotification('Произошла ошибка. Попробуйте позже.');
            }
        }
    });


    // Закрытие модального окна
    document.getElementById('cancelEditButton').addEventListener('click', () => {
        document.getElementById('editProfileModal').style.display = 'none';
    });
});