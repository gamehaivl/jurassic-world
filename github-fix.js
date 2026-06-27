(function () {
  'use strict';

  document.documentElement.classList.remove('loading-site', 'no-js');
  document.documentElement.classList.add('js');
  document.body.classList.remove('logged-in', 'admin-bar', 'customize-support', 'no-customize-support');

  const menu = document.querySelector('#main-menu');
  const openers = document.querySelectorAll('[data-open="#main-menu"], a[aria-controls="main-menu"]');

  let overlay = document.querySelector('.github-menu-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'github-menu-overlay';
    document.body.appendChild(overlay);
  }

  if (menu && !menu.querySelector('.github-close-menu')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'github-close-menu';
    btn.innerHTML = '<span>Menu</span><strong>×</strong>';
    menu.insertBefore(btn, menu.firstChild);
  }

  const openMenu = function () {
    if (!menu) return;
    menu.classList.add('is-open');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    openers.forEach(el => el.setAttribute('aria-expanded', 'true'));
  };

  const closeMenu = function () {
    if (!menu) return;
    menu.classList.remove('is-open');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    openers.forEach(el => el.setAttribute('aria-expanded', 'false'));
  };

  openers.forEach(function (el) {
    el.addEventListener('click', function (event) {
      event.preventDefault();
      openMenu();
    });
  });

  document.addEventListener('click', function (event) {
    if (event.target.closest('.github-close-menu') || event.target === overlay) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });

  // Make hash/TOC scrolling reliable on GitHub Pages.
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (event) {
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', '#' + id);
    });
  });

  // Make download buttons static-safe: no AJAX required.
  document.querySelectorAll('a[href="#"], button').forEach(function (el) {
    const text = (el.textContent || '').toLowerCase();
    const aria = (el.getAttribute('aria-label') || '').toLowerCase();
    if (text.includes('tải') || text.includes('download') || aria.includes('download')) {
      if (el.tagName === 'A' && (!el.getAttribute('href') || el.getAttribute('href') === '#')) {
        el.setAttribute('href', 'https://gamehaivl.com/jurassic-world/');
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
      }
    }
  });

  // Back to top button.
  const topBtn = document.createElement('button');
  topBtn.id = 'githubBackToTop';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Lên đầu trang');
  topBtn.textContent = '↑';
  document.body.appendChild(topBtn);

  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const onScroll = function () {
    topBtn.classList.toggle('is-visible', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Avoid empty lazy placeholders if any WP lazy data attrs remain.
  document.querySelectorAll('img[data-src]').forEach(function (img) {
    if (!img.getAttribute('src')) {
      img.setAttribute('src', img.getAttribute('data-src'));
    }
  });
})();