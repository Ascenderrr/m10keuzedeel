const MOBILE_QUERY = '(max-width: 63.999em)';

export function initNavigation() {
  const dialog = document.getElementById('site-nav');
  const button = document.querySelector('[data-menu-button]');
  const closeButton = document.querySelector('[data-menu-close]');
  if (!dialog || !button) return;

  const media = window.matchMedia(MOBILE_QUERY);
  const isMobile = () => media.matches;
  let lastFocus = null;

  const setExpanded = (value) => button.setAttribute('aria-expanded', String(value));

  const sync = () => {
    if (isMobile()) {
      if (dialog.open && dialog.matches(':modal')) dialog.close();
      dialog.removeAttribute('open');
      button.hidden = false;
      return;
    }

    if (dialog.open && dialog.matches(':modal')) dialog.close();
    dialog.setAttribute('open', '');
    button.hidden = true;
    document.body.classList.remove('nav-open');
  };

  const open = () => {
    if (!isMobile()) return;
    lastFocus = document.activeElement;
    dialog.showModal();
    setExpanded(true);
    document.body.classList.add('nav-open');
    closeButton?.focus();
  };

  const close = () => {
    if (dialog.open) dialog.close();
    setExpanded(false);
    document.body.classList.remove('nav-open');
    const target = lastFocus instanceof HTMLElement ? lastFocus : button;
    target.focus();
  };

  button.addEventListener('click', () => {
    if (dialog.open) close();
    else open();
  });

  closeButton?.addEventListener('click', close);

  dialog.addEventListener('close', () => {
    setExpanded(false);
    document.body.classList.remove('nav-open');
    if (isMobile()) button.focus();
  });

  dialog.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (isMobile() && dialog.open) dialog.close();
    });
  });

  media.addEventListener('change', sync);
  sync();
}
