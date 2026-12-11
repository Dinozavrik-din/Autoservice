function toggleMenu() {
    const menu = document.querySelector('.menu');
    menu.classList.toggle('active');
  }

  let currentIndex;
  const images = document.querySelectorAll('.gallery-image');
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const captionText = document.getElementById('caption');

  images.forEach((image, index) => {
    image.addEventListener('click', function() {
        currentIndex = index;
        showImage(this.src, this.alt);
    });
  });

  function showImage(src, alt) {
      modal.style.display = 'block';
      modalImg.src = src;
      captionText.innerHTML = alt;
  }

  document.getElementById('modalClose').onclick = function() {
      modal.style.display = 'none';
  }

  window.onclick = function(event) {
      if (event.target == modal) {
          modal.style.display = 'none';
      }
  }

  document.getElementById('prevBtn').onclick = function() {
      currentIndex = (currentIndex > 0) ? currentIndex - 1 : images.length - 1;
      showImage(images[currentIndex].src, images[currentIndex].alt);
  }

  document.getElementById('nextBtn').onclick = function() {
      currentIndex = (currentIndex < images.length - 1) ? currentIndex + 1 : 0;
      showImage(images[currentIndex].src, images[currentIndex].alt);
  }