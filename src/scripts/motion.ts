// Two-state, pinned scroll scenes. Desktop + "no reduced motion" only:
// on mobile / reduced motion GSAP is not even downloaded and every block shows its content statically.

const DESKTOP = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

if (window.matchMedia(DESKTOP).matches) init();
else window.matchMedia(DESKTOP).addEventListener('change', (e) => e.matches && init(), { once: true });

async function init() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);
  const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;

  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    // A block that is taller than the screen pins when its bottom reaches the bottom.
    const startFor = (el: HTMLElement) => () => (el.offsetHeight > innerHeight + 4 ? 'bottom bottom' : 'top top');
    const scene = (el: HTMLElement, length = '+=90%') =>
      gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: { trigger: el, start: startFor(el), end: length, pin: true, scrub: 0.7, invalidateOnRefresh: true },
      });

    /* HERO — state 2: chef slides left, title gives way to the chef's message */
    const hero = $('[data-hero]');
    const dots = hero.querySelectorAll('[data-dot]');
    scene(hero, '+=100%')
      .to('[data-hero-da]', { xPercent: -40, autoAlpha: 0 }, 0)
      .to('[data-hero-andrea]', { xPercent: 30, autoAlpha: 0 }, 0)
      .to('[data-hero-sub], [data-hero-cta], [data-hero-scroll]', { autoAlpha: 0, y: 30 }, 0)
      .to('[data-hero-chef]', { x: () => { const c = $('[data-hero-chef]'); return innerWidth * 0.27 - (c.offsetLeft + c.offsetWidth / 2); } }, 0)
      .fromTo('[data-hero-quote]', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0 }, 0.35)
      .eventCallback('onUpdate', function (this: gsap.core.Timeline) {
        const p = this.progress();
        const s = p > 0.5 ? 1 : 0;
        dots.forEach((d, i) => d.classList.toggle('on', i === s));
        // state 2: the chef-jacket photo becomes the base image, hover reveals the black one (ripple.ts)
        const swap = Math.min(1, Math.max(0, (p - 0.25) / 0.4));
        dispatchEvent(new CustomEvent('hero-swap', { detail: swap }));
      });

    /* BANNER — opens up on scroll: a thin line draws out from the centre, then the band unfolds */
    const banner = $('[data-banner]');
    banner.style.clipPath = 'inset(var(--by, 0%) var(--bx, 0%))';
    gsap.set(banner, { '--bx': '50%', '--by': '49.5%' });
    gsap.set(banner.children, { autoAlpha: 0, y: 14 });
    gsap.timeline({ scrollTrigger: { trigger: banner, start: 'top 95%', end: 'top 45%', scrub: 0.6 } })
      .to(banner, { '--bx': '0%', ease: 'power2.inOut', duration: 0.45 })
      .to(banner, { '--by': '0%', ease: 'power3.out', duration: 0.55 })
      .to(banner.children, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.4 }, 0.62);

    /* MENU — state 2: big dish photo wipes in over the left half; the right side (title + list) stays put */
    const menu = $('[data-menu]');
    scene(menu)
      .to('[data-menu-collage]', { autoAlpha: 0, x: -80 }, 0)
      .fromTo('[data-menu-big]', { autoAlpha: 1, clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0);

    /* ROOMS — state 2: the photo opens out (full width, down to the block bottom, shade + list on top),
       but its top edge only slides down to just under the viewport top instead of reaching the block top */
    const rooms = $('[data-rooms]');
    const media = $('[data-room-media]');
    const frame = $('[data-room-frame]');
    const photoTop = () => Math.round(Math.max(28, innerHeight * 0.04)); // photo's top edge on screen in state 2
    const geo = () => {
      const s = rooms.getBoundingClientRect(), m = media.getBoundingClientRect();
      const hiddenAbove = Math.max(0, s.height - innerHeight); // part of the block above the screen while pinned
      const top = hiddenAbove + photoTop() - (m.top - s.top); // may be negative: the photo then grows upwards
      return { top, left: s.left - m.left, right: m.right - s.right, bottom: m.bottom - s.bottom };
    };
    const px = (el: Element, prop: string) => parseFloat(getComputedStyle(el).getPropertyValue(prop)) || 0;
    // layout boxes relative to the block, ignoring transforms (the timeline may be mid-way when values are re-measured)
    const absTop = (el: HTMLElement) => { let y = 0, n: HTMLElement | null = el; while (n) { y += n.offsetTop; n = n.offsetParent as HTMLElement | null; } return y; };
    const box = (el: HTMLElement) => { const top = absTop(el) - absTop(rooms); return { top, height: el.offsetHeight, bottom: top + el.offsetHeight }; };
    const left = () => {
      const s = { top: 0, height: rooms.offsetHeight };
      const t = box($('[data-rooms-title]'));
      const tabs = box($('.room-tabs'));
      const pager = box($('.room-pager'));
      const blockTop = Math.min(0, innerHeight - s.height); // block top on screen while pinned
      const edge = Math.max(32, innerHeight * 0.055);        // same breathing room above the title and below the pager
      const topGap = photoTop() + edge;
      const gap = Math.max(32, innerHeight * 0.05);
      const restH = pager.bottom - tabs.top;
      // state 2: the three room names get smaller with tighter rows (transform only, no reflow),
      // the text and pager close up under them
      const LS = 0.72;
      const listH = tabs.height;
      const restH2 = restH - listH * (1 - LS);
      // scale the title (only scaled, so the line breaks stay) so everything fits on screen, never above 0.6
      const sc = Math.max(0.3, Math.min(0.6, (innerHeight - edge - topGap - gap - restH2) / t.height));
      // centre the left column between the photo's top and bottom edge, so the margin above the title equals the one under the pager
      const contentH = t.height * sc + gap + restH2;
      const titleTop = photoTop() + Math.max(24, (innerHeight - photoTop() - contentH) / 2);
      const ty = titleTop - (blockTop + t.top - s.top);
      const titleBottom = titleTop + t.height * sc;
      const dy = titleBottom + gap - (blockTop + tabs.top - s.top);
      return { sc, ty, dy, lift: listH * (1 - LS), LS };
    };
    scene(rooms)
      .eventCallback('onUpdate', function (this: gsap.core.Timeline) { rooms.classList.toggle('is-open', this.progress() > 0.35); })
      .to(frame, { top: () => geo().top, left: () => geo().left, right: () => geo().right, bottom: () => geo().bottom, duration: 1 }, 0)
      .to('[data-badge]', { y: () => geo().top + Math.max(0, 60 - photoTop()), duration: 1 }, 0)
      .to('[data-room-shade]', { autoAlpha: 1 }, 0.3)
      .to('[data-room-caption]', { autoAlpha: 0, duration: 0.3 }, 0)
      // left column: the title shrinks (same line breaks, it is only scaled) and comes fully into view,
      // the room list, text and pager move down under it
      .to('[data-rooms-title]', { scale: () => left().sc, y: () => left().ty, transformOrigin: '0% 0%', duration: 1 }, 0)
      .to('.room-tabs', { y: () => left().dy, scale: () => left().LS, transformOrigin: '0% 0%', duration: 1 }, 0)
      .to('.room-text, .room-pager', { y: () => left().dy - left().lift, duration: 1 }, 0);

    /* ROOMS → AWARDS — the awards block slides over the rooms, which lag behind (parallax) and dim */
    gsap.fromTo('.rooms-grid', { y: 0, autoAlpha: 1 }, {
      y: () => innerHeight * 0.55, autoAlpha: 0.35, ease: 'none',
      scrollTrigger: { trigger: '[data-awards]', start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true },
    });

    /* INSTAGRAM — columns drift apart while scrolling through */
    const ys = [0, -140, 60, -220];
    document.querySelectorAll<HTMLElement>('[data-ig-col]').forEach((col, i) =>
      gsap.to(col, { y: ys[i], ease: 'none', scrollTrigger: { trigger: '[data-ig]', start: 'top bottom', end: 'bottom top', scrub: true } }),
    );

    /* CONTACT — info panel settles onto a surface card */
    gsap.to('[data-contact-panel]', { '--panel': 1, ease: 'none', scrollTrigger: { trigger: '[data-contact]', start: 'top 60%', end: 'top 10%', scrub: true } });

    return () => { gsap.set('[data-hero-chef]', { clearProps: 'x' }); banner.style.clipPath = ''; };
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
