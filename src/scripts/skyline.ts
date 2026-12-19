const cat = document.querySelector<HTMLButtonElement>('.skyline__cat');
if (cat) {
  const allowMotion = window.matchMedia(
    '(prefers-reduced-motion: no-preference)',
  );
  const syncMotion = (): void => {
    cat.disabled = !allowMotion.matches;
    if (cat.disabled) {
      cat.setAttribute('aria-pressed', 'false');
      cat.setAttribute('aria-hidden', 'true');
    } else {
      cat.removeAttribute('aria-hidden');
    }
  };
  syncMotion();
  allowMotion.addEventListener('change', syncMotion);
  cat.addEventListener('click', (): void => {
    cat.setAttribute(
      'aria-pressed',
      String(cat.getAttribute('aria-pressed') !== 'true'),
    );
  });
}
