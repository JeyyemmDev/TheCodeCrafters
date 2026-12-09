(function animateLegalPrompts() {
  const prompts = document.querySelectorAll('[data-legal-prompt]');
  if (!prompts.length) return;

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  prompts.forEach((prompt) => {
    const typedEl = prompt.querySelector('[data-typed-text]');
    if (!typedEl) return;

    const text = typedEl.dataset.typedText || typedEl.textContent || '';
    if (reduceMotion) {
      typedEl.textContent = text;
      return;
    }

    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseAfterType = 1800;
    const pauseAfterDelete = 500;
    let index = 0;
    let deleting = false;

    typedEl.textContent = '';
    prompt.classList.add('is-animating');

    function tick() {
      if (!deleting) {
        typedEl.textContent = text.slice(0, index + 1);
        index += 1;

        if (index === text.length) {
          window.setTimeout(() => {
            deleting = true;
            tick();
          }, pauseAfterType);
          return;
        }

        window.setTimeout(tick, typeSpeed);
        return;
      }

      typedEl.textContent = text.slice(0, index - 1);
      index -= 1;

      if (index === 0) {
        window.setTimeout(() => {
          deleting = false;
          tick();
        }, pauseAfterDelete);
        return;
      }

      window.setTimeout(tick, deleteSpeed);
    }

    window.setTimeout(tick, 300);
  });
})();
