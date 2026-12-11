document.addEventListener('DOMContentLoaded', function () {

  document.getElementById('profile-link').onclick = function (event) {
    event.preventDefault();
    const clientId = localStorage.getItem('client_id');

    if (clientId) {
        window.location.href = `profile.html?client_id=${clientId}`;
    } else {
        window.location.href = 'loginform.html'; 
    }
};

  });

  document.addEventListener('DOMContentLoaded', () => {
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.onclick = function (event) {
            event.preventDefault();
            console.log("Кнопка 'Выйти' нажата");
            localStorage.removeItem('client_id');
            window.location.href = 'index.html';
        };
    } else {
        console.warn("Элемент 'logout-button' не найден.");
    }
});