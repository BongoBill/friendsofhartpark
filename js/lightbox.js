document.addEventListener('DOMContentLoaded', function() {
  // 1. Inject the modal HTML into the page automatically
  const modal = document.createElement('div');
  modal.id = 'customLightbox';
  modal.className = 'lightbox-modal';
  modal.innerHTML = `
    <span class="lightbox-close" title="Close">&times;</span>
    <img class="lightbox-content" id="lightboxTargetImg" alt="Enlarged Printable Flyer">
  `;
  document.body.appendChild(modal);

  const modalImg = document.getElementById('lightboxTargetImg');
  const closeBtn = modal.querySelector('.lightbox-close');

  function openLightbox(imgSrc) {
    modalImg.src = imgSrc;
    modal.style.display = 'block';
  }

  function closeLightbox() {
    modal.style.display = 'none';
  }

  // 2. Intercept clicks on any .card-link or .lightbox-trigger pointing to an image
  document.querySelectorAll('.card-link, .lightbox-trigger').forEach(link => {
    link.addEventListener('click', function(event) {
      const targetUrl = this.getAttribute('href');
      if (targetUrl && targetUrl.match(/\.(jpeg|jpg|gif|png|webp)$/i)) {
        event.preventDefault();
        openLightbox(targetUrl);
      }
    });
  });

  // 3. Close on X button, backdrop click, or Escape key
  closeBtn.addEventListener('click', closeLightbox);
  modal.addEventListener('click', function(event) {
    if (event.target === modal) closeLightbox();
  });
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
      closeLightbox();
    }
  });
});
