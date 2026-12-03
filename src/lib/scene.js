// Original procedural artwork. No stock imagery, WebGL or animation dependencies.
// Rendering pauses outside the viewport and respects reduced-motion preferences.
export function mountScene(root) {
  const canvas = root.querySelector('canvas');
  const card = root.querySelector('.browser');
  if (!canvas || !card) return;
  const context = canvas.getContext('2d');
  if (!context) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 1;
  let height = 1;
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let visible = false;
  let frame = 0;
  let tick = 0;

  function resize() {
    const bounds = root.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (reduced.matches) draw();
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    x += (targetX - x) * 0.05;
    y += (targetY - y) * 0.05;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    const cx = width * 0.56 + x * 22;
    const cy = height * 0.44 + y * 14;
    const radius = Math.min(width, height) * 0.49;
    const angle = tick * 0.002;
    context.strokeStyle = accent;
    // A woven orbital surface: each curve is a separate meridian.
    for (let strand = 0; strand < 46; strand++) {
      const phase = strand / 46 * Math.PI * 2;
      context.beginPath();
      for (let point = 0; point <= 100; point++) {
        const u = point / 100 * Math.PI * 2;
        const weave = 1 + 0.19 * Math.cos(u * 3 + phase + angle);
        const px = Math.cos(u) * (radius + Math.cos(phase) * radius * 0.30) * weave;
        const py = Math.sin(u) * (radius + Math.cos(phase) * radius * 0.30) * weave;
        const pz = Math.sin(phase) * radius * 0.32;
        const rotation = -0.6 + x * 0.12;
        const sx = px * Math.cos(rotation) - py * Math.sin(rotation);
        const sy = (px * Math.sin(rotation) + py * Math.cos(rotation)) * 0.48 + pz;
        if (point === 0) context.moveTo(cx + sx, cy + sy);
        else context.lineTo(cx + sx, cy + sy);
      }
      context.globalAlpha = 0.10 + 0.19 * (Math.sin(phase + angle) + 1) / 2;
      context.lineWidth = strand % 6 === 0 ? 1 : 0.6;
      context.stroke();
    }
    context.globalAlpha = 1;
    if (!reduced.matches) {
      card.style.transform = `rotateY(${-6 + x * 7}deg) rotateX(${-y * 5}deg) rotateZ(${-3 + x}deg)`;
    }
  }

  function animate() {
    frame = 0;
    if (!root.isConnected) {
      dispose();
      return;
    }
    draw();
    tick++;
    if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(animate);
  }

  function resume() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(animate);
  }

  function pointerMove(event) {
    if (event.pointerType !== 'mouse' || reduced.matches) return;
    const bounds = root.getBoundingClientRect();
    targetX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    targetY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
  }
  function pointerLeave() { targetX = 0; targetY = 0; }
  root.addEventListener('pointermove', pointerMove);
  root.addEventListener('pointerleave', pointerLeave);
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    resume();
  }, { rootMargin: '60px' });
  const sizeObserver = new ResizeObserver(resize);
  observer.observe(root);
  sizeObserver.observe(root);
  document.addEventListener('visibilitychange', resume);
  reduced.addEventListener('change', resume);
  resize();
  function dispose() {
    cancelAnimationFrame(frame);
    root.removeEventListener('pointermove', pointerMove);
    root.removeEventListener('pointerleave', pointerLeave);
    observer.disconnect();
    sizeObserver.disconnect();
    document.removeEventListener('visibilitychange', resume);
    reduced.removeEventListener('change', resume);
  }
  return dispose;
}
