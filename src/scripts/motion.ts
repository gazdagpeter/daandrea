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

    /* MENU — state 2: big dish photo wipes in from the left, title joins the list */
    const menu = $('[data-menu]');
    const h2 = menu.querySelector<HTMLElement>('[data-menu-head] h2')!;
    const list = $('[data-menu-listwrap]');
    scene(menu)
      .to('[data-menu-collage]', { autoAlpha: 0, x: -80 }, 0)
      .to('[data-menu-head] p', { autoAlpha: 0 }, 0)
      .fromTo('[data-menu-big]', { autoAlpha: 1, clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
      .to(h2, {
        x: () => list.getBoundingClientRect().left - h2.getBoundingClientRect().left + Number(gsap.getProperty(h2, 'x')),
        y: () => list.getBoundingClientRect().top - h2.getBoundingClientRect().bottom - 56 + Number(gsap.getProperty(h2, 'y')),
        scale: 0.6,
        transformOrigin: 'left bottom',
      }, 0);

    /* ROOMS — state 2: photo opens to full bleed, selector sits on top of it */
    const rooms = $('[data-rooms]');
    const media = $('[data-room-media]');
    const frame = $('[data-room-frame]');
    const off = () => {
      const s = rooms.getBoundingClientRect(), m = media.getBoundingClientRect();
      return { top: s.top - m.top, left: s.left - m.left, right: m.right - s.right, bottom: m.bottom - s.bottom };
    };
    scene(rooms)
      .to(frame, { top: () => off().top, left: () => off().left, right: () => off().right, bottom: () => off().bottom, duration: 1 }, 0)
      .to('[data-room-shade]', { autoAlpha: 1 }, 0.3)
      .to('[data-rooms-title], [data-room-caption]', { autoAlpha: 0 }, 0)
      .to('[data-badge]', { y: () => rooms.getBoundingClientRect().bottom - media.getBoundingClientRect().top - 260, x: -40 }, 0);

    /* AWARDS — state 2: diploma to the centre, pillars stack on the right (flakes keep drifting in CSS) */
    const awards = $('[data-awards]');
    scene(awards)
      .to('[data-awards-a]', { autoAlpha: 0, y: -60 }, 0)
      .fromTo('[data-awards-b]', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0 }, 0.3);

    /* INSTAGRAM — columns drift apart while scrolling through */
    const ys = [0, -140, 60, -220];
    document.querySelectorAll<HTMLElement>('[data-ig-col]').forEach((col, i) =>
      gsap.to(col, { y: ys[i], ease: 'none', scrollTrigger: { trigger: '[data-ig]', start: 'top bottom', end: 'bottom top', scrub: true } }),
    );

    /* CONTACT — info panel settles onto a surface card */
    gsap.to('[data-contact-panel]', { '--panel': 1, ease: 'none', scrollTrigger: { trigger: '[data-contact]', start: 'top 60%', end: 'top 10%', scrub: true } });

    return () => gsap.set('[data-hero-chef]', { clearProps: 'x' });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
