(() => {
  const visual = document.querySelector('.hero-dog');
  const pose = visual?.querySelector('.puppy-pose');
  const blink = visual?.querySelector('.puppy-blink');
  const base = visual?.querySelector('.puppy-base');
  const trigger = visual?.querySelector('.puppy-trigger');
  if (!base || !pose || !blink || !trigger) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let timer;
  let active;
  let blinkMotion;
  let lastReaction = 0;

  function scheduleBlink() {
    clearTimeout(timer);
    if (!visible || reduced.matches || document.hidden) return;
    timer = setTimeout(() => {
      if (!active && blink.complete && blink.naturalWidth) {
        blinkMotion = blink.animate([{opacity:0},{opacity:1,offset:.46},{opacity:1,offset:.59},{opacity:0}], {
          duration:195,
          easing:'ease-in-out'
        });
      }
      scheduleBlink();
    }, 4200 + Math.random() * 2600);
  }

  function react() {
    if (reduced.matches || active || !pose.complete || !pose.naturalWidth) return;
    const now = performance.now();
    if (now - lastReaction < 1100 && lastReaction !== 0) return;
    lastReaction = now;
    blinkMotion?.cancel();
    const frames = [
      {opacity:0},
      {opacity:1,offset:.2},
      {opacity:1,offset:.76},
      {opacity:0}
    ];
    const timing = {duration:1050,easing:'ease-in-out'};
    const baseFade = base.animate(frames.map(key => ({...key,opacity:1-key.opacity})), timing);
    active = pose.animate(frames, timing);
    active.onfinish = active.oncancel = () => {
      baseFade.cancel();
      active = null;
    };
  }

  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    scheduleBlink();
  });
  observer.observe(visual);
  trigger.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') react();
  });
  trigger.addEventListener('click', react);
  document.addEventListener('visibilitychange', scheduleBlink);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      active?.cancel();
      blink.getAnimations().forEach(animation => animation.cancel());
    }
    scheduleBlink();
  });
})();
