import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

function getRevealTargets(section) {
  const container = section.querySelector('.container');
  if (container) {
    return [...container.children];
  }

  return [...section.children].filter(
    (el) => !el.classList.contains('visually-hidden'),
  );
}

function initHeroAnimation() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const title = hero.querySelector('.hero__title');
  const text = hero.querySelector('.hero__text');
  const btn = hero.querySelector('.hero__btn');
  const img = hero.querySelector('.hero__img');

  if (prefersReducedMotion) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from(title, { opacity: 0, y: 36, duration: 0.85 })
    .from(text, { opacity: 0, y: 24, duration: 0.65 }, '-=0.45')
    .from(btn, { opacity: 0, y: 18, duration: 0.55 }, '-=0.35')
    .fromTo(
      img,
      { x: '12%', opacity: 0 },
      { x: 0, opacity: 1, duration: 1.15, ease: 'power3.out' },
      '-=0.35',
    );
}

function initSectionReveals() {
  if (prefersReducedMotion) return;

  const sections = gsap.utils.toArray('main > section:not(.hero)');

  sections.forEach((section) => {
    const targets = getRevealTargets(section);
    if (!targets.length) return;

    gsap.from(targets, {
      opacity: 0,
      y: 48,
      duration: 0.9,
      stagger: 0.14,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 82%',
        once: true,
      },
    });
  });
}

initHeroAnimation();
initSectionReveals();
