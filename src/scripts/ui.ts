// Small UI behaviours that work everywhere (desktop + mobile), no animation library needed.

const header = document.querySelector<HTMLElement>('[data-header]');
// Header: hidden while scrolling down, slides back in as soon as the visitor scrolls up,
// and slides away again after 2 s if it is not used (no hover, focus or open mobile nav)
let lastY = window.scrollY;
let idle: number | undefined;
const inUse = () => !!header && (header.matches(':hover') || header.contains(document.activeElement) || header.classList.contains('nav-open'));
const armIdle = () => {
  clearTimeout(idle);
  idle = window.setTimeout(() => {
    if (window.scrollY > 140 && !inUse()) header?.classList.add('is-hidden');
    else if (inUse()) armIdle();
  }, 2000);
};
const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle('is-solid', y > 40);
  if (Math.abs(y - lastY) > 6) {
    const hide = y > lastY && y > 140 && !header?.classList.contains('nav-open');
    header?.classList.toggle('is-hidden', hide);
    if (hide) clearTimeout(idle); else armIdle();
    lastY = y;
  }
};
onScroll();
header?.addEventListener('focusin', () => { header.classList.remove('is-hidden'); armIdle(); });
header?.addEventListener('mouseleave', armIdle);
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile nav
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
toggle?.addEventListener('click', () => {
  const open = header!.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', String(open));
});
header?.querySelectorAll('nav a').forEach((a) =>
  a.addEventListener('click', () => {
    header.classList.remove('nav-open');
    toggle?.setAttribute('aria-expanded', 'false');
  }),
);

// Dialogs: tasting menu + award lightbox
document.querySelectorAll<HTMLElement>('[data-open]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const dlg = document.querySelector<HTMLDialogElement>(`[data-dialog="${btn.dataset.open}"]`);
    if (!dlg) return;
    e.preventDefault();
    dlg.showModal();
  });
});
document.querySelectorAll<HTMLDialogElement>('dialog').forEach((dlg) => {
  dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
});

// Menu rows swap the big dish photo (visible in the menu's scrolled state)
const bigImgs = document.querySelectorAll<HTMLImageElement>('[data-menu-big] img');
document.querySelectorAll<HTMLElement>('[data-food-key]').forEach((row) => {
  const show = () => bigImgs.forEach((img) => (img.style.opacity = img.dataset.food === row.dataset.foodKey ? '1' : '0'));
  row.addEventListener('mouseenter', show);
  row.addEventListener('focus', show);
});

// Rooms selector
const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-room]')];
const roomImgs = [...document.querySelectorAll<HTMLElement>('[data-room-img]')];
const roomText = document.querySelector<HTMLElement>('[data-room-text]');
const roomCap = document.querySelector<HTMLElement>('[data-room-caption]');
const roomBar = document.querySelector<HTMLElement>('[data-room-bar]');
let current = 0;
const selectRoom = (i: number) => {
  current = (i + tabs.length) % tabs.length;
  tabs.forEach((t, k) => t.setAttribute('aria-selected', String(k === current)));
  roomImgs.forEach((img, k) => img.classList.toggle('on', k === current));
  const tab = tabs[current];
  if (roomText) roomText.textContent = tab.dataset.text ?? '';
  if (roomCap) roomCap.textContent = tab.dataset.caption ?? '';
  if (roomBar) roomBar.style.transform = `translateX(${current * 100}%)`;
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectRoom(i)); // touch / keyboard
  // desktop with a mouse: hovering a room name switches the photo
  t.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover) and (pointer: fine)').matches) selectRoom(i); });
});
document.querySelector('[data-room-next]')?.addEventListener('click', () => selectRoom(current + 1));

// Hero: the chef photo is centred in the gap between "Da" and "Andrea" (desktop layout)
const hero = document.querySelector<HTMLElement>('[data-hero]');
const da = document.querySelector<HTMLElement>('[data-hero-da]');
const an = document.querySelector<HTMLElement>('[data-hero-andrea]');
const placeChef = () => {
  if (!hero || !da || !an) return;
  const chef = hero.querySelector<HTMLElement>('[data-hero-chef]');
  if (!chef || innerWidth < 1024) { hero.style.removeProperty('--chef-l'); return; }
  // centre of the gap between the right edge of "Da" and the left edge of "Andrea"
  const mid = (da.offsetLeft + da.offsetWidth + an.offsetLeft) / 2;
  hero.style.setProperty('--chef-l', `${mid - chef.offsetWidth / 2}px`);
};
placeChef();
document.fonts?.ready.then(placeChef);
addEventListener('resize', placeChef);

// Awards: the "50" counts up when the block comes into view (skipped with reduced motion)
const counter = document.querySelector<HTMLElement>('[data-count]');
if (counter && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const target = Number(counter.dataset.count) || 0;
  const lock = () => { const cur = counter.textContent; counter.style.minWidth = ''; counter.textContent = String(target); counter.style.minWidth = counter.offsetWidth + 'px'; counter.textContent = cur; };
  lock();
  counter.textContent = '0';
  document.fonts?.ready.then(lock);
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    const t0 = performance.now(), dur = 1800;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      counter.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.5 });
  io.observe(counter);
}

// Instagram gallery: arrows page one slide at a time, progress bar follows the scroll (swipe works natively)
const track = document.querySelector<HTMLElement>('[data-gallery-track]');
if (track) {
  const prev = document.querySelector<HTMLButtonElement>('[data-gallery-prev]')!;
  const next = document.querySelector<HTMLButtonElement>('[data-gallery-next]')!;
  const bar = document.querySelector<HTMLElement>('[data-gallery-bar]')!;
  const step = () => { const sl = track.children[0] as HTMLElement; return sl.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0'); };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const visible = track.clientWidth / track.scrollWidth;
    bar.style.width = `${visible * 100}%`;
    bar.style.left = `${max > 0 ? (track.scrollLeft / max) * (1 - visible) * 100 : 0}%`;
    prev.disabled = track.scrollLeft < 8;
    next.disabled = track.scrollLeft > max - 8;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
