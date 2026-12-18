const main = document.querySelector('main')!;
const track = document.querySelector<HTMLElement>('.track')!;
const cards = [...track.children] as HTMLElement[];
const previous = document.querySelector<HTMLButtonElement>('.previous')!;
const next = document.querySelector<HTMLButtonElement>('.next')!;
const views = document.querySelectorAll<HTMLButtonElement>('button[data-view]');

function updateArrows() {
  previous.disabled = track.scrollLeft < 1;
  next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
}

function move(direction: number) {
  const inset = parseFloat(getComputedStyle(track).scrollPaddingLeft);
  const offsets = cards.map(card => card.offsetLeft - inset);
  const left = direction > 0
    ? offsets.find(x => x > track.scrollLeft + 2) ?? track.scrollWidth
    : offsets.reverse().find(x => x < track.scrollLeft - 2) ?? 0;
  track.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

function show(view: string) {
  main.dataset.view = view;
  for (const button of views) button.setAttribute('aria-pressed', String(button.dataset.view === view));
  track.scrollLeft = 0;
  track.tabIndex = view === 'all' ? -1 : 0;
  updateArrows();
}

previous.onclick = () => move(-1);
next.onclick = () => move(1);
track.addEventListener('scroll', updateArrows);
track.addEventListener('keydown', event => {
  if (main.dataset.view === 'all' || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  move(event.key === 'ArrowLeft' ? -1 : 1);
});
new ResizeObserver(updateArrows).observe(track);
const narrow = matchMedia('(max-width: 600px)');
const defaultView = () => narrow.matches ? 'mobile' : 'desktop';
narrow.onchange = () => { if (main.dataset.view !== 'all') show(defaultView()); };
for (const button of views) button.onclick = () => show(button.dataset.view!);
show(defaultView());
previous.hidden = next.hidden = views[0].parentElement!.hidden = false;
