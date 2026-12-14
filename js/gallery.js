/* ============================================
   AMS WATER — Gallery JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentFilter = 'all';
  let currentIndex = 0;
  let visibleItems = [];

  // --- Filter ---
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');
      currentFilter = this.getAttribute('data-filter');
      applyFilter();
    });
  });

  function applyFilter() {
    visibleItems = [];
    galleryItems.forEach(function (item) {
      const category = item.getAttribute('data-category');
      if (currentFilter === 'all' || category === currentFilter) {
        item.style.display = 'block';
        visibleItems.push(item);
      } else {
        item.style.display = 'none';
      }
    });
  }

  applyFilter();

  // --- Lightbox ---
  galleryItems.forEach(function (item, index) {
    item.addEventListener('click', function () {
      const img = this.querySelector('img');
      const src = img.getAttribute('src');
      const alt = img.getAttribute('alt');
      lightboxImage.setAttribute('src', src);
      lightboxImage.setAttribute('alt', alt);
      lightboxCaption.textContent = alt;
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      updateVisibleIndex(item);
    });
  });

  function updateVisibleIndex(item) {
    currentIndex = visibleItems.indexOf(item);
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightboxModal.addEventListener('click', function (e) {
    if (e.target === lightboxModal) closeLightbox();
  });

  function showImage(index) {
    if (index < 0) index = visibleItems.length - 1;
    if (index >= visibleItems.length) index = 0;
    currentIndex = index;
    const item = visibleItems[currentIndex];
    const img = item.querySelector('img');
    lightboxImage.setAttribute('src', img.getAttribute('src'));
    lightboxImage.setAttribute('alt', img.getAttribute('alt'));
    lightboxCaption.textContent = img.getAttribute('alt');
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function (e) {
      e.stopPropagation();
      showImage(currentIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', function (e) {
      e.stopPropagation();
      showImage(currentIndex + 1);
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  });
});