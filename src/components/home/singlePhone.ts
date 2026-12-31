import { story, voiceSaveAt } from './story';

// All scenes use the same clock, including the side-by-side preview.
// Times are relative to the beginning of each chapter, in milliseconds.
const dadCues = [880,1650,2400,3790,5410];
const dadHoldAt = 6400; // Switch to the settled sleep entry before the clip ends.
const reviewAt = 14200;
// Keep partial phrases aligned with the recording and its fallback stills.
const voiceFrames: [number, string][] = [
  [1240, ''],
  [2050, '“Ella woke up”'],
  [2700, '“Ella woke up around 6:45.”'],
  [4300, ''],
  [5050, '“A few minutes later”'],
  [5850, '“A few minutes later, I changed”'],
  [6950, '“A few minutes later, I changed her wet diaper.”'],
  [8750, ''],
  [9450, '“Soon after”'],
  [10350, '“Soon after, she had 2 oz of breast milk”'],
  [11800, '“Soon after, she had 2 oz of breast milk and 2 oz of formula.”'],
  [reviewAt, ''],
];
const voiceCues = voiceFrames.map(([at]) => at);
const dad = ['dad0', ...dadCues.map((_,i) => 'dad'+(i+1))];
const voice = ['morning', ...voiceCues.map((_,i) => 'voice'+(i+1))];

function setCaption(element: HTMLElement, text: string) {
  if (element.textContent === text) return;
  element.textContent = text;
  element.toggleAttribute('data-quote', text.startsWith('“'));
}

