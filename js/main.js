(() => {
  'use strict';

  const modal = document.getElementById('media-modal');
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalClose = document.querySelector('.modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalVideo = document.getElementById('modal-video');
  const modalTitle = document.getElementById('modal-title');

  const images = [
    { src: 'home.png', title: 'Inicio / Home' },
    { src: 'login.png', title: 'Inicio de sesión' },
    { src: 'dashboard-list.png', title: 'Panel / Dashboard' },
    { src: 'inventory-list.png', title: 'Inventario' },
    { src: 'products-list.png', title: 'Productos' },
    { src: 'categories-list.png', title: 'Categorías' },
    { src: 'purchases-list.png', title: 'Compras' },
    { src: 'cash-register-list.png', title: 'Caja' },
    { src: 'clients-list.png', title: 'Clientes' },
    { src: 'quotations-list.png', title: 'Cotizaciones' },
    { src: 'purchase-orders-list.png', title: 'Órdenes de compra' },
    { src: 'combos-list.png', title: 'Combos' },
    { src: 'credit-list.png', title: 'Créditos' },
    { src: 'profile-list.png', title: 'Perfil' },
    { src: 'reports-list.png', title: 'Reportes' }
  ];

  const videos = [
    { src: 'demo-venta-pos-ticket.mp4', title: 'Venta POS y ticket', poster: 'images/home.png' },
    { src: 'demo-inventario-ventas.mp4', title: 'Inventario y ventas', poster: 'images/inventory-list.png' },
    { src: 'demo-cajas-corte.mp4', title: 'Cajas y corte', poster: 'images/cash-register-list.png' },
    { src: 'promo-sin-bgm.mp4', title: 'Promo del sistema', poster: 'images/home.png' }
  ];

  function buildGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    galleryGrid.innerHTML = images.map(item => `
      <article class="gallery-card" role="button" tabindex="0" aria-label="Ver ${item.title}">
        <div class="gallery-thumb" style="background-image: url('images/${item.src}');"></div>
        <svg class="icon gallery-icon"><use href="icons/inventorySystem-pack.svg#camera"/></svg>
        <p class="gallery-label" style="margin-top: 8px; font-size: 0.9rem; text-align: center; color: var(--color-text-secondary);">${item.title}</p>
      </article>
    `).join('');

    galleryGrid.querySelectorAll('.gallery-card').forEach((card, index) => {
      const item = images[index];
      const open = () => openMedia('image', item.src, item.title);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
  }

  function buildVideos() {
    const videosGrid = document.getElementById('videos-grid');
    if (!videosGrid) return;
    videosGrid.innerHTML = videos.map(item => `
      <article class="gallery-card" role="button" tabindex="0" aria-label="Ver ${item.title}">
        <div class="gallery-thumb" style="background-image: url('${item.poster}');"></div>
        <svg class="icon gallery-icon"><use href="icons/inventorySystem-pack.svg#sale"/></svg>
        <p class="gallery-label" style="margin-top: 8px; font-size: 0.9rem; text-align: center; color: var(--color-text-secondary);">${item.title}</p>
      </article>
    `).join('');

    videosGrid.querySelectorAll('.gallery-card').forEach((card, index) => {
      const item = videos[index];
      const open = () => openMedia('video', item.src, item.title, item.poster);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
  }

  function openMedia(type, src, title, poster) {
    if (!modal) return;
    modalImg.style.display = 'none';
    modalVideo.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';

    modalTitle.textContent = title;

    if (type === 'image') {
      modalImg.src = `images/${src}`;
      modalImg.style.display = 'block';
    } else {
      modalVideo.src = `videos/${src}`;
      if (poster) modalVideo.poster = poster;
      modalVideo.style.display = 'block';
    }

    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('shown');
    document.body.style.overflow = 'hidden';
  }

  function closeMedia() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('shown');
    modalImg.style.display = 'none';
    modalVideo.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';
    document.body.style.overflow = '';
  }

  function initModal() {
    if (!modal) return;
    modalClose.addEventListener('click', closeMedia);
    modalOverlay.addEventListener('click', closeMedia);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeMedia();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeMedia();
    });
  }

  function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      const open = nav.style.display === 'flex';
      nav.style.display = open ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '64px';
      nav.style.right = '20px';
      nav.style.background = '#fff';
      nav.style.border = '1px solid var(--color-border)';
      nav.style.borderRadius = 'var(--radius-md)';
      nav.style.padding = '16px';
      nav.style.gap = '16px';
      nav.style.boxShadow = 'var(--shadow-md)';
      nav.style.zIndex = '60';
      nav.style.width = '200px';
    });
  }

  function initContactForm() {
    const form = document.querySelector('.contact-form');
    const ok = document.querySelector('.form-ok');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      const body = `Hola, me interesa el Inventory System.\n\nNombre: ${name}\nCorreo: ${email}\nMensaje: ${message}`;
      const mailto = `mailto:joseesteves199930@gmail.com?subject=Interesado en Inventory System&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      if (ok) {
        ok.style.display = 'block';
        form.reset();
        setTimeout(() => { ok.style.display = 'none'; }, 6000);
      }
    });
  }

  buildGallery();
  buildVideos();
  initModal();
  initMobileMenu();
  initContactForm();
})();
