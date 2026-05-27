import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

function getRevealTarget(section) {
  return (
    section.querySelector('.container') ||
    section.querySelector('.clients__marquee') ||
    section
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

  const isMobile = window.matchMedia('(max-width: 576px)').matches;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from(title, {
    opacity: 0,
    y: isMobile ? 20 : 36,
    duration: isMobile ? 0.65 : 0.85,
  })
    .from(
      text,
      { opacity: 0, y: isMobile ? 14 : 24, duration: isMobile ? 0.5 : 0.65 },
      '-=0.4',
    )
    .from(
      btn,
      { opacity: 0, y: isMobile ? 12 : 18, duration: isMobile ? 0.45 : 0.55 },
      '-=0.3',
    )
    .fromTo(
      img,
      { x: isMobile ? '8%' : '12%', opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: isMobile ? 0.85 : 1.15,
        ease: 'power3.out',
      },
      '-=0.3',
    );
}

function initSectionReveals() {
  if (prefersReducedMotion) return;

  const sections = gsap.utils.toArray('main > section:not(.hero)');
  const mm = gsap.matchMedia();

  mm.add(
    {
      isMobile: '(max-width: 576px)',
      isDesktop: '(min-width: 577px)',
    },
    (context) => {
      const { isMobile } = context.conditions;
      const tweens = [];

      sections.forEach((section) => {
        const target = getRevealTarget(section);
        if (!target) return;

        const tween = gsap.fromTo(
          target,
          {
            autoAlpha: 0,
            y: isMobile ? 16 : 28,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: isMobile ? 0.55 : 0.75,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: isMobile ? 'top bottom' : 'top 90%',
              once: true,
            },
          },
        );

        tweens.push(tween);
      });

      return () => {
        tweens.forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
      };
    },
  );

  window.addEventListener('load', () => ScrollTrigger.refresh());
}

initHeroAnimation();
initSectionReveals();
