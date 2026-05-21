const MOBILE_MAX = 576;
const VISIBLE_COUNT = 6;
const LABEL_MORE = 'все прочие услуги';
const LABEL_LESS = 'скрыть';

function isMobileViewport() {
  return window.matchMedia(`(max-width: ${MOBILE_MAX}px)`).matches;
}

function getCollapsedHeight(items, cards) {
  const lastVisible = cards[VISIBLE_COUNT - 1];
  if (!lastVisible) return items.scrollHeight;
  return lastVisible.offsetTop + lastVisible.offsetHeight;
}

function initExtraService() {
  const section = document.querySelector('.extra-service');
  if (!section) return;

  const items = section.querySelector('.extra-service__items');
  const btn = section.querySelector('.extra-service__btn');
  const cards = [...section.querySelectorAll('.extra-service__card')];

  if (!items || !btn || cards.length <= VISIBLE_COUNT) return;

  let expanded = false;

  const setCollapsed = () => {
    expanded = false;
    items.classList.remove('is-expanded');
    items.classList.add('is-collapsed');
    items.style.maxHeight = `${getCollapsedHeight(items, cards)}px`;
    btn.textContent = LABEL_MORE;
    btn.setAttribute('aria-expanded', 'false');
  };

  const setExpanded = () => {
    expanded = true;
    items.classList.remove('is-collapsed');
    items.classList.add('is-expanded');
    items.style.maxHeight = `${items.scrollHeight}px`;
    btn.textContent = LABEL_LESS;
    btn.setAttribute('aria-expanded', 'true');
  };

  const resetDesktop = () => {
    expanded = false;
    items.classList.remove('is-collapsed', 'is-expanded');
    items.style.maxHeight = '';
    btn.textContent = LABEL_MORE;
    btn.setAttribute('aria-expanded', 'false');
  };

  const applyMode = () => {
    if (!isMobileViewport()) {
      resetDesktop();
      return;
    }
    if (expanded) {
      setExpanded();
    } else {
      setCollapsed();
    }
  };

  btn.addEventListener('click', () => {
    if (!isMobileViewport()) return;

    if (expanded) {
      const collapsed = getCollapsedHeight(items, cards);
      items.style.maxHeight = `${items.scrollHeight}px`;
      items.offsetHeight;
      requestAnimationFrame(() => {
        items.classList.add('is-collapsed');
        items.classList.remove('is-expanded');
        items.style.maxHeight = `${collapsed}px`;
      });
      expanded = false;
      btn.textContent = LABEL_MORE;
      btn.setAttribute('aria-expanded', 'false');
    } else {
      setExpanded();
    }
  });

  items.addEventListener('transitionend', (e) => {
    if (e.propertyName !== 'max-height') return;
    if (items.classList.contains('is-expanded')) {
      items.style.maxHeight = 'none';
    }
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(applyMode, 150);
  });

  applyMode();
}

initExtraService();
