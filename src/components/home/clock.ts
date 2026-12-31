export const interval = 7200;

export function runClock(render: (time: number, running: boolean) => void, art?: HTMLElement, initialStill = 4500) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches;
  let position = playing ? 0 : initialStill;
  let visible = true;
  let last = performance.now();

  function tick(now: number) {
    if (playing && visible && !document.hidden) {
      position += Math.max(0, now - last);
      render(position, playing);
    }
    last = now;
    requestAnimationFrame(tick);
  }
  function send(action: string) {
    if (action === 'toggle') playing = !playing;
    if (action === 'restart') { position = 0; playing = true; }
    if (action.startsWith('seek:')) position = Number(action.slice(5));
    last = performance.now();
    render(position, playing);
  }
  window.addEventListener('hero-control', e => send((e as CustomEvent).detail));
  reduced.addEventListener('change', () => {
    if (reduced.matches) { playing = false; position = initialStill; send('ready'); }
  });
  if (art) new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(art);
  document.addEventListener('visibilitychange', () => last = performance.now());
  render(position,playing);
  requestAnimationFrame(tick);
  return send;
}
