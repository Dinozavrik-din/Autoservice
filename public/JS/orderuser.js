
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
    const isLoggedIn = localStorage.getItem('client_id');


    if (isLoggedIn) {
        document.getElementById('unregisteredFields').style.display = 'none';
        document.getElementById('registeredFields').style.display = 'block';

        try {
            const response = await fetch(`http://localhost:3001/profile?client_id=${isLoggedIn}`);
            if (!response.ok) {
                throw new Error('Ошибка сети при запросе к /profile');
            }
            const profile = await response.json();
            console.log('Ответ от API профиля:', profile);

            document.getElementById('oname').value = profile.name;
            document.getElementById('ophone').value = profile.phone;
            document.getElementById('oemail').value = profile.email;
            document.getElementById('osername').value = profile.sername;
        } catch (error) {
            console.error('Fetch error при получении профиля:', error);
        }

        try {
            const response = await fetch(`http://localhost:3001/cars/${isLoggedIn}`);
            if (!response.ok) {
                throw new Error('Ошибка сети при запросе к /cars');
            }
            const cars = await response.json();
            const carSelect = document.getElementById('ocar');

            carSelect.innerHTML = '';
            carSelect.appendChild(new Option('Выберите автомобиль', '', true, true));

            if (Array.isArray(cars) && cars.length > 0) {
                cars.forEach(car => {
                    const option = document.createElement('option');
                    option.value = car.car_id;
                    option.textContent = `${car.make} ${car.model} (${car.year})`;
                    carSelect.appendChild(option);
                });
            } else {
                console.warn('У пользователя нет автомобилей');
            }
        } catch (error) {
            console.error('Fetch error при получении автомобилей:', error);
        }
    } else {
        document.getElementById('registeredFields').style.display = 'none';
        document.getElementById('unregisteredFields').style.display = 'block';
    }


    await loadServices();
    const datalist = document.getElementById('carMakes');
    carMakes.forEach(make => {
        const option = document.createElement('option');
        option.value = make;
        datalist.appendChild(option);
    });
    
    const dateInput = document.getElementById('odate');
    dateInput.addEventListener('change', updateTimeOptions);
    updateTimeOptions();
});


document.getElementById('omake').addEventListener('input', function() {
    const make = this.value;
    const modelInput = document.getElementById('omodel');
    modelInput.value = ''; 

  
    document.getElementById('omodelError').innerText = '';

  
    const existingDatalist = document.getElementById('modelOptions');
    if (existingDatalist) {
        existingDatalist.remove(); 
    }

    if (make) {
       
        if (carModels[make]) {
            const models = carModels[make];
            const datalist = document.createElement('datalist');
            datalist.id = 'modelOptions';
            modelInput.setAttribute('list', 'modelOptions'); 

            models.forEach(model => {
                const option = document.createElement('option');
                option.value = model;
                datalist.appendChild(option);
            });

           
            modelInput.parentNode.appendChild(datalist);
        } else {
            modelInput.removeAttribute('list'); 
        }
    } else {
      
        modelInput.value = '';
        modelInput.removeAttribute('list'); 
    }
});

// Функция для загрузки услуг
async function loadServices() {
    const params = new URLSearchParams(window.location.search);
    const serviceId = params.get('service_id');

    try {
        const response = await fetch('http://localhost:3001/services');
        if (!response.ok) {
            throw new Error('Ошибка при загрузке услуг');
        }
        const categories = await response.json();

        const serviceSelect = document.getElementById('oservice');
        serviceSelect.innerHTML = '';

        let foundSelected = false;

        categories.forEach(category => {
            const optgroup = document.createElement('optgroup');
            optgroup.label = category.name;

            category.services.forEach(service => {
                const option = document.createElement('option');
                option.value = service.id;
                option.textContent = service.name;
                optgroup.appendChild(option);


                if (service.id.toString() === serviceId) {
                    option.selected = true;
                    foundSelected = true;
                }
            });

            serviceSelect.appendChild(optgroup);
        });

        if (foundSelected) {
            console.log('Выбранная услуга успешно найдена и установлена:', serviceId);
        } else {
            console.warn('Выбранная услуга не найдена в списке:', serviceId);
        }
    } catch (error) {
        console.error('Ошибка при загрузке услуг:', error);
    }
}