export function singlePhone(phone: HTMLElement) {
  // Browsers can ignore loading="lazy" when scripting is disabled. Keep the
  // phone screens inert until the player runs, leaving the collage visible.
  phone.querySelectorAll('template').forEach(template => template.replaceWith(template.content));
  const get = (selector:string) => phone.querySelector<HTMLElement>(selector)!;
  const captures = new Map(Array.from(phone.querySelectorAll<HTMLImageElement>('[data-frame]'),
    el => [el.dataset.frame!,el] as const));
  const [dadFilm, voiceFilm] = phone.querySelectorAll('video');
  const speech = get('.transcript');
  const recap = get('.recap');
  const touch = get('.touch');
  const sleepFocus = get('.sleep-focus');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = phone.parentElement!;
  const moments = stage.querySelectorAll<HTMLElement>('.moment');
  const panels = stage.querySelectorAll<HTMLElement>('.shift span');
  const activities = phone.querySelectorAll<HTMLElement>('.activity');
  let active: HTMLImageElement | undefined;
  let previous = '';
  let returningToNight = false;
  let preparedNext = false;
  const blocked = new Set<HTMLVideoElement>();

  // Keep hidden scenes out of the opening download. Also prepare the current
  // scene on direct navigation, which can skip the previous chapter entirely.
  function prepare(id: string) {
    const photo = stage.querySelector<HTMLElement>('.moment.' + id);
    if (photo) photo.hidden = false;
    if (id === 'dad') captures.get('dad0')!.loading = 'eager';
    if (id === 'recap') captures.get('morning')!.loading = 'eager';
    if (id === 'forecast') {
      phone.querySelectorAll<HTMLImageElement>('img.activity').forEach(image => image.loading = 'eager');
    }
  }

  // Preserve the native animations where autoplay is supported. The
  // stills underneath also handle reduced motion, buffering and seeking.
  function recording(film:HTMLVideoElement, ms:number, running:boolean, rate = 1) {
    if (!running || blocked.has(film)) {
      if (!film.paused) film.pause();
      film.style.opacity = '0';
      return false;
    }
    if (film.playbackRate !== rate) film.playbackRate = rate;
    if (film.paused) film.play().catch(error => {
      if (error.name !== 'AbortError') blocked.add(film);
    });
    if (film.readyState >= 2 && Math.abs(film.currentTime - ms/1000) > .18) {
      film.currentTime = ms/1000;
    }
    const playing = film.readyState >= 2 && !film.paused && !film.seeking;
    film.style.opacity = playing ? '1' : '0';
    return playing;
  }

  function pulse(ms:number, cues:number[], x:number, y:number) {
    const cue = cues.find(at => ms >= at-265 && ms < at+455);
    if (cue === undefined) return;
    const t = ms - cue;
    touch.style.left = x+'%';
    touch.style.top = y+'%';
    const progress = t < 0 ? -t/265 : t/455;
    touch.style.opacity = String(1-progress);
    touch.style.transform = 'translate(-50%,-50%) scale(' + (1.04+progress*.86) + ')';
  }

  return (scene:number, elapsed:number, running:boolean) => {
    const {id, photo, rate = 1, duration} = story[scene];
    // The transcript, tap indicators and fallback images use the recording's clock.
    const ms = elapsed * rate;
    const motion = running && !reduced.matches;
    speech.toggleAttribute('hidden', id !== 'voice' || ms < 1650 || ms >= reviewAt);
    const locked = id === 'mom' || id === 'forecast';
    if (id !== previous) {
      returningToNight = previous === 'recap' && id === 'shift';
      stage.style.removeProperty('--loop-fade');
      previous = id;
      preparedNext = false;
      prepare(id);
      // Get the next still ready without downloading every fallback behind a playing video.
      if (id === 'dad') captures.get('dad5')!.loading = 'eager';
      if (id === 'play') captures.get('morning')!.loading = 'eager';
      if (id === 'voice') captures.get('adjusted')!.loading = 'eager';
      phone.style.opacity = photo === undefined ? '1' : '0';
      recap.hidden = id !== 'recap';
      if (photo === undefined) {
        phone.toggleAttribute('data-locked',locked);
        phone.toggleAttribute('data-forecast',id === 'forecast');
        get('time').textContent = id === 'mom' ? '6:45' : '8:45';
      }
      if (id !== 'voice') recording(voiceFilm,0,false);
      if (id !== 'dad') recording(dadFilm,0,false);
      moments.forEach(el => el.style.opacity = el.classList.contains(id) ? '1' : '0');
    }
    if (running && !preparedNext && duration - elapsed <= 1500) {
      prepare(story[(scene + 1) % story.length].id);
      preparedNext = true;
    }
    // A brief fade marks the loop without delaying the first 4 AM scene.
    if (returningToNight || id === 'recap') {
      const fade = returningToNight ? 1 - ms / 220 : 1 - (duration - ms) / 170;
      stage.style.setProperty('--loop-fade', String(motion ? Math.max(0, fade) : 0));
      if (returningToNight && ms >= 220) returningToNight = false;
    }
    touch.style.opacity = '0';
    // Call attention to the same card before the voice log and after it saves.
    const focusTime = id === 'wake' ? 3200 : id === 'voice' ? 1050 : 0;
    const focus = Math.min(1, (focusTime - ms) / 320, ms / 220);
    sleepFocus.style.opacity = String(motion ? Math.max(0,focus) : Number(ms < focusTime));
    phone.toggleAttribute('data-listening',id === 'voice' && ms >= 1450);
    if (id === 'recap') return;
    if (photo !== undefined) {
      if (id === 'shift') panels.forEach((panel,i) => {
        // Give the headline a quiet opening before revealing Dad's entries.
        const cue = 1400 + i * 800;
        const progress = reduced.matches ? 1 : Math.min(1, Math.max(0,(ms-cue)/320));
        panel.style.opacity = String(progress);
      });
      return;
    }
    if (locked) {
      activities.forEach((el,i) => {
        const t = motion ? Math.min(1,Math.max(0,(ms-80-(i%3)*115)/360)) : 1;
        el.style.opacity = String(t);
        el.style.transform = 'translateY(' + 6*(1-t)**2 + 'cqw)';
      });
      return;
    }
    const isDad = id === 'dad';
    const film = isDad ? dadFilm : voiceFilm;
    const holding = isDad && ms >= dadHoldAt;
    const playing = id !== 'wake' && recording(film, ms, motion && !holding, rate);
    const index = (isDad ? dadCues : voiceCues).filter(at => at <= ms).length;
    if (!speech.hidden) setCaption(speech, voiceFrames[index-1][1] || 'Listening…');
    const frames = isDad ? dad : voice;
    const frame = captures.get(id === 'wake' ? 'adjusted' : frames[index])!;
    // On a stills-only playback path, preload one step ahead of each tap.
    if (running && id !== 'wake' && (!motion || blocked.has(film)) && frames[index+1]) {
      captures.get(frames[index+1])!.loading = 'eager';
    }
    if (!playing && frame !== active) {
      frame.loading = 'eager';
      if (active) active.hidden = true;
      frame.hidden = false;
      active = frame;
    }
    if (id === 'wake' || !motion) return;
    if (isDad) {
      pulse(ms,dadCues.slice(0,3),84.7,46.35);
      pulse(ms,[dadCues[3]],66.3,71.0);
      pulse(ms,[dadCues[4]],84.7,21.6);
    } else {
      pulse(ms,[850],90.8,91.5);
      pulse(ms,[voiceSaveAt],50,90.5);
    }
  };
}
