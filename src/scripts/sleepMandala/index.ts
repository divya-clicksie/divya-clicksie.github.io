import Reader from './reader.worker?worker';
import type { SleepImport, SleepSession } from './import';
import { agePeriods, logRange, type AgePeriod } from './periods';
import { addDays, today } from '../../components/tools/calendarAge';
import { drawMandala, formatDuration, mandalaPNG, palettes, prepareMandala, type MandalaData } from './renderer';
import { track } from '../../components/tools/events';

const find = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const input = (id: string) => find<HTMLInputElement>('#' + id);
const studio = find('#tool');
const heading = find('#maker-title');
const initialHeading = Array.from(heading.childNodes);
const initialCaption = find('#caption').textContent;
const choose = find<HTMLButtonElement>('#choose');
const sample = find<HTMLButtonElement>('#sample');
const sampleYear = find<HTMLButtonElement>('#sample-year');
const file = input('file');
const error = find('#file-error');
const progress = find('#progress');
const issue = find('#issue');
const save = find<HTMLButtonElement>('#save');
const saved = find('#saved');
const after = find('#after');
const share = find<HTMLButtonElement>('#share');
const filename = 'Nubo-Sleep-Mandala.png';
const canShare = navigator.canShare?.({ files: [new File([''], filename, { type: 'image/png' })] });
share.hidden = !canShare;
const art = find<HTMLAnchorElement>('#art');
const preview = find<HTMLImageElement>('#art img');
const review = find<HTMLButtonElement>('#review');
const canvas = document.createElement('canvas');
const colors = find('#colors');
const birthday = input('birthday');
const birthdayHint = find('#birthday-hint');
const period = find<HTMLSelectElement>('#period');
const ageChoices = new Map<string, AgePeriod>();
const from = input('from');
const to = input('to');
const highlight = find<HTMLSelectElement>('#highlight');
const customize = find<HTMLDetailsElement>('#customize');
const labels = { huckleberry: 'Huckleberry', nara: 'Nara Baby', nubo: 'Nubo', other: 'Sleep CSV', sample: 'Sample data' };
type Diary = Omit<SleepImport, 'source'> & { source: keyof typeof labels };
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
const zone = dateFormat.resolvedOptions().timeZone.split('/').at(-1)!.replaceAll('_', ' ');
const entryTime = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
let worker: Worker | undefined;
let diary: Diary | undefined;
let picture: MandalaData | undefined;
let palette = palettes[0];
let revision = 0;
let png: Blob | undefined;

function sampleDiary(): Diary {
  const sessions: SleepSession[] = [];
  // A full fictional year, with Month 1 matching the sample print.
  for (let ordinal = 1; ordinal <= 365; ordinal++) {
    const day = (ordinal + 29) % 365 + 1;
    const at = (minute: number) => new Date(2025, 0, ordinal, 0, minute).getTime();
    const shift = day * 31 % 83 - 40;
    const log = (start: number, end: number) => sessions.push({ start: at(start), end: at(end) });
    log(0, 110 + shift);
    log(145 + shift, 375 + day * 11 % 64);
    log(526 - shift, 603 + day * 13 % 28);
    log(751 + shift, 820 + shift + day * 19 % 48);
    if (day % 5) log(960 - shift, 986 - shift + day * 17 % 39);
    log(1170 + shift, 1440);
  }
  return { sessions, source: 'sample', birthday: '2025-01-01', duplicates: 0, skipped: 0 };
}

function clearPreview() {
  if (art.hasAttribute('href')) URL.revokeObjectURL(art.href);
  art.removeAttribute('href');
  preview.removeAttribute('src');
  art.hidden = true;
  png = undefined;
}