async function updateTimeOptions() {
    const dateInput = document.getElementById('odate');
    const timeSelect = document.getElementById('otime');
    const date = dateInput.value;

    timeSelect.innerHTML = '<option value="" disabled selected>Выберите время</option>';

    if (!date) {
        return;
    }

    timeSelect.innerHTML = '<option value="" disabled selected>Выберите время</option>';
    const times = [
        '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00',
        '16:00', '17:00', '18:00', '19:00', '20:00'
    ];

    let hasAvailableSlots = false;

    for (const time of times) {
        try {
            const response = await fetch(`http://localhost:3001/check-availability?date=${date}&time=${time}`);
            if (!response.ok) {
                throw new Error(`Ошибка проверки доступности для ${time}`);
            }
            const data = await response.json();
            console.log(`Время ${time}: доступно=${data.available}, заказов=${data.orderCount}`);
            if (data.success && data.available) {
                const option = document.createElement('option');
                option.value = time;
                option.textContent = time;
                timeSelect.appendChild(option);
                hasAvailableSlots = true;
            }
        } catch (error) {
            console.error(`Ошибка при проверке времени ${time}:`, error);
        }
    }

    if (!hasAvailableSlots) {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = 'Нет доступных окошек';
        timeSelect.appendChild(option);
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

// Обработка отправки формы заказа
document.getElementById('orderForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.target;

    if (!form.checkValidity()) {
       showNotification('Пожалуйста, заполните все обязательные поля.');
        return;
    }

    let valid = true;

    document.getElementById('nameOrdError').innerText = '';
    document.getElementById('sernameOrdError').innerText = '';
    document.getElementById('telOrdError').innerText = '';
    document.getElementById('emailOrdError').innerText = '';
    document.getElementById('omakeError').innerText = '';
    document.getElementById('omodelError').innerText = '';
    document.getElementById('oyearError').innerText = '';

   
    const name = document.getElementById('oname').value.trim();
    const nameRegex = /^[А-ЯЁ][а-яё]+$/;
    if (!nameRegex.test(name)) {
        document.getElementById('nameOrdError').innerText = 'Имя должно начинаться с большой буквы и содержать только русские буквы.';
        valid = false;
    }

    
    const sername = document.getElementById('osername').value.trim();
    if (!nameRegex.test(sername)) {
        document.getElementById('sernameOrdError').innerText = 'Фамилия должна начинаться с большой буквы и содержать только русские буквы.';
        valid = false;
    }

    
    const phone = document.getElementById('ophone').value.trim();
    const phoneRegex = /^\+375\d{9}$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById('telOrdError').innerText = 'Телефон должен начинаться с +375 и содержать 13 цифр.';
        valid = false;
    }

  
    const email = document.getElementById('oemail').value.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (email && !emailRegex.test(email)) {
        document.getElementById('emailOrdError').innerText = 'Некорректный формат почты. Используйте формат: example@gmail.com или example@mail.ru.';
        valid = false;
    }

    const isLoggedIn = localStorage.getItem('client_id');

    
    if (!isLoggedIn) {
        const make = document.getElementById('omake').value.trim();
        if (!make) {
            document.getElementById('omakeError').innerText = 'Введите марку автомобиля.';
            valid = false;
        }

        const model = document.getElementById('omodel').value.trim();
        if (!model) {
            document.getElementById('omodelError').innerText = 'Введите модель автомобиля.';
            valid = false;
        }

        const year = document.getElementById('oyear').value.trim();
        if (!year || year < 1886 || year > new Date().getFullYear()) {
            document.getElementById('oyearError').innerText = 'Введите корректный год автомобиля не ранее 1886г.';
            valid = false;
        }
    }

  const dateInput = document.getElementById('odate').value;
    const timeInput = document.getElementById('otime').value;
    let formattedDate;

    if (dateInput && timeInput) {
        const datetimeInput = `${dateInput}T${timeInput}`;
        const dateObj = new Date(datetimeInput);
        const hours = dateObj.getHours();

        if (hours < 9 || hours > 21) {
            document.getElementById('datetimeError').innerText = 'Выберите время с 09:00 до 21:00.';
            valid = false;
        }

        formattedDate = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')} ${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}:00`;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (dateObj < today) {
            document.getElementById('datetimeError').innerText = 'Дата не может быть раньше сегодняшнего дня.';
            valid = false;
        }

       
        try {
            const response = await fetch(`http://localhost:3001/check-availability?date=${dateInput}&time=${timeInput}`);
            if (!response.ok) {
                throw new Error('Ошибка проверки доступности перед отправкой');
            }
            const data = await response.json();
            if (!data.available) {
                document.getElementById('datetimeError').innerText = 'Выбранное время больше недоступно. Пожалуйста, выберите другое время.';
                valid = false;
                updateTimeOptions(); 
            }
        } catch (error) {
            console.error('Ошибка при проверке доступности перед отправкой:', error);
            valid = false;
        }
    } else {
        document.getElementById('datetimeError').innerText = 'Пожалуйста, выберите дату и время.';
        valid = false;
    }

    if (!valid) {
       showNotification('Пожалуйста, исправьте ошибки в форме.');
        return;
    }

    const orderData = {
        service_id: document.getElementById('oservice').value,
        date: formattedDate,
        comment: document.getElementById('ocomment').value,
    };

    if (!orderData.service_id) {
       showNotification('Выберите услугу.');
        return;
    }

    try {
        if (isLoggedIn) {
            const carId = document.getElementById('ocar').value;
            orderData.client_id = isLoggedIn;
            orderData.car_id = carId;

            const response = await fetch('http://localhost:3001/register-order-registered', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });

            if (response.ok) {
                showNotification('Заказ успешно создан!');
                resetOrderForm();
                updateTimeOptions();
            } else {
                showNotification('Ошибка при создании заказа. Попробуйте еще раз.');
            }
        } else {
            const make = document.getElementById('omake').value;
            const model = document.getElementById('omodel').value;
            const year = document.getElementById('oyear').value;
            const sername = document.getElementById('osername').value;

            if (!make || !model || !year || !sername) {
                showNotification('Пожалуйста, заполните данные автомобиля и фамилию.');
                return;
            }

            const orderData = {
                name: document.getElementById('oname').value,
                sername: sername,
                phone: document.getElementById('ophone').value,
                email: document.getElementById('oemail').value,
                make: make,
                model: model,
                year: year,
                service_id: document.getElementById('oservice').value,
                date: formattedDate,
                comment: document.getElementById('ocomment').value,
            };

            const orderResponse = await fetch('http://localhost:3001/register-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });

            if (orderResponse.ok) {
                showNotification('Заказ успешно создан!');
                resetOrderForm();
                updateTimeOptions();
            } else {
                showNotification('Ошибка при создании заказа. Попробуйте еще раз.');
            }
        }
    } catch (error) {
        console.error('Ошибка при отправке данных:', error);
        showNotification('Произошла ошибка. Попробуйте еще раз.');
    }
});


function resetOrderForm() {
  
    const serviceSelect = document.getElementById('oservice');
    serviceSelect.value = ''; 

  
    const carSelect = document.getElementById('ocar');
    carSelect.value = ''; 

  
    document.getElementById('ocomment').value = '';
    document.getElementById('odate').value = '';
    document.getElementById('otime').value = '';

  
    document.getElementById('datetimeError').innerText = '';

  
    loadServices();

  
    updateTimeOptions();
}