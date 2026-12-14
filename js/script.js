const revealItems = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.01 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const photoViewer = document.querySelector('.photo-viewer');
const galleryPhotos = Array.from(document.querySelectorAll('.project-gallery .gallery-photo'));

if (photoViewer && galleryPhotos.length) {
  const viewerImage = photoViewer.querySelector('.photo-viewer-image');
  const photoCount = photoViewer.querySelector('.photo-viewer-count');
  const closeButton = photoViewer.querySelector('.photo-viewer-close');
  const previousButton = photoViewer.querySelector('.photo-viewer-prev');
  const nextButton = photoViewer.querySelector('.photo-viewer-next');
  let currentPhotoIndex = 0;
  let opener;

  const showPhoto = (index) => {
    currentPhotoIndex = (index + galleryPhotos.length) % galleryPhotos.length;
    const image = galleryPhotos[currentPhotoIndex].querySelector('img');

    viewerImage.src = image.currentSrc || image.src;
    viewerImage.alt = image.alt;
    photoCount.textContent = `Photo ${currentPhotoIndex + 1} sur ${galleryPhotos.length}`;
  };

  galleryPhotos.forEach((photo, index) => {
    photo.addEventListener('click', () => {
      opener = photo;
      showPhoto(index);
      photoViewer.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => photoViewer.close());
  previousButton.addEventListener('click', () => showPhoto(currentPhotoIndex - 1));
  nextButton.addEventListener('click', () => showPhoto(currentPhotoIndex + 1));

  photoViewer.addEventListener('click', (event) => {
    if (event.target === photoViewer) {
      photoViewer.close();
    }
  });

  photoViewer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      photoViewer.close();
    } else if (event.key === 'ArrowLeft') {
      showPhoto(currentPhotoIndex - 1);
    } else if (event.key === 'ArrowRight') {
      showPhoto(currentPhotoIndex + 1);
    }
  });

  photoViewer.addEventListener('close', () => opener?.focus());
}

const projectTrack = document.querySelector('.project-track');
const projectCards = document.querySelectorAll('.project-card');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

if (projectTrack && projectCards.length) {
  let currentIndex = 0;

  const getCardWidth = () => {
    const card = projectCards[0];
    const gap = 24;
    return card.getBoundingClientRect().width + gap;
  };

  const updateTrack = () => {
    const offset = currentIndex * getCardWidth();
    projectTrack.style.transform = `translateX(-${offset}px)`;
  };

  prevBtn?.addEventListener('click', () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updateTrack();
  });

  nextBtn?.addEventListener('click', () => {
    currentIndex = Math.min(projectCards.length - 1, currentIndex + 1);
    updateTrack();
  });

  window.addEventListener('resize', updateTrack);
  updateTrack();
}
