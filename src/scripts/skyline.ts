const cat = document.querySelector<HTMLButtonElement>('.skyline__cat');
if (cat) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const syncMotion = (): void => {
    cat.disabled = reduced.matches;
  };
  syncMotion();
  reduced.addEventListener('change', syncMotion);
  cat.addEventListener('click', (): void => {
    cat.setAttribute(
      'aria-pressed',
      String(cat.getAttribute('aria-pressed') !== 'true'),
    );
  });
}
