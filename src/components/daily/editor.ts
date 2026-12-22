import { track } from '../tools/events';
import { dayForSharing, dayLog, validDay, validEntry, type Entry } from './dailyLog';

const storageKey = 'nubo:tools:v1:baby-log-totalizer';
const blank = new URLSearchParams(location.search).get('blank') === '1';
const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const input = (id: string) => byId<HTMLInputElement>(id);
const log = byId('daily-log');
const form = log.querySelector('form')!;
const activity = form.elements.namedItem('activity') as RadioNodeList;
const day = input('log-date');
const time = input('log-time');
const endDay = input('end-date');
const endTime = input('end-time');
const unit = byId<HTMLSelectElement>('unit');
const amount = input('amount');
const detail = byId<HTMLSelectElement>('detail');
const days = byId<HTMLSelectElement>('days');
const manual = byId<HTMLTextAreaElement>('manual');
const message = byId('message');
const storage = byId('storage');
const error = byId('error');
const shareStatus = byId('share-status');
const includePumping = input('include-pumping');
const pad = (number: number) => String(number).padStart(2, '0');
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const dayLabel = (date: string) => new Date(date).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});
const clock = (stamp: string) => {
  const [hour, minutes] = stamp.split(':');
  return `${Number(hour) % 12 || 12}:${minutes} ${Number(hour) < 12 ? 'am' : 'pm'}`;
};

function describe(row: Entry) {
  const text = `${clock(row.time)} · ${row.kind}`;
  switch (row.kind) {
    case 'Sleep':
      return row.day === row.endDay ? `${text} to ${clock(row.endTime)}`
        : `${dayLabel(row.day)}, ${text} to ${dayLabel(row.endDay)}, ${clock(row.endTime)}`;
    case 'Diaper': return row.detail ? `${text} · ${row.detail}` : text;
    case 'Nursing': return text;
    default: return row.amount === null ? text : `${text} · ${row.amount} ${row.unit}`;
  }
}

let entries: Entry[] = [];
let selected = today;
let editing: Entry | undefined;
let started = false;
let completed = false;
let saveLocally = !blank;
const savedNote = 'This browser saves your log. Nubo doesn’t receive your entries.';
const unsavedNote = 'This sheet stays in this tab only. Closing or reloading it removes your entries.';

function start() {
  if (!started) track('tool-start');
  started = true;
}

function restore() {
  storage.textContent = blank ? unsavedNote : savedNote;
  byId('clear').hidden = blank;
  if (blank) return;
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data?.version !== 1 || !Array.isArray(data.entries) || !data.entries.every(validEntry)) {
      throw new Error('Unsupported log');
    }
    entries = data.entries;
    if (validDay(data.day)) selected = data.day;
  } catch {
    saveLocally = false;
    storage.textContent = 'Couldn’t open saved entries. ' + unsavedNote;
  }
}

function save() {
  if (!saveLocally) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify({ version: 1, savedAt: Date.now(), entries, day: selected }));
  } catch {
    storage.textContent = 'Couldn’t save the latest changes. Copy or print them before you leave.';
  }
}

function updateFields() {
  byId('amount-label').textContent = activity.value === 'Pump' ? 'Pumped (optional)' : 'Drank (optional)';
  for (const [id, enabled] of [
    ['amount-fields', ['Bottle', 'Pump'].includes(activity.value)],
    ['sleep-fields', activity.value === 'Sleep'],
    ['diaper-field', activity.value === 'Diaper'],
  ] as const) {
    const field = byId(id);
    field.hidden = !enabled;
    field.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select').forEach(el => el.disabled = !enabled);
  }
}

function resetEditor(row?: Entry) {
  editing = row;
  byId('form-title').textContent = row ? 'Edit entry' : 'Add an entry';
  byId('save').textContent = row ? 'Save changes' : 'Add entry';
  byId('cancel').hidden = !row;
  if (row) activity.value = row.kind;
  day.value = row?.day ?? selected;
  time.value = row?.time ?? '';
  endDay.value = row?.kind === 'Sleep' ? row.endDay : day.value;
  endTime.value = row?.kind === 'Sleep' ? row.endTime : '';
  detail.value = row?.kind === 'Diaper' ? row.detail : '';
  const volume = row?.kind === 'Bottle' || row?.kind === 'Pump' ? row : null;
  amount.value = String(volume?.amount ?? '');
  if (volume) unit.value = volume.unit;
  error.textContent = '';
  updateFields();
}

function template(id: string) {
  return byId<HTMLTemplateElement>(id).content.firstElementChild!.cloneNode(true) as HTMLElement;
}

function prepareCopy(personal: ReturnType<typeof dayLog>) {
  const { rows, totals } = dayForSharing(personal, includePumping.checked);
  byId<HTMLButtonElement>('copy').disabled = byId<HTMLButtonElement>('print').disabled = !rows.length;
  shareStatus.textContent = personal.rows.length && !rows.length
    ? 'Only pumping sessions are logged for this day. Include them to copy or print your log.' : '';
  manual.hidden = true;
  manual.value = '';
  byId('record-text').textContent = rows.length ? [
    dayLabel(selected), '',
    ...totals.map(total => total.missing ? total.value : [total.label, total.value, total.detail].filter(Boolean).join(' · ')),
    '', ...rows.map(describe),
  ].join('\n') : '';
  log.classList.toggle('filled', rows.length > 0);
}

