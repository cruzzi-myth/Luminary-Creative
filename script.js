(function () {
  'use strict';

  // Nav scroll behavior
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Hamburger
  var burger = document.getElementById('hamburger');
  var links = document.getElementById('navLinks');
  if (burger) {
    burger.addEventListener('click', function () { links.classList.toggle('open'); });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Hero photo subtle zoom on load
  var heroPhoto = document.querySelector('.hero-photo');
  if (heroPhoto) {
    setTimeout(function () { heroPhoto.classList.add('loaded'); }, 100);
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
    });
  });

  // Scroll reveal
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });

  // Stagger reveal on port cards
  document.querySelectorAll('.port-card').forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.08) + 's';
  });

  // Form submit
  var form = document.getElementById('lumForm');
  var succ = document.getElementById('lumSuccess');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.style.display = 'none';
      succ.style.display = 'block';
    });
  }

})();
