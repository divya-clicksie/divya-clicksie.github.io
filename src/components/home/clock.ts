export const interval = 7200;

export function runClock(render: (time: number, running: boolean) => void, art?: HTMLElement, initialStill = 4500) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches;
  let position = playing ? 0 : initialStill;
  let visible = true;
  let last = performance.now();
  let frame = 0;

  function tick(now: number) {
    position += Math.max(0, now - last);
    render(position, playing);
    last = now;
    frame = requestAnimationFrame(tick);
  }

  function updateClock() {
    cancelAnimationFrame(frame);
    last = performance.now();
    if (playing && visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    } else {
      // Native video keeps advancing independently of the animation clock.
      // Preserve the user's play/pause choice while the hero is out of view.
      art?.querySelectorAll('video').forEach(video => video.pause());
    }
  }

  function send(action: string) {
    if (action === 'toggle') playing = !playing;
    if (action === 'restart') { position = 0; playing = true; }
    if (action.startsWith('seek:')) position = Number(action.slice(5));
    render(position, playing);
    updateClock();
  }
  window.addEventListener('hero-control', e => send((e as CustomEvent).detail));
  reduced.addEventListener('change', () => {
    if (reduced.matches) { playing = false; position = initialStill; send('ready'); }
  });
  if (art) new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateClock();
  }).observe(art);
  document.addEventListener('visibilitychange', updateClock);
  send('ready');
  return send;
}