function render() {
  const personal = dayLog(entries, selected);
  const { rows, totals } = personal;
  const dates = new Set([today, selected]);
  for (const row of entries) {
    dates.add(row.day);
    if (row.kind === 'Sleep' && row.endTime !== '00:00') dates.add(row.endDay);
  }
  days.replaceChildren(...Array.from(dates).sort().reverse().map(date => new Option(dayLabel(date), date)));
  days.value = selected;
  byId('dates').hidden = dates.size <= 1;
  byId('day-label').textContent = dayLabel(selected);
  byId('totals').replaceChildren(...totals.map(total => {
    const cell = template('total');
    cell.classList.toggle('missing', total.missing);
    cell.querySelector('dt')!.textContent = total.label;
    cell.querySelector('strong')!.textContent = total.value;
    cell.querySelector('span')!.textContent = total.detail || '';
    return cell;
  }));
  byId('help').textContent = rows.length
    ? 'Feeds include nursing and bottles. Only bottles count toward the amount.'
    : 'No entries for this day yet. Add a feed, nap, diaper change or pump session to see your totals.';
  byId('entries').replaceChildren(...rows.map(row => {
    const item = template('entry');
    const title = describe(row);
    item.querySelector('span')!.textContent = title;
    const [edit, remove] = item.querySelectorAll('button');
    edit.setAttribute('aria-label', 'Edit ' + title);
    remove.setAttribute('aria-label', 'Remove ' + title);
    edit.onclick = () => {
      start();
      resetEditor(row);
      message.textContent = 'Editing ' + title;
      day.focus();
    };
    remove.onclick = () => {
      if (!confirm('Remove ' + title + '?')) return;
      start();
      entries = entries.filter(entry => entry !== row);
      if (editing === row) resetEditor();
      save();
      render();
      message.textContent = 'Entry removed.';
      time.focus();
    };
    return item;
  }));
  byId('share').hidden = !rows.length;
  byId('pumping-choice').hidden = !rows.some(row => row.kind === 'Pump');
  // Each new day or change to the entries needs a fresh sharing choice.
  includePumping.checked = false;
  includePumping.onchange = () => prepareCopy(personal);
  prepareCopy(personal);
}

form.oninput = () => {
  start();
  error.textContent = message.textContent = '';
  updateFields();
};
day.onchange = () => {
  if (!validDay(day.value)) return;
  if (!editing) {
    selected = day.value;
    render();
  }
  endDay.value = day.value;
};
days.onchange = () => {
  selected = days.value;
  message.textContent = '';
  resetEditor();
  render();
  day.focus();
};
byId('cancel').onclick = () => {
  message.textContent = 'Edit canceled.';
  resetEditor();
  time.focus();
};
form.onsubmit = event => {
  event.preventDefault();
  start();
  const base = { day: day.value, time: time.value };
  let row: Entry;
  switch (activity.value) {
    case 'Sleep': row = { ...base, kind: 'Sleep', endDay: endDay.value, endTime: endTime.value }; break;
    case 'Diaper': row = { ...base, kind: 'Diaper', detail: detail.value as '' | 'Wet' | 'Dirty' | 'Both' }; break;
    case 'Nursing': row = { ...base, kind: 'Nursing' }; break;
    case 'Pump':
    case 'Bottle':
      row = { ...base, kind: activity.value, amount: amount.value ? amount.valueAsNumber : null, unit: unit.value as 'oz' | 'mL' };
      break;
    default: return;
  }
  if (!validEntry(row)) {
    error.textContent = row.kind === 'Sleep' ? 'Choose a wake date and time after the start.' : 'Check the date, time and amount.';
    (row.kind === 'Sleep' ? endDay : day).focus();
    return;
  }
  if (editing) entries[entries.indexOf(editing)] = row;
  else entries.push(row);
  selected = row.day;
  message.textContent = (editing ? 'Updated ' : 'Added ') + describe(row);
  resetEditor();
  save();
  render();
  if (!completed) track('tool-complete');
  completed = true;
};

function clear(fresh: boolean) {
  if (fresh && entries.length && !confirm('Remove all entries for every date on this sheet and start again?')) return;
  let cleared = true;
  if (!blank) {
    try { localStorage.removeItem(storageKey); } catch { cleared = false; }
  }
  saveLocally = fresh && !blank && cleared;
  storage.textContent = saveLocally ? savedNote : unsavedNote;
  message.textContent = !cleared ? 'Couldn’t clear browser storage. Check your browser’s site data settings.'
    : fresh ? 'The sheet is clear.' : 'Saved log deleted for all dates. You can still see the entries in this tab.';
  if (!fresh) return;
  selected = today;
  entries = [];
  started = completed = false;
  form.reset();
  resetEditor();
  render();
  day.focus();
}
byId('clear').onclick = () => clear(false);
byId('fresh').onclick = () => clear(true);

byId('copy').onclick = async () => {
  const text = byId('record-text').textContent!;
  try {
    await navigator.clipboard.writeText(text);
    shareStatus.textContent = 'Day’s log copied.';
    track('tool-copy');
  } catch {
    if (text !== byId('record-text').textContent) return;
    shareStatus.textContent = 'Select the text above and copy it.';
    manual.hidden = false;
    manual.value = text;
    manual.focus();
    manual.select();
  }
};
byId('print').onclick = () => {
  track('tool-print');
  window.print();
};
byId('blank').onclick = () => {
  log.classList.remove('filled');
  window.addEventListener('afterprint', render, { once: true });
  track('tool-print');
  window.print();
};

restore();
resetEditor();
render();
log.hidden = false;
