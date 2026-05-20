function initFaq() {
  const items = document.querySelectorAll('.faq__item');
  if (!items.length) return;

  items.forEach((item) => {
    const header = item.querySelector('.faq__item-header');
    const body = item.querySelector('.faq__item-body');
    if (!header || !body) return;

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      if (isOpen) {
        body.style.maxHeight = `${body.scrollHeight}px`;
        body.offsetHeight;
        requestAnimationFrame(() => {
          body.style.maxHeight = '0';
        });
        item.classList.remove('is-open');
      } else {
        body.style.maxHeight = `${body.scrollHeight}px`;
        item.classList.add('is-open');
      }
    });

    body.addEventListener('transitionend', (e) => {
      if (e.propertyName !== 'max-height') return;
      if (item.classList.contains('is-open')) {
        body.style.maxHeight = 'none';
      }
    });
  });
}

initFaq();