// Show the actual export. Browsers downsample images more smoothly than
// large canvases. A slow encode must never replace a newer edit.
async function draw() {
  const version = ++revision;
  saved.textContent = '';
  after.hidden = true;
  save.disabled = share.disabled = review.disabled = true;
  if (!picture) return clearPreview();
  issue.textContent = '';
  find('#color-name').textContent = palette.name;
  try {
    drawMandala(canvas, picture, {
      palette: palette.id, name: input('baby-name').value, title: input('print-name').value,
      center: ageChoices.get(period.value)?.center,
      highlight: highlight.value ? highlight.selectedIndex - 1 : undefined,
      showDates: input('dates').checked, showStats: input('stats').checked,
    });
    const blob = await mandalaPNG(canvas);
    if (version !== revision) return;
    clearPreview();
    png = blob;
    preview.src = art.href = URL.createObjectURL(blob);
    art.hidden = save.disabled = share.disabled = review.disabled = false;
  } catch {
    if (version !== revision) return;
    clearPreview();
    issue.textContent = 'Couldn’t draw this picture. Try a shorter date range or another browser.';
  }
}

function clearAgeChoices() {
  ageChoices.clear();
  period.querySelectorAll('optgroup').forEach(group => group.remove());
}

function updateBirthday(previous = period.value) {
  if (!diary) return;
  clearAgeChoices();
  const valid = birthday.validity.valid && birthday.value <= to.max;
  birthdayHint.classList.toggle('invalid', !valid);
  birthday.setAttribute('aria-invalid', String(!valid));
  if (!birthday.validity.valid) {
    birthdayHint.textContent = 'Choose a valid birthday up to today, or leave it blank.';
  } else if (!valid) {
    birthdayHint.textContent = 'All sleep entries fall before this birthday in ' + zone + '. Check the date or choose All logs.';
  } else if (!birthday.value) {
    birthdayHint.textContent = 'Add a birthday to choose months or years of life.';
  } else {
    birthdayHint.textContent = birthday.value === diary.birthday
      ? (diary.source === 'sample' ? 'Try changing the sample birthday to see how the months shift.' : 'Birthday from your CSV. You can change it.')
      : 'Month 1 starts on your baby’s birthday.';
    let group: HTMLOptGroupElement | undefined;
    for (const range of agePeriods(birthday.value, diary.sessions)) {
      if (group?.label !== range.group) {
        group = document.createElement('optgroup');
        group.label = range.group;
        period.append(group);
      }
      ageChoices.set(range.id, range);
      group.append(new Option(range.label + (range.partial ? ' (partial)' : ''), range.id));
    }
  }
  period.value = previous;
  if (!period.value) period.value = 'all';
  updatePeriod();
}

function updatePeriod() {
  if (!diary) return;
  const selected = ageChoices.get(period.value);
  find('.dates').hidden = period.value !== 'custom';
  if (period.value !== 'custom') {
    to.value = selected?.last ?? to.max;
    from.value = selected?.first ?? (period.value === 'all' ? from.min : addDays(to.max, 1 - Number(period.value))!);
  }
  const first = Date.parse(from.value + 'T00:00');
  const last = Date.parse(to.value + 'T00:00');
  find('#period-note').textContent = selected
    ? dateFormat.formatRange(first, last) + (selected.partial ? ' · Your file covers part of this period.' : '')
    : '';
  let problem = '';
  if (!from.validity.valid || !to.validity.valid) {
    problem = 'Choose dates within the range of your file.';
  } else if (first > last) {
    problem = 'Choose a last day on or after the first day.';
  }
  picture = problem ? undefined : prepareMandala(diary.sessions, first, last);
  if (picture && !picture.loggedDays) {
    picture = undefined;
    problem = 'No sleep recorded in this range. Try different dates.';
  }
  issue.textContent = problem;
  const caption = find('#caption');
  if (!picture) {
    caption.textContent = 'Choose dates with sleep logs to preview your print.';
    draw();
    return;
  }
  const { days, loggedDays, duration } = picture;
  find('#short-sleep').hidden = !picture.hasShortSleep;
  const range = dateFormat.formatRange(first, last);
  const summary = range + ' · ' + loggedDays + ' of ' + days.length + (days.length === 1 ? ' day' : ' days') + ' logged';
  caption.textContent = summary;
  art.dataset.alt = 'Sleep Mandala. ' + (selected ? selected.label + '. ' : '') + summary + '. ' + formatDuration(duration) + ' of sleep recorded.';
  const lastEnd = days.reduce((end, day) => day.marks.at(-1)?.end ?? end, 0);
  find('#last-entry').textContent = 'The last band of sleep shown ends ' + entryTime.format(lastEnd) + ' (' + zone + ').';
  const previous = highlight.value;
  highlight.replaceChildren(new Option('None', ''));
  for (const [index, day] of days.entries()) {
    const label = 'Day ' + (index + 1) + ' · ' + dateFormat.format(day.date);
    highlight.add(new Option(label, String(day.date), false, previous === String(day.date)));
  }
  draw();
}

