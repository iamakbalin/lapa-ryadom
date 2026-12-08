(() => {
  const visual = document.querySelector('.hero-dog');
  const portrait = visual?.querySelector('img');
  const canvas = visual?.querySelector('canvas');
  const context = canvas?.getContext('2d');
  if (!portrait || !context || !window.ResizeObserver) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let frame = 0;
  let nodStarted = null;

  function draw() {
    if (!width || !height || !portrait.naturalWidth) return;
    const sourceWidth = portrait.naturalWidth;
    const sourceHeight = portrait.naturalHeight;
    const scale = Math.min(width / sourceWidth, height / sourceHeight);
    const left = (width - sourceWidth * scale) / 2;
    const top = height - sourceHeight * scale;
    const neck = Math.round(sourceHeight * .42);
    context.clearRect(0, 0, width, height);

    if (x === 0 && y === 0) {
      context.drawImage(portrait, left, top, sourceWidth * scale, sourceHeight * scale);
      return;
    }

    // Taper movement down to zero at the neck so the paws and body stay put.
    const influence = row => Math.pow(Math.max(0, 1 - row / neck), 1.45);
    const vertical = row => top + (row + y * influence(row)) * scale;
    for (let row = 0; row < neck; row += 3) {
      const end = Math.min(row + 3, neck);
      const startY = vertical(row);
      context.drawImage(portrait, 0, row, sourceWidth, end - row,
        left + x * influence(row) * scale, startY,
        sourceWidth * scale, vertical(end) - startY + .35);
    }
    context.drawImage(portrait, 0, neck, sourceWidth, sourceHeight - neck,
      left, top + neck * scale, sourceWidth * scale, (sourceHeight - neck) * scale);
  }

  function tick(now) {
    frame = 0;
    let nod = 0;
    if (nodStarted !== null) {
      const progress = Math.min((now - nodStarted) / 640, 1);
      nod = Math.sin(progress * Math.PI) * 19;
      if (progress === 1) nodStarted = null;
    }
    const goalY = targetY + nod;
    x += (targetX - x) * .16;
    y += (goalY - y) * .16;
    const moving = nodStarted !== null || Math.abs(targetX - x) + Math.abs(goalY - y) > .12;
    if (!moving) {
      x = targetX;
      y = targetY;
    }
    draw();
    if (moving) frame = requestAnimationFrame(tick);
  }

  function start() {
    if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(tick);
  }

  function refresh() {
    if (!portrait.naturalWidth || reducedMotion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      x = y = targetX = targetY = 0;
      nodStarted = null;
      canvas.hidden = true;
      visual.removeAttribute('data-animated');
      return;
    }
    const box = visual.getBoundingClientRect();
    width = box.width;
    height = box.height;
    if (!width || !height) return;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    draw();
    canvas.hidden = false;
    visual.setAttribute('data-animated', '');
  }

  visual.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const box = visual.getBoundingClientRect();
    targetX = ((event.clientX - box.left) / box.width - .5) * 60;
    targetY = ((event.clientY - box.top) / box.height - .5) * 20;
    start();
  });
  visual.addEventListener('pointerleave', () => {
    targetX = targetY = 0;
    start();
  });
  visual.addEventListener('pointerup', event => {
    if (event.pointerType === 'mouse' || reducedMotion.matches) return;
    nodStarted = performance.now();
    start();
  });

  new ResizeObserver(refresh).observe(visual);
  reducedMotion.addEventListener('change', refresh);
  portrait.addEventListener('load', refresh);
  refresh();
})();
