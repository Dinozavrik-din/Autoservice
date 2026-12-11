function loadAdminReviews() {
  fetch('http://localhost:3001/admin/reviews')
    .then(response => {
      if (!response.ok) {
        throw new Error('Ошибка сети при запросе к /admin/reviews');
      }
      return response.json();
    })
    .then(reviews => {
      displayReviews(reviews);
      updateStatistics(reviews);
    })
    .catch(error => console.error('Fetch error:', error));
}

function displayReviews(reviews) {
  const tableBody = document.getElementById('reviews-table-body');
  tableBody.innerHTML = '';

  reviews.forEach(review => {
    const row = document.createElement('tr');
    row.setAttribute('data-review-id', review.review_id);
    row.innerHTML = `
      <td>${review.review_id}</td>
      <td>${review.client_name}</td>
      <td>${review.rating}</td>
      <td>${review.comment ? review.comment : ''}</td>
      <td>${review.service_name}</td>
      <td>
        ${review.approved === 'no' ? `<button class="btn" onclick="approveReview(${review.review_id})">Одобрить</button>` : ''}
        <button class="btn" onclick="deleteReview(${review.review_id})">Удалить</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

function approveReview(reviewId) {
  fetch(`http://localhost:3001/reviews/${reviewId}/approve`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ approved: 'yes' }),
  })
    .then(response => {
      if (!response.ok) {
        return response.text().then(text => {
          throw new Error(text || 'Ошибка при одобрении отзыва');
        });
      }
      return response.json();
    })
    .then(() => {
      const action = document.getElementById('review-action').value;
      switch (action) {
        case 'all':
          loadAdminReviews();
          break;
        case 'approved':
          filterReviews('approved');
          break;
        case 'unapproved':
          filterReviews('unapproved');
          break;
        case 'statistics':
          showStatistics();
          break;
        default:
          loadAdminReviews();
      }
      showNotification('Отзыв успешно одобрен!');
    })
    .catch(error => {
      console.error('Ошибка:', error.message);
      showNotification(`Не удалось одобрить отзыв: ${error.message}. Попробуйте ещё раз.`);
    });
}

function filterReviews(filterValue) {
  fetch('http://localhost:3001/admin/reviews')
    .then(response => {
      if (!response.ok) {
        throw new Error('Ошибка сети при запросе к /admin/reviews');
      }
      return response.json();
    })
    .then(reviews => {
      const filteredReviews = reviews.filter(review => {
        if (filterValue === 'approved') return review.approved === 'yes';
        if (filterValue === 'unapproved') return review.approved === 'no';
        return true;
      });
      displayReviews(filteredReviews);
      updateStatistics(filteredReviews);
    })
    .catch(error => console.error('Fetch error:', error));
}

function handleActionChange() {
  const action = document.getElementById('review-action').value;


  document.getElementById('reviews-statistics').style.display = 'none';

  switch (action) {
    case 'all':
      loadAdminReviews();
      break;
    case 'approved':
      filterReviews('approved');
      break;
    case 'unapproved':
      filterReviews('unapproved');
      break;
    case 'statistics':
      showStatistics();
      break;
    default:
      break;
  }
}



function updateStatistics(reviews) {
  const totalReviews = reviews.length;
  const approvedReviews = reviews.filter(review => review.approved === 'yes').length;
  const unapprovedReviews = totalReviews - approvedReviews;
  const averageRating = totalReviews > 0 ? (reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews).toFixed(2) : 0;

  document.getElementById('total-reviews').innerText = totalReviews;
  document.getElementById('approved-reviews').innerText = approvedReviews;
  document.getElementById('unapproved-reviews').innerText = unapprovedReviews;
  document.getElementById('average-rating').innerText = averageRating;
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


loadAdminReviews();

function searchReviews() {
  const searchTerm = document.getElementById('review-search-input').value.toLowerCase();
  const rows = document.querySelectorAll('#reviews-table-body tr');
  let resultsFound = false;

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
    } else {
      row.style.display = 'none';
    }
  });


  const noResultsMessage = document.getElementById('review-no-results-message');
  const resetButton = document.getElementById('review-reset-button');

  if (searchTerm.trim()) {
    noResultsMessage.style.display = resultsFound ? 'none' : 'block';
    resetButton.style.display = 'inline-block';
  } else {
    noResultsMessage.style.display = 'none';
    resetButton.style.display = 'none';
  }
}

function resetReviewSearch() {
  document.getElementById('review-search-input').value = '';
  searchReviews();
  document.getElementById('review-reset-button').style.display = 'none';
}

function deleteReview(reviewId) {
  if (confirm(`Вы точно хотите удалить отзыв с ID: ${reviewId}?`)) {
    fetch(`http://localhost:3001/reviews/${reviewId}`, {
      method: 'DELETE'
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Ошибка при удалении отзыва');
        }

        const row = document.querySelector(`tr[data-review-id="${reviewId}"]`);
        if (row) {
          row.remove();
        }
      })
      .catch(error => console.error('Ошибка:', error));
  }
}




function showStatistics() {
  document.getElementById('reviews-statistics').style.display = 'block';
  fetch('http://localhost:3001/admin/reviews')
    .then(response => response.json())
    .then(reviews => {
      updateStatistics(reviews);
    })
    .catch(error => console.error('Fetch error:', error));
}

function closeStatisticsModal() {
  document.getElementById('statistics-modal').style.display = 'none';
}


function exportReviewsToExcel() {
    const tableBody = document.getElementById('reviews-table-body');
    const rows = Array.from(tableBody.querySelectorAll('tr')).filter(row => row.style.display !== 'none');
    
    const reviewButtons = document.querySelectorAll('#reviews .btn');
    reviewButtons.forEach(button => button.style.display = 'none');

    const data = [];
    const headers = ['ID', 'Имя клиента', 'Рейтинг', 'Комментарий', 'Услуга'];
    data.push(headers);

    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td'));

        if (cells.length < 5) {
            return;
        }

        const reviewId = cells[0].innerText;
        const clientName = cells[1].innerText;
        const rating = cells[2].innerText;
        const comment = cells[3].innerText;
        const serviceName = cells[4].innerText;

        data.push([
            reviewId,
            clientName,
            rating,
            comment,
            serviceName
        ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Отзывы');
    XLSX.writeFile(workbook, 'reviews.xlsx');
    reviewButtons.forEach(button => button.style.display = 'inline-block');
    const resetButton = document.getElementById('review-reset-button');
    const searchInput = document.getElementById('review-search-input');
    if (!searchInput.value.trim()) {
        resetButton.style.display = 'none';
    }
}