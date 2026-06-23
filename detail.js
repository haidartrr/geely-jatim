document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.detail-gallery').forEach((gallery) => {
    const slides = Array.from(gallery.querySelectorAll('.gallery-slide'));
    const dotsContainer = gallery.querySelector('.gallery-dots');
    const prevButton = gallery.querySelector('.gallery-prev');
    const nextButton = gallery.querySelector('.gallery-next');
    let currentIndex = 0;

    function updateGallery(index) {
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === currentIndex));
      dotsContainer.querySelectorAll('.gallery-dot').forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
    }

    slides.forEach((slide, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'gallery-dot';
      dot.addEventListener('click', () => updateGallery(index));
      dotsContainer.appendChild(dot);
    });

    prevButton.addEventListener('click', () => updateGallery(currentIndex - 1));
    nextButton.addEventListener('click', () => updateGallery(currentIndex + 1));

    updateGallery(0);
  });

  const mainImage = document.getElementById('detail-main-img');
  const selectedColorLabel = document.getElementById('detail-selected-color');
  const colorOptions = document.querySelectorAll('.color-option');

  if (mainImage && selectedColorLabel && colorOptions.length) {
    const originalAlt = mainImage.alt;

    function updateColor(option) {
      colorOptions.forEach((button) => button.classList.toggle('active', button === option));
      const color = option.dataset.color;
      const image = option.dataset.image;
      selectedColorLabel.textContent = color;
      if (image) {
        mainImage.src = image;
      }
      mainImage.alt = `${color} ${originalAlt}`;
    }

    colorOptions.forEach((button) => {
      button.addEventListener('click', () => updateColor(button));
    });

    updateColor(document.querySelector('.color-option.active') || colorOptions[0]);
  }
});
