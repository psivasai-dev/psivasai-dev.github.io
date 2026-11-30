(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav-links');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      menuButton.textContent = isOpen ? 'Close' : 'Menu';
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navigation.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        menuButton.textContent = 'Menu';
      });
    });
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sectionLinks.length && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          if (active) link.classList.add('active');
          else link.classList.remove('active');
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });

    sections.forEach((section) => sectionObserver.observe(section));
  }
  // Custom cursor halo on desktop only; native touch behavior remains unchanged.
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    const halo = document.createElement('span');
    const core = document.createElement('span');
    halo.className = 'pointer-halo';
    core.className = 'pointer-core';
    halo.setAttribute('aria-hidden', 'true');
    core.setAttribute('aria-hidden', 'true');
    document.body.append(halo, core);
    document.body.classList.add('has-custom-pointer');

    let pointerX = -100;
    let pointerY = -100;
    let haloX = pointerX;
    let haloY = pointerY;
    let frame = 0;

    const renderPointer = () => {
      haloX += (pointerX - haloX) * 0.22;
      haloY += (pointerY - haloY) * 0.22;
      halo.style.transform = 'translate(' + haloX + 'px,' + haloY + 'px) translate(-50%,-50%)';
      core.style.transform = 'translate(' + pointerX + 'px,' + pointerY + 'px) translate(-50%,-50%)';
      if (Math.abs(pointerX - haloX) > 0.2 || Math.abs(pointerY - haloY) > 0.2) {
        frame = window.requestAnimationFrame(renderPointer);
      } else {
        frame = 0;
      }
    };

    window.addEventListener('pointermove', (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      document.body.classList.add('pointer-ready');
      if (!frame) frame = window.requestAnimationFrame(renderPointer);
    }, { passive: true });

    document.querySelectorAll('a, button, .skill-card, .project, .education-card').forEach((target) => {
      target.addEventListener('pointerenter', () => document.body.classList.add('pointer-hover'));
      target.addEventListener('pointerleave', () => document.body.classList.remove('pointer-hover'));
    });

    document.addEventListener('pointerleave', () => document.body.classList.remove('pointer-ready'));
    document.addEventListener('pointerenter', () => document.body.classList.add('pointer-ready'));
  }
})();