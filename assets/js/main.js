// Strong Health — JS compartilhado (sem dependências).
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // header sólido após o hero
  const header = document.querySelector('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-solid', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // menu mobile
  const burger = document.querySelector('[data-burger]');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    const set = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      header.classList.toggle('is-solid', open || scrollY > 24);
    };
    burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => e.target.closest('a') && set(false));
    addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
  }

  // reveal on scroll
  const items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // parallax leve da foto do hero (só desktop)
  const photo = document.querySelector('[data-parallax] img');
  if (photo && !reduce && matchMedia('(min-width: 1001px)').matches) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (scrollY < innerHeight) photo.style.transform = `translateY(${scrollY * -0.06}px)`;
        ticking = false;
      });
    }, { passive: true });
  }

  // site institucional: seleção de loja -> mapa
  const stores = [...document.querySelectorAll('[data-store]')];
  if (stores.length) {
    const frame = document.querySelector('[data-map-frame]');
    const caption = document.querySelector('[data-map-caption]');
    const pick = (i) => {
      const target = stores[i];
      if (!target) return;
      stores.forEach((s) => {
        const on = s === target;
        s.classList.toggle('is-active', on);
        s.querySelector('[data-pick-btn]').setAttribute('aria-pressed', String(on));
      });
      if (frame && frame.getAttribute('src') !== target.dataset.map) frame.setAttribute('src', target.dataset.map);
      if (caption) caption.textContent = target.dataset.name;
    };
    document.querySelectorAll('[data-pick-btn]').forEach((b) =>
      b.addEventListener('click', () => pick(Number(b.dataset.pickBtn)))
    );
    // chips do hero levam direto à loja escolhida
    document.querySelectorAll('[data-pick]').forEach((a) =>
      a.addEventListener('click', () => pick(Number(a.dataset.pick)))
    );
  }
})();
