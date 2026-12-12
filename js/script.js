document.addEventListener('DOMContentLoaded', () => {
  // 1. Floating Navigation Visibility saat scroll
  const floatingNav = document.getElementById('floatingNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      floatingNav.classList.add('visible');
    } else {
      floatingNav.classList.remove('visible');
    }
  });

  // 2. Scroll Reveal Animation menggunakan IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // 3. Lightbox / Modal Preview untuk Sertifikat & Karya Desain
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');
  const modalClose = document.getElementById('modalClose');
  const zoomableItems = document.querySelectorAll('.zoomable');

  zoomableItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      modalImg.src = img.src;
      modalCaption.textContent = item.getAttribute('data-title') || img.alt;
      modal.classList.add('open');
    });
  });

  const closeModal = () => {
    modal.classList.remove('open');
  };

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
});