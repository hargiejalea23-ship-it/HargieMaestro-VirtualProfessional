/* Hargiemaestro — shared script */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header shadow on scroll */
  const nav = document.querySelector('.nav');
  if (nav) {
    const f = () => nav.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', f, { passive: true }); f();
  }

  /* Mobile menu */
  const btn = document.getElementById('menu-btn'), menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    const set = open => {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      btn.querySelector('path').setAttribute('d', open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16');
    };
    btn.addEventListener('click', () => set(!menu.classList.contains('open')));
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-w]').forEach(b => b.style.width = b.dataset.w + '%');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  /* Smooth page-to-page transition for internal links */
  if (!reduce) {
    document.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute('href') || '';
      if (!/^[\w-]+\.html(#.*)?$/.test(href)) return;
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(() => { location.href = href; }, 220);
    });
    addEventListener('pageshow', ev => { if (ev.persisted) document.body.classList.remove('leaving'); });
  }
})();
