// The cards remain readable while this enhancement loads or when motion is disabled.
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (!('PageRevealEvent' in window)) document.documentElement.classList.add('page-enter');

if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
  let observer;
  const running = new Set();
  const revealed = new WeakSet();

  function updateReveals() {
    observer?.disconnect();
    if (!motion.matches) {
      for (const animation of running) animation.cancel();
      return;
    }

    observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        revealed.add(target);
        if (target.matches(':focus-within, :target') || !motion.matches) continue;
        const animation = target.animate(
          [{opacity: .68, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}],
          {duration: 330, easing: 'cubic-bezier(.22,.72,.28,1)'}
        );
        running.add(animation);
        animation.onfinish = animation.oncancel = () => running.delete(animation);
      }
    }, {threshold: .07});

    for (const card of document.querySelectorAll('.note, .row')) {
      if (!revealed.has(card)) observer.observe(card);
    }
  }

  updateReveals();
  motion.addEventListener('change', updateReveals);
}
