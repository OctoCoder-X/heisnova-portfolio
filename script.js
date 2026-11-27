document.querySelectorAll('nav a, .hero-actions a, footer a').forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) { event.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
    }
  });
});