function showDiary(next?: Diary, initialPeriod?: string) {
  worker?.terminate();
  worker = undefined;
  diary = next;
  picture = undefined;
  revision++;
  progress.textContent = error.textContent = saved.textContent = issue.textContent = '';
  choose.disabled = sample.disabled = sampleYear.disabled = false;
  studio.classList.toggle('editing', !!next);
  clearPreview();
  find('#summary').hidden = find('#editor').hidden = !next;
  find('#intro-copy').hidden = find('#start').hidden = find('#original').hidden = !!next;
  document.querySelectorAll<HTMLElement>('[data-source]').forEach(section => {
    section.hidden = section.dataset.source !== (next?.source || 'sample');
  });
  after.hidden = true;
  customize.open = find<HTMLDetailsElement>('#guide').open = false;
  find('#guide').hidden = !next;
  find('#zone').textContent = find('#last-entry').textContent = '';
  input('baby-name').value = input('print-name').value = '';
  birthday.value = next?.birthday ?? '';
  birthdayHint.textContent = find('#period-note').textContent = '';
  clearAgeChoices();
  input('dates').checked = input('stats').checked = false;
  highlight.replaceChildren();
  palette = palettes[0];
  find<HTMLInputElement>('#colors input').checked = true;
  const record = find('#record');
  const warning = find('#warning');
  if (!next) {
    heading.replaceChildren(...initialHeading);
    canvas.width = 0;
    delete art.dataset.alt;
    record.textContent = warning.textContent = from.value = to.value = '';
    from.min = from.max = to.min = to.max = '';
    find('#caption').textContent = initialCaption;
  } else {
    const { sessions, skipped, duplicates, source } = next;
    heading.textContent = source === 'sample' ? 'Sample Sleep Mandala' : 'Your Sleep Mandala';
    record.textContent = labels[source] + ' · ' + sessions.length.toLocaleString() +
      (sessions.length === 1 ? ' sleep entry' : ' sleep entries') + ' · ' + zone;
    find('#zone').textContent = 'Dates use your device’s time zone (' + zone + '). ' +
      (source === 'huckleberry' ? 'Huckleberry saves clock times without a time zone.'
        : 'Sleep recorded in another time zone can appear on a different date here.');
    warning.textContent = [
      skipped ? 'Skipped ' + skipped + ' incomplete or invalid sleep ' + (skipped === 1 ? 'entry.' : 'entries.') : '',
      duplicates ? 'Counted repeated sleep times once.' : '',
    ].filter(Boolean).join(' ');
    const isSample = source === 'sample';
    find('#replace').textContent = isSample ? 'Choose my CSV' : 'Choose another CSV';
    find('#continue').textContent = source === 'nara' || source === 'huckleberry'
      ? 'Import ' + labels[source] + ' logs into Nubo free ↓' : 'Explore more free Imprints in Nubo ↓';
    const { first, last } = logRange(sessions);
    from.min = to.min = first;
    from.max = to.max = last;
    birthday.max = today();
    for (const option of period.options) {
      if (Number(option.value)) option.hidden = option.disabled = addDays(last, 1 - Number(option.value))! <= first;
    }
    updateBirthday(initialPeriod ?? (period.options[0].hidden ? 'all' : '30'));
    if (!isSample) track('tool-start');
  }
  heading.focus({ preventScroll: true });
  studio.scrollIntoView({ block: 'start' });
}

