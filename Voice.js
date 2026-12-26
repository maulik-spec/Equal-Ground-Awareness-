(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-navigation');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 680) closeMenu(); });
  }

  const pledgeButton = document.querySelector('#copy-commitment');
  if (pledgeButton) {
    const original = pledgeButton.textContent;
    const pledge = 'I will challenge victim-blaming, respect boundaries, teach consent, listen without ridicule, protect privacy, and help every survivor find support. Your body is yours. Your no is enough.';
    pledgeButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pledge);
        pledgeButton.textContent = 'PLEDGE COPIED ✓';
      } catch {
        const field = document.createElement('textarea');
        field.value = pledge;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        pledgeButton.textContent = copied ? 'PLEDGE COPIED ✓' : 'COPY NOT AVAILABLE — SELECT TEXT';
      }
      window.setTimeout(() => { pledgeButton.textContent = original; }, 2600);
    });
  }

  if (!reducedMotion.matches) {
    const art = document.querySelector('.hero-art');
    if (art && window.matchMedia('(pointer: fine)').matches) {
      let frame = 0;
      window.addEventListener('pointermove', event => {
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const rect = art.getBoundingClientRect();
          if (event.clientY < rect.top - 100 || event.clientY > rect.bottom + 100) return;
          const x = ((event.clientX - rect.left) / rect.width - .5) * 10;
          const y = ((event.clientY - rect.top) / rect.height - .5) * 10;
          art.style.setProperty('--px', x.toFixed(1) + 'px');
          art.style.setProperty('--py', y.toFixed(1) + 'px');
        });
      }, { passive: true });
      art.addEventListener('pointerleave', () => {
        art.style.setProperty('--px', '0px');
        art.style.setProperty('--py', '0px');
      });
    }
    const items = document.querySelectorAll('.section, .flag-card, .support-card, .say-box, .dont-box');
    items.forEach(item => item.classList.add('js-reveal'));
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }), { threshold: .08 });
      items.forEach(item => observer.observe(item));
    } else {
      items.forEach(item => item.classList.add('is-visible'));
    }
  }
})();