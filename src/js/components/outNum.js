import gsap from 'gsap';

const COUNTER_DURATION = 2.2;
const COUNTER_EASE = 'power2.out';

export function animateFigure(num, elem) {
  const target = Number(num);
  if (!Number.isFinite(target) || !elem) return null;

  const state = { value: 0 };
  elem.textContent = '0';

  return gsap.to(state, {
    value: target,
    duration: COUNTER_DURATION,
    ease: COUNTER_EASE,
    onUpdate() {
      elem.textContent = Math.round(state.value);
    },
    onComplete() {
      elem.textContent = target;
    },
  });
}

function initFiguresCounter() {
  const section = document.querySelector('.figures');
  if (!section) return;

  const items = section.querySelectorAll('[data-fig]');
  let played = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || played) return;
        played = true;

        items.forEach((item) => {
          animateFigure(item.dataset.fig, item.querySelector('span'));
        });

        observer.disconnect();
      });
    },
    { threshold: 0.25 },
  );

  observer.observe(section);
}

initFiguresCounter();
