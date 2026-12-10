// Native browser APIs only: no animation library or additional dependencies.
export function setupMotion() {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rail = Array.from(document.querySelectorAll('.journey-stop'));
  const sections = rail.map(link => document.querySelector(link.hash));
  // Each section has a few hand-placed petals, kept near the outer edges.
  // The SVGs are decorative and require no external images or libraries.
  const petalSvg = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 29C8 23 2 15 5 8C7 3 12 2 16 7C20 2 25 3 27 8C30 15 24 23 16 29Z"/><path d="M16 27Q17 19 12 12" fill="none" stroke="var(--sakura-ink)" stroke-width=".8" opacity=".45"/></svg>';
  const flowerSvg = '<svg class="sakura-blossom" viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor" transform="translate(50 50)"><path id="flower-petal" d="M0 5C-16-4-20-24-9-36Q-4-40 0-33Q4-40 9-36C20-24 16-4 0 5Z"/><path d="M0 5C-16-4-20-24-9-36Q-4-40 0-33Q4-40 9-36C20-24 16-4 0 5Z" transform="rotate(72)"/><path d="M0 5C-16-4-20-24-9-36Q-4-40 0-33Q4-40 9-36C20-24 16-4 0 5Z" transform="rotate(144)"/><path d="M0 5C-16-4-20-24-9-36Q-4-40 0-33Q4-40 9-36C20-24 16-4 0 5Z" transform="rotate(216)"/><path d="M0 5C-16-4-20-24-9-36Q-4-40 0-33Q4-40 9-36C20-24 16-4 0 5Z" transform="rotate(288)"/><circle r="7" fill="var(--sakura-ink)"/></g></svg>';
  const layouts = [
    [3, 15, 19, -36, .48], [95, 16, 24, 43, .55], [5, 70, 13, 70, .43],
    [93, 69, 17, -50, .49], [1, 43, 11, 20, .35], [97, 42, 14, 90, .39],
    [87, 87, 11, -30, .38], [11, 6, 9, 50, .34]
  ];
  const decorations = sections.filter(Boolean).map((section, sectionIndex) => {
    const layer = document.createElement('div');
    layer.className = 'sakura-layer';
    layer.setAttribute('aria-hidden', 'true');
    const petals = layouts.slice(0, sectionIndex === 0 ? 8 : 5).map(([x,y,size,angle,opacity], i) => {
      const petal = document.createElement('span');
      petal.className = 'sakura-petal';
      petal.style.cssText = `--petal-x:${x}%;--petal-y:${(y + sectionIndex * 7) % 88 + 2}%;--petal-size:${size}px;--petal-angle:${angle}deg;--petal-opacity:${opacity}`;
      petal.innerHTML = petalSvg;
      layer.append(petal);
      return { element: petal, angle, speed: .045 + i * .012, direction: i % 2 ? -1 : 1 };
    });
    layer.insertAdjacentHTML('beforeend', flowerSvg.replace(' id="flower-petal"', ''));
    section.prepend(layer);
    return { section, layer, petals };
  });
  let frame = 0;
  function update() {
    frame = 0;
    const height = Math.max(1, root.scrollHeight - window.innerHeight);
    root.style.setProperty('--page-progress', Math.min(1, Math.max(0, window.scrollY / height)));
    root.style.setProperty('--hero-shift', reduced.matches ? '0px' : `${Math.min(window.scrollY * 0.13, 85)}px`);
    let current = 0;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= Math.min(window.innerHeight * .35, 220)) current = index;
    });
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 3) current = rail.length - 1;
    root.style.setProperty('--rail-progress', `${100 * current / Math.max(1, rail.length - 1)}%`);
    decorations.forEach(({ section, petals }) => {
      const rect = section.getBoundingClientRect();
      if (!reduced.matches && (rect.bottom < 0 || rect.top > window.innerHeight)) return;
      // Scroll down to make petals drift diagonally; scroll up to reverse it.
      const distance = window.innerHeight * .5 - (rect.top + rect.height * .5);
      petals.forEach(({ element, angle, speed, direction }) => {
        const shift = Math.max(-130, Math.min(130, distance));
        const x = Math.sin(distance * .004) * 28 * direction;
        const y = shift * speed * 4;
        element.style.transform = reduced.matches ? `rotate(${angle}deg)` : `translate3d(${x}px, ${y}px, 0) rotate(${angle + shift * .28 * direction}deg)`;
      });
    });
    rail.forEach((link, index) => {
      link.classList.toggle('current', index === current);
      link.classList.toggle('passed', index < current);
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  update();
  // Content is visible by default; animate it only when it first enters the viewport.
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!reduced.matches) entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .10 }) : null;
  document.querySelectorAll('.section-heading, .facts-card, .skill-card, .project-card, .timeline-entry, .contact-card').forEach(element => observer?.observe(element));
  return () => {
    observer?.disconnect();
    decorations.forEach(({ layer }) => layer.remove());
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    reduced.removeEventListener('change', schedule);
    if (frame) cancelAnimationFrame(frame);
  };
}
