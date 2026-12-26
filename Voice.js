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

  const commitmentButton = document.querySelector('#copy-commitment');
  if (commitmentButton) {
    const defaultLabel = commitmentButton.innerHTML;
    commitmentButton.addEventListener('click', async () => {
      const commitment = 'I will listen without ridicule, learn about safeguarding, share verified resources, and help build support that sees every person.';
      try {
        await navigator.clipboard.writeText(commitment);
        commitmentButton.textContent = 'Commitment copied ✓';
      } catch {
        const field = document.createElement('textarea');
        field.value = commitment;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        commitmentButton.textContent = copied ? 'Commitment copied ✓' : 'Select and copy the commitment';
      }
      window.setTimeout(() => { commitmentButton.innerHTML = defaultLabel; }, 2600);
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
          const x = ((event.clientX - rect.left) / rect.width - .5) * 12;
          const y = ((event.clientY - rect.top) / rect.height - .5) * 12;
          art.style.setProperty('--px', `${x.toFixed(1)}px`);
          art.style.setProperty('--py', `${y.toFixed(1)}px`);
        });
      }, { passive: true });
      art.addEventListener('pointerleave', () => {
        art.style.setProperty('--px', '0px');
        art.style.setProperty('--py', '0px');
      });
    }
    const revealItems = document.querySelectorAll('.manifesto-content, .principle-grid article, .boys-copy, .support-card, .rights-content, .research > div:last-child, .action-bottom, .response-lab');
    revealItems.forEach(item => item.classList.add('js-reveal'));
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      }), { threshold: .12 });
      revealItems.forEach(item => observer.observe(item));
    } else {
      revealItems.forEach(item => item.classList.add('is-visible'));
    }
  }

  const responseLab = document.querySelector('.response-lab');
  if (responseLab) {
    const feedback = responseLab.querySelector('.response-feedback');
    const choices = responseLab.querySelectorAll('[data-response]');
    const guidance = {
      thank: { kind: 'safe', text: 'A supportive first response. Thank the child, listen calmly, reassure them they are not in trouble, and connect with trained child-protection professionals. Don’t promise secrecy.' },
      blame: { kind: 'avoid', text: 'Avoid asking why they waited. It can sound like blame. Stay calm, let the child share at their pace, and seek help from trained professionals.' },
      secret: { kind: 'avoid', text: 'Don’t promise secrecy. Explain gently that you may need to involve someone who can help keep them safe. Share information only with appropriate professionals.' }
    };
    choices.forEach(button => button.addEventListener('click', () => {
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      const response = guidance[button.dataset.response];
      feedback.dataset.kind = response.kind;
      feedback.textContent = response.text;
    }));
  }})();


