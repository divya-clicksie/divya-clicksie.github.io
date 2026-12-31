import { interval, runClock } from './clock';
import { story, starts, storyLength } from './story';
import { singlePhone } from './singlePhone';
// In the comparison, all frames use the parent's clock and either set of
// controls can steer it. A standalone preview owns its own clock.
const art = document.querySelector<HTMLElement>('.art')!;
const device = art.querySelector<HTMLElement>('.handset');
const renderPhone = device && singlePhone(device);
const controls = document.querySelector<HTMLElement>('.playback')!;
const toggle = controls.querySelector<HTMLButtonElement>('.toggle')!;
const scenes = controls.querySelectorAll<HTMLButtonElement>('.scene');
const captions = controls.querySelectorAll<HTMLElement>('[data-caption]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const paired = window.parent !== window && location.search.includes('paired');
const clock = paired ? window.parent : window;

let previous = -1;
let previousStep = '';
let playing = !reduced.matches;
let lastSecond = -1;

function write(selector: string, value: string) {
  art.querySelectorAll(selector).forEach(node => {
    if (node.textContent !== value) node.textContent = value;
  });
}

function effect(selector: string, frames: Keyframe[], duration = 540) {
  if (reduced.matches || !playing) return;
  art.querySelector(selector)?.animate(frames, {duration, easing: 'ease-out'});
}

function render(time: number, running: boolean) {
  // The shorter A/B loops and the longer story share transport controls.
  time %= renderPhone ? storyLength : interval * scenes.length;
  const scene = renderPhone ? story.findIndex((beat,i) => time < starts[i] + beat.duration) : Math.floor(time / interval);
  const ms = renderPhone ? time - starts[scene] : time % interval;
  const changed = previous !== scene;
  if (playing !== running || previous < 0) {
    playing = running;
    toggle.toggleAttribute('data-paused', !playing);
    toggle.setAttribute('aria-label', playing ? 'Pause preview' : 'Play preview');
    if (!playing && !renderPhone) art.getAnimations({subtree:true}).forEach(a => a.finish());
  }
  if (changed) {
    art.dataset.scene = renderPhone ? story[scene].id : String(scene);
    scenes.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === scene));
      if (renderPhone) button.toggleAttribute('data-done', i < scene);
      captions[i].hidden = i !== scene;
    });
    if (!renderPhone) write('[data-time]', ['8:14','8:24','9:34'][scene]);
    if (!renderPhone) write('[data-value="diaper"]', ['Wet · 32m ago','Wet · 42m ago','Wet · 1h 52m ago'][scene]);
    previous = scene;
  }
  controls.style.setProperty('--progress', String(ms / (renderPhone ? story[scene].duration : interval)));
  if (renderPhone) return renderPhone(scene, ms, running, captions[scene].querySelector('small')!);
  const oz = scene ? 3 : [550,1200,1850].filter(t => ms >= t).length;
  const synced = scene !== 0 || ms >= 2450;
  const asleep = scene === 1 && ms >= 1600;
  const napSynced = scene === 1 && ms >= 2450;
  const open = scene === 2 && ms >= 1550;
  const touch = scene === 2 && ms >= 1150 && !open;
  const seconds = Math.max(0, Math.floor((ms - 1600)/1000));
  if (asleep && seconds !== lastSecond) {
    lastSecond = seconds;
    write('.front [data-value="sleep"]', 'Asleep · ' + seconds + 's');
    if (napSynced) write('[data-live]', 'Asleep · ' + seconds + 's');
  }
  const key = [scene, oz, synced, asleep, napSynced, open, touch].join('/');
  if (key === previousStep) return;
  previousStep = key;
  art.toggleAttribute('data-match', scene === 0 && synced);
  art.toggleAttribute('data-previous', !synced);
  art.toggleAttribute('data-open', open);
  art.toggleAttribute('data-touch', touch);
  captions[0].querySelector('strong')!.textContent = synced ? 'Dad logged 3 oz at 8:14 AM' : 'Three taps for a 3 oz bottle';
  captions[0].querySelector('span')!.textContent = synced ? 'Mom sees the bottle in the free app.' : 'Dad taps once for each ounce.';
  art.toggleAttribute('data-asleep', asleep);
  const elapsed = ['Just now','10m ago','1h 20m ago'][scene];
  for (const who of ['.front', '.rear']) {
    const amount = who === '.front' || synced ? oz : 0;
    write(who+' [data-stamp]', amount ? 'Formula · 8:14 AM' : 'Previous bottle');
    write(who+' [data-value="formula"]', amount ? elapsed + ' · ' + amount + ' oz' : '2h 20m ago · 4 oz');
    write(who+' [data-value="sleep"]', scene === 2 ? 'Asleep · 1h 10m' :
      (who === '.front' ? asleep : napSynced) ? 'Asleep · ' + seconds + 's' : scene ? 'Awake · 58m' : 'Awake · 48m');
  }
  write('[data-live]', napSynced ? 'Asleep · ' + seconds + 's' : 'Awake · 58m');
  write('[data-start]', napSynced ? 'Since 8:24 AM' : 'Since 7:26 AM');
  write('[data-result]', scene === 1 ? napSynced ? 'Nap timer' : 'Awake · 58m' : synced ? '3 oz bottle' : 'Previous bottle');
  write('[data-detail]', scene === 1 ? napSynced ? 'Since 8:24 AM' : 'Since 7:26 AM'
    : synced ? '8:14 AM · Dad' : '4 oz · 5:54 AM');

  if (changed) {
    if (time > 100) effect('.front .glass', [{opacity:.84},{opacity:1}], 320);
    return;
  }
  if ((scene === 0 && synced) || (scene === 1 && napSynced)) {
    const pop = [{transform:'translateY(6px) scale(.96)', opacity:.55}, {transform:'translateY(-2px) scale(1.03)',opacity:1}, {transform:'none'}];
    effect('.receipt', pop);
    effect('.trail path', [{strokeDashoffset:'30'}, {strokeDashoffset:'0'}], 750);
    effect(scene ? '.tile' : '.rear .formula', pop);
  } else if ((scene === 0 && oz) || asleep) {
    const selector = scene ? '.front .sleep .icons i' : '.front .formula .icons i';
    effect(selector, [{transform:'scale(1)'},{transform:'scale(.78)'},{transform:'scale(1.07)'},{transform:'scale(1)'}],430);
    effect('.front ' + (scene ? '.sleep' : '.formula') + ' b', [{opacity:.3},{opacity:1}],350);
    const target = art.querySelector(selector)!;
    target.classList.remove('pulse');
    void target.getBoundingClientRect();
    target.classList.add('pulse');
  } else if (open) {
    effect('.history', [{opacity:.1},{opacity:1}]);
  }
}

function command(action: string) {
  clock.dispatchEvent(new CustomEvent('hero-control', {detail:action}));
}
toggle.onclick = () => command('toggle');
controls.querySelector<HTMLButtonElement>('.replay')!.onclick = () => command('restart');
scenes.forEach((button,i) => button.onclick = () => {
  const start = renderPhone ? starts[i] : i * interval;
  const still = renderPhone ? story[i].still : 4500;
  command('seek:' + (start + (playing ? 0 : still)));
});

if (paired) {
  window.addEventListener('hero-frame', e => {
    const {time, running} = (e as CustomEvent).detail;
    render(time, running);
  });
  command('ready');
} else {
  runClock(render, art, renderPhone ? story[0].still : undefined);
}