function fail(message: string) {
  worker?.terminate();
  worker = undefined;
  choose.disabled = sample.disabled = sampleYear.disabled = false;
  progress.textContent = '';
  error.textContent = message + (diary ? ' Your previous print is still here.' : '');
  error.scrollIntoView({ block: 'nearest' });
}

function read(files: FileList) {
  worker?.terminate();
  error.textContent = '';
  if (files.length !== 1) return fail('Choose one CSV at a time.');
  if (files[0].size > 25 * 1024 * 1024) return fail('Choose a CSV under 25 MB. Try exporting a shorter period.');
  progress.textContent = 'Reading sleep times in this browser…';
  choose.disabled = sample.disabled = sampleYear.disabled = true;
  try {
    worker = new Reader();
    worker.onmessage = ({ data }: MessageEvent<SleepImport | { error: string }>) => {
      if ('error' in data) fail(data.error);
      else showDiary(data);
    };
    worker.onerror = () => fail('We couldn’t open this file. Try the original CSV in another browser.');
    worker.postMessage(files[0]);
  } catch {
    fail('This browser couldn’t start the CSV reader. Try another browser.');
  }
}

for (const color of palettes) {
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'palette';
  radio.value = color.id;
  radio.title = color.name;
  radio.setAttribute('aria-label', color.name);
  radio.style.cssText = '--paper:' + color.paper + ';--a:' + color.primary + ';--b:' + color.secondary + ';--c:' + color.accent;
  radio.addEventListener('change', () => { palette = color; draw(); });
  colors.append(radio);
}

choose.disabled = sample.disabled = sampleYear.disabled = false;
choose.onclick = find('#replace').onclick = () => file.click();
sample.onclick = () => showDiary(sampleDiary());
sampleYear.onclick = () => showDiary(sampleDiary(), 'age-12-0');
find('#clear').onclick = () => showDiary();
file.onchange = () => {
  if (file.files?.length) read(file.files);
  file.value = '';
};
window.addEventListener('dragover', event => {
  if (!event.dataTransfer?.types.includes('Files')) return;
  event.preventDefault();
  studio.classList.toggle('dragging', studio.contains(event.target as Node));
});
window.addEventListener('dragleave', event => {
  if (!event.relatedTarget) studio.classList.remove('dragging');
});
window.addEventListener('drop', event => {
  studio.classList.remove('dragging');
  if (!event.dataTransfer?.files.length) return;
  event.preventDefault();
  if (studio.contains(event.target as Node)) read(event.dataTransfer.files);
});

period.onchange = from.onchange = to.onchange = updatePeriod;
birthday.onchange = () => updateBirthday();
input('baby-name').oninput = draw;
find('.options').oninput = draw;
async function exportPicture(sharing: boolean) {
  if (!png) return;
  const version = revision;
  try {
    if (sharing) {
      await navigator.share({ files: [new File([png], filename, { type: 'image/png' })] });
      if (version !== revision) return;
      saved.textContent = 'You shared a copy of this picture.';
    } else {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(png);
      link.download = filename;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30_000);
      saved.textContent = 'Your 1280 × 1600 PNG is ready. Check Downloads or save the picture if it opened in a new tab.';
    }
    if (diary?.source !== 'sample') track('tool-complete');
    after.hidden = diary?.source !== 'huckleberry' && diary?.source !== 'nara';
    (after.hidden ? saved : after).scrollIntoView({ block: 'nearest' });
  } catch (err) {
    if (version !== revision || err instanceof DOMException && err.name === 'AbortError') return;
    saved.textContent = sharing ? 'Try downloading the PNG and sharing it from Files.'
      : 'Couldn’t download the PNG. Open the print and press and hold the picture to save it.';
  }
}
review.onclick = () => {
  art.focus({ preventScroll: true });
  art.scrollIntoView({ block: 'center' });
};
save.onclick = () => exportPicture(false);
share.onclick = () => exportPicture(true);
