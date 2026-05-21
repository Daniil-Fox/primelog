const time = 2500;
const step = 1;

export function outNum(num, elem) {
  const target = Number(num);
  if (!Number.isFinite(target) || !elem) return;

  let n = Math.max(0, Math.round(target - 30));
  const t = Math.max(16, Math.round(time / (target / step)));

  const interval = setInterval(() => {
    n += step;
    if (n >= target) {
      n = target;
      clearInterval(interval);
    }
    elem.textContent = n;
  }, t);
}

function initFiguresCounter() {
  const section = document.querySelector(".figures");
  if (!section) return;

  const items = section.querySelectorAll("[data-fig]");
  let played = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || played) return;
        played = true;
        items.forEach((elem) => {
          outNum(elem.dataset.fig, elem.querySelector("span"));
        });
        observer.disconnect();
      });
    },
    { threshold: 0.25 },
  );

  observer.observe(section);
}

initFiguresCounter();
