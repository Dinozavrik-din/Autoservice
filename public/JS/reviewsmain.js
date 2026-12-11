let currentSlide = 0;
let reviews = [];
let slidesToShow = 3; 


function updateSlidesToShow() {
  slidesToShow = window.innerWidth <= 375 ? 1 : 3;
}

fetch('http://localhost:3001/reviews')
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка сети при запросе к /reviews: ' + response.statusText);
        }
        return response.json();
    })
    .then(data => {
        console.log('Данные из API:', data); 
        reviews = data;
        if (reviews.length === 0) {
            console.warn('Массив отзывов пуст. Проверьте базу данных.');
        }
        updateSlidesToShow();
        displaySlides();
    })
    .catch(error => {
        console.error('Fetch error:', error);
        console.warn('API недоступно. Убедитесь, что сервер работает на http://localhost:3001/reviews.');
    });

function displaySlides() {
    const slidesContainer = document.querySelector('.slides');
    slidesContainer.innerHTML = '';

    if (!reviews || reviews.length === 0) {
        slidesContainer.innerHTML = '<p>Отзывы не найдены. Проверьте подключение к серверу.</p>';
        return;
    }

    const slidesToDisplay = reviews.slice(currentSlide, currentSlide + slidesToShow);
    slidesToDisplay.forEach((review) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.innerHTML = `
            <h3>${review.client_name || 'Без имени'}</h3>
            <p>Услуга: ${review.service_name || 'Не указана'}</p>
            <div class="stars">
                ${getStars(review.rating || 0)}
            </div>
            <p>Комментарий: ${review.comment || 'Нет комментария'}</p>
        `;
        slidesContainer.appendChild(slide);
    });

    updateNavigationButtons();
    slidesContainer.style.transform = `translateX(0)`;
}

function changeSlide(direction) {
    currentSlide += direction * slidesToShow;
    if (currentSlide < 0) {
        currentSlide = 0;
    } else if (currentSlide >= reviews.length) {
        currentSlide = Math.max(0, Math.floor((reviews.length - 1) / slidesToShow) * slidesToShow);
    }
    displaySlides();
}

function updateNavigationButtons() {
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    prevButton.style.display = currentSlide === 0 ? 'none' : 'block';
    nextButton.style.display = currentSlide + slidesToShow >= reviews.length ? 'none' : 'block';
}

function getStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<i class="star" data-value="${i}">
                    <img src="./Images/звезда.png" alt="star" class="${i <= rating ? 'filled' : ''}" style="width: 20px; height: 20px;"/>
                  </i>`;
    }
    return stars;
}


window.addEventListener('resize', () => {
    updateSlidesToShow();
    currentSlide = 0;
    displaySlides();
});