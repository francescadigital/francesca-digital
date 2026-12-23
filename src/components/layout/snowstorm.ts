// Commit the change behind a brief veil, then let the last flakes drift away.
export function snowstorm(entering: boolean, apply: () => void) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) {
    apply();
    return () => {};
  }
  const ctx = context;
  canvas.className = "winter-particles";
  canvas.setAttribute("aria-hidden", "true");
  const w = (canvas.width = innerWidth),
    h = (canvas.height = innerHeight);
  document.body.appendChild(canvas);
  const flakes = Array.from({ length: w < 720 ? 175 : 520 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    depth: Math.random(),
    speed: Math.random(),
  }));
  const start = performance.now(),
    duration = entering ? 1160 : 740;
  const direction = entering ? 1 : -1;
  let applied = false;
  function commit() {
    if (!applied) {
      applied = true;
      apply();
    }
  }
  function stop() {
    cancelAnimationFrame(frame);
    canvas.remove();
    commit();
  }
  function draw(now: number) {
    const elapsed = Math.max(0, now - start);
    const t = Math.min(1, elapsed / duration);
    if (t >= 0.46) commit();
    if (elapsed >= duration + (entering ? 3400 : 0)) {
      stop();
      return;
    }
    if (t === 1 && !canvas.hasAttribute("data-settled"))
      canvas.dataset.settled = "";
    const gust = Math.sin(t * Math.PI);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = entering ? "#e8f6ff" : "#ffe9c9";
    ctx.globalAlpha = Math.min(1, gust ** 4 * 1.12) * (entering ? 1 : 0.48);
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = entering ? "white" : "#fff7d9";
    const tail = entering ? Math.min(1, (duration + 3400 - elapsed) / 920) : 0;
    for (const [i, f] of flakes.entries()) {
      const slow = i < flakes.length * 0.16;
      if (t === 1 && !slow) break;
      ctx.globalAlpha = Math.min(
        0.96,
        (slow ? 0.45 * tail : 0) + gust ** 2 * 0.9,
      );
      const x =
        (f.x +
          elapsed * 0.025 +
          Math.sin(elapsed / 480 + f.speed * 30) * 14 +
          direction * t * w * f.depth * 0.85 +
          2 * w) %
        w;
      const y =
        (f.y +
          elapsed * (0.03 + 0.06 * f.depth) +
          direction * t * h * (0.1 + f.speed) +
          2 * h) %
        h;
      ctx.beginPath();
      ctx.arc(
        x,
        y,
        1 + f.depth * 1.8 + gust ** 3 * f.speed ** 2 * (w < 720 ? 12 : 24),
        0,
        2 * Math.PI,
      );
      ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  }
  let frame = requestAnimationFrame(draw);
  return stop;
}
