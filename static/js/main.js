(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var navbar = $('.navbar');
  var navLinks = $$('.nav-link');
  var sections = $$('.section');
  var pageWrapper = $('#pageWrapper');
  var hamburger = $('#hamburger');
  var navMenu = $('#navLinks');
  var menuBackdrop = $('#menuBackdrop');
  var backToTop = $('#backToTop');
  var ticking = false;

  /* ---- Scroll state: active link, navbar shadow, back-to-top ---- */
  function update() {
    var line = window.innerHeight * 0.35, current = '';
    sections.forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom >= line) current = s.id;
    });
    navLinks.forEach(function (l) {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
    var y = pageWrapper.scrollTop;
    navbar.classList.toggle('scrolled', y > 10);
    backToTop.classList.toggle('show', y > 500);
    ticking = false;
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  /* ---- Mobile menu ---- */
  function setMenu(open) {
    navMenu.classList.toggle('active', open);
    menuBackdrop.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    $('i', hamburger).className = open ? 'fas fa-times' : 'fas fa-bars';
  }
  hamburger.addEventListener('click', function () { setMenu(!navMenu.classList.contains('active')); });
  menuBackdrop.addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 768) setMenu(false); });

  /* ---- Smooth in-page links ---- */
  function goTo(id, smooth) {
    var t = id && id.length > 1 ? $(id) : null;
    if (t) t.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
    return !!t;
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (goTo(this.getAttribute('href'), true)) {
        e.preventDefault();
        history.replaceState(null, '', this.getAttribute('href'));
        setMenu(false);
      }
    });
  });
  backToTop.addEventListener('click', function () { pageWrapper.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---- Reveal cards on scroll ---- */
  var cards = $$('.section-card');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { root: pageWrapper, threshold: 0.1 });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add('visible'); });
  }

  /* ---- Alerts: dismiss + auto-hide ---- */
  $$('.alert').forEach(function (al) {
    var hide = function () { al.style.display = 'none'; };
    $('.alert-close', al).addEventListener('click', hide);
    if (al.classList.contains('alert-success')) setTimeout(hide, 8000);
  });

  /* ---- Contact form: prevent double submit ---- */
  var form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', function () {
      var btn = $('button[type="submit"]', form);
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    });
  }

  /* ---- Init ---- */
  pageWrapper.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', function () {
    if (location.hash) goTo(location.hash, false);
    update();
  });
  update();
})();