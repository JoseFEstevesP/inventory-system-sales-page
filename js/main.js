(() => {
  'use strict';

  const galleryGrid = document.getElementById('gallery-grid');
  const images = [
    'home.png',
    'login.png',
    'dashboard-list.png',
    'inventory-list.png',
    'products-list.png',
    'categories-list.png',
    'purchases-list.png',
    'cash-register-list.png',
    'clients-list.png',
    'quotations-list.png',
    'purchase-orders-list.png',
    'combos-list.png',
    'credit-list.png',
    'profile-list.png',
    'reports-list.png'
  ];

  function buildGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = images.map(src => `
      <a href="images/${src}" target="_blank" rel="noopener" class="gallery-link" style="display:block;border:none;padding:0;margin:0;background:none;">
        <img src="images/${src}" alt="Pantalla del sistema" loading="lazy"/>
      </a>
    `).join('');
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
      nav.style.borderRadius = 'var(--radius)';
      nav.style.padding = '16px';
      nav.style.gap = '16px';
      nav.style.boxShadow = 'var(--shadow)';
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
  initMobileMenu();
  initContactForm();
})();
