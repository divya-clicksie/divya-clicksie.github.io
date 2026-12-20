import { sendGoal } from './plausible';

// Sample whole page loads so impressions and opens share a denominator.
// Watch headings because a full card can be taller than a phone viewport.
const sampled = 'IntersectionObserver' in window && Math.random() < 0.2;
const pending = new Map<Element, () => void>();
const observer = sampled ? new IntersectionObserver(entries => {
  if (document.hidden) return;
  for (const entry of entries) {
    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) pending.get(entry.target)?.();
  }
}, { threshold: 0.5 }) : null;
if (observer) {
  document.addEventListener('visibilitychange', () => {
    observer.disconnect();
    if (!document.hidden) for (const heading of pending.keys()) observer.observe(heading);
  });
}

document.querySelectorAll<HTMLElement>('#features > article[data-art]').forEach((post, index) => {
  // Capture the fixed artwork ID and actual build order before demos mount.
  const card = post.dataset.art;
  const heading = post.querySelector('.front h2');
  if (!card || heading?.id !== `${card}-title`) return;
  const props = {
    placement: 'home-feed', card, position: String(index + 1), sampled: sampled ? 'yes' : 'no',
  };
  let opened = false;
  let interacted = false;

  const impression = () => {
    if (!pending.delete(heading)) return;
    observer?.unobserve(heading);
    sendGoal('card-impression', props, false);
  };
  if (observer) {
    pending.set(heading, impression);
    if (!document.hidden) observer.observe(heading);
  }

  function interact() {
    if (!opened || interacted) return;
    interacted = true;
    sendGoal('card-interact', props);
  }

  function activate(event: MouseEvent) {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (event.target.closest('.controls a.action')) {
      sendGoal('card-cta', props);
      return;
    }
    if (event.type !== 'click') return;
    if (event.target.closest('.front button.open') && !opened) {
      opened = true;
      // An immediate tap can precede the observer or reach only the image.
      impression();
      sendGoal('card-open', props);
    } else if (event.target.closest('figure button, figure a[data-full]')
        && !event.target.closest('[aria-disabled="true"], care-vault-preview .title button')) {
      interact();
    }
  }
  post.addEventListener('click', activate, true);
  post.addEventListener('auxclick', activate, true);
  post.addEventListener('input', event => {
    if (event.isTrusted && event.target instanceof HTMLInputElement) interact();
  });
  // A swiped or keyboard-navigated print can change without a click.
  post.addEventListener('scroll', event => {
    if (event.target instanceof Element && event.target.matches('imprint-carousel .track')
        && event.target.scrollLeft > 0) interact();
  }, true);
});
