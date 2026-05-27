const MOBILE_MAX = 576;

function isMobileViewport() {
  return window.matchMedia(`(max-width: ${MOBILE_MAX}px)`).matches;
}

function initWayHints() {
  const items = document.querySelectorAll('.way__line-item');
  if (!items.length) return;

  const closeAll = () => {
    items.forEach((item) => item.classList.remove('is-active'));
  };

  items.forEach((item) => {
    item.addEventListener('click', () => {
      if (!isMobileViewport()) return;

      const wasActive = item.classList.contains('is-active');
      closeAll();
      if (!wasActive) {
        item.classList.add('is-active');
      }
    });
  });

  window.addEventListener('resize', () => {
    if (!isMobileViewport()) closeAll();
  });
}

initWayHints();
