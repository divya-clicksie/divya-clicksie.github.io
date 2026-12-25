import {
  category, elapsed, feeds, forCard, hour, midnight, minute, people, running, sessions, week,
  type Action, type Card, type Chart, type Entry, type Person,
} from './history';

export type Phone = {
  name: Person;
  locked: boolean;
  tab: 'quick' | 'journal';
  expanded?: Card;
  chart: Chart;
  date?: number;
  historyPage: number;
  journalPage?: number;
  step: number;
  unit: 'oz' | 'mL';
};

export function initialPhones(): Phone[] {
  return people.map(name => ({
    name, locked: name === 'Dad', tab: name === 'Dad' ? 'journal' : 'quick',
    chart: 'Bottles', step: 30, unit: 'oz', historyPage: 0,
  }));
}

export function find<T extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) {
  return root.querySelector<T>(selector)!;
}

export const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });
const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
const lockDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
export const names = { sleep: 'Sleep', left: 'Left', right: 'Right', formula: 'Formula', pee: 'Pee', poop: 'Poop', bath: 'Bath' };
const volume = (ml: number, phone: Phone) => phone.unit === 'oz' ? Number((ml / 30).toFixed(1)) : ml;
export const amount = (ml: number, phone: Phone) => volume(ml, phone) + ' ' + phone.unit;
export const count = (n: number, single: string) => n + ' ' + single + (n === 1 ? '' : 's');
export function duration(ms: number) {
  const minutes = Math.floor(ms / minute);
  if (minutes < 1) return Math.max(0, Math.floor(ms / 1000)) + 's';
  if (minutes < 60) return minutes + 'm';
  return Math.floor(minutes / 60) + 'h' + (minutes % 60 ? ' ' + minutes % 60 + 'm' : '');
}
const ago = (timestamp: number, now: number) => now - timestamp < minute ? 'Just now' : duration(now - timestamp) + ' ago';

// Leave the last shared update in view as the visitor switches phones.
export function switchLabel(phone: Phone, events: Entry[], now: number, recent?: Entry) {
  if (!recent) return phone.locked ? 'Lock Screen' : phone.tab === 'quick' ? 'Quick Actions' : phone.chart;
  const at = recent.end ?? recent.at;
  const when = now - at < minute ? 'now' : duration(now - at);
  switch (category(recent.action)) {
    case 'sleep': return running(recent) ? 'Nap · ' + duration(now - at) : 'Awake · ' + when;
    case 'nursing': return running(recent) ? 'Nursing' : 'Feed ended';
    case 'formula': return amount(recent.ml!, phone) + (recent.person === phone.name ? ' logged' : ' · ' + recent.person);
    case 'bath':
    case 'diaper':
      if (category(recent.action) === 'diaper' && !phone.locked && phone.tab === 'journal' && phone.chart === 'Diapers' && !phone.date && at >= midnight(now)) {
        return count(week(events, 'Diapers', now)[6].value, 'change');
      }
      return names[recent.action] + (recent.person === phone.name ? ' logged' : ' · ' + when);
  }
}

function summary(card: Card, rows: Entry[], now: number, phone: Phone) {
  const e = rows[0];
  if (!e) return ['No logs yet', card === 'nursing' && phone.name !== 'Mom' ? 'Shared by Mom' : 'Tap a circle to try'];
  const startOfDay = midnight(now);
  const today = rows.filter(event => event.at >= startOfDay);
  function dailyCount(groups: Entry[][], label: string) {
    const n = groups.filter(group => group[group.length - 1].at >= startOfDay).length;
    return n ? 'Today · ' + count(n, label) : 'No logs today';
  }
  const recent = ago(e.end ?? e.at, now);
  switch (card) {
    case 'formula': {
      const total = today.reduce((sum, entry) => sum + entry.ml!, 0);
      return [recent + ' · ' + amount(e.ml!, phone),
        today.length ? 'Today · ' + amount(total, phone) + ' · ' + count(today.length, 'feed') : 'No bottles logged today'];
    }
    case 'sleep':
      return [running(e) ? 'Sleeping · ' + duration(now - e.at) : 'Awake · ' + duration(now - e.end!),
        today.length || (e.end ?? now) > startOfDay ? 'Today · ' + duration(elapsed(rows, now, startOfDay)) + ' asleep' : 'No sleep logged today'];
    case 'diaper':
      return [recent + ' · ' + names[e.action], dailyCount(sessions(rows), 'change')];
    case 'nursing': {
      const groups = sessions(rows);
      const session = groups[0];
      const value = duration(elapsed(session, now));
      let detail = dailyCount(groups, 'feed');
      if (e.person === phone.name) {
        detail = running(e)
          ? ['left','right'].map(side => side[0].toUpperCase() + ' ' + duration(elapsed(session.filter(x => x.action === side), now))).join(' · ')
          : 'Ended on the ' + e.action;
      }
      return [running(e) ? e.person + ' · ' + value : recent + ' · ' + value, detail];
    }
    case 'bath':
      return [e.at < midnight(now, -1) ? date.format(e.at) : e.at < midnight(now) ? 'Yesterday' : recent, date.format(e.at) + ' · ' + time.format(e.at)];
  }
}

function caption(group: Entry[], now: number, phone: Phone, day?: number) {
  const e = group[0];
  const start = group[group.length - 1].at;
  const when = (start < midnight(now) ? date.format(start) + ' · ' : '') + time.format(start);
  const clock = when + (e.end != null ? ' to ' + time.format(e.end) : '');
  const meta = running(e) ? 'Ongoing' : e.person;
  switch (category(e.action)) {
    case 'formula': return [amount(e.ml!, phone) + ' formula', when + ' · ' + e.person];
    case 'diaper': return [group.map(x => names[x.action]).join(' + '), when + ' · ' + e.person];
    case 'sleep': {
      if (day == null) return [duration(elapsed(group, now)) + ' sleep · ' + meta, clock];
      // The full sleep stays editable, but each day shows only its share.
      const next = midnight(day, 1);
      const ended = (e.end ?? now) >= next;
      const from = start < day ? 'Midnight' : time.format(start);
      const until = ended ? ' to midnight' : e.end != null ? ' to ' + time.format(e.end) : '';
      return [duration(elapsed(group, now, day, next)) + ' sleep · ' + (ended ? e.person : meta), from + until];
    }
    case 'nursing': {
      const detail = e.person === phone.name && group.length === 1 ? names[e.action] : 'Nursing';
      return [detail + ' · ' + duration(elapsed(group, now)) + (running(e) ? ' · Ongoing' : ''), clock];
    }
    case 'bath': return ['Bath', when + ' · ' + e.person];
  }
}

export const tallScreen = matchMedia('(min-height: 780px)');

// Reuse buttons so a timer update never steals focus or resets a scroll position.
function records(list: HTMLElement, groups: Entry[][], now: number, phone: Phone, day?: number) {
  const journal = day != null;
  const size = tallScreen.matches ? 5 : journal ? 4 : 3;
  const pages = Math.max(1, Math.ceil(groups.length / size));
  const page = Math.min((journal ? phone.journalPage : phone.historyPage) ?? 0, pages - 1);
  if (journal && phone.journalPage != null) phone.journalPage = page;
  if (!journal) phone.historyPage = page;
  const pager = find(list.parentElement!, '.pager');
  pager.hidden = pages <= 1;
  find<HTMLButtonElement>(pager, '[data-cmd="prev"]').disabled = page === 0;
  find<HTMLButtonElement>(pager, '[data-cmd="next"]').disabled = page === pages - 1;
  const indicator = find(pager, 'span');
  const pageLabel = (page + 1) + ' of ' + pages;
  if (indicator.textContent !== pageLabel) indicator.textContent = pageLabel;
  const template = find<HTMLTemplateElement>(list.closest('family-demo')!, '[data-record]');
  const existing = new Map(Array.from(list.querySelectorAll<HTMLButtonElement>('.record'), el => [el.dataset.id, el]));
  for (const [i, group] of groups.entries()) {
    const first = group[0];
    const id = String(first.id);
    const btn = existing.get(id) ?? template.content.firstElementChild!.cloneNode(true) as HTMLButtonElement;
    existing.delete(id);
    if (btn !== list.children[i]) list.insertBefore(btn, list.children[i] ?? null);
    btn.dataset.id = id;
    btn.classList.toggle('on-page', Math.floor(i / size) === page);
    const card = category(first.action);
    const [title, subtitle] = caption(group, now, phone, day);
    const readOnly = running(first) || (card === 'nursing' && first.person !== phone.name);
    btn.disabled = readOnly && !journal;
    btn.dataset.cmd = journal ? 'related-history' : 'edit';
    find(btn, 'strong').textContent = title;
    find(btn, 'small').textContent = subtitle;
    find(btn, 'b').textContent = journal ? '›' : readOnly ? '' : 'Edit';
    btn.setAttribute('aria-label', [title, subtitle, journal ? 'View details' : readOnly ? '' : 'Edit'].join(' '));
  }
  existing.forEach(b => b.remove());
  list.classList.toggle('empty', !groups.length);
}

function renderActions(root: HTMLElement, phone: Phone, events: Entry[], now: number) {
  find(root, '[data-amount]').textContent = amount(phone.step, phone) + ' / tap';
  for (const item of root.querySelectorAll<HTMLElement>('[data-card]')) {
    const card = item.dataset.card as Card;
    const rows = forCard(events, card);
    const e = rows[0];
    const active = e && running(e);
    const [value, details] = summary(card, rows, now, phone);
    const expanded = phone.expanded === card;
    const summaryButton = find(item, '.summary');
    if (card === 'formula') {
      find(summaryButton, '.card-label').textContent = e ? 'Formula · ' + time.format(e.at) : 'Formula feed';
    }
    summaryButton.setAttribute('aria-expanded', String(expanded));
    find(summaryButton, 'b').textContent = value;
    find(summaryButton, 'small').textContent = details;
    for (const button of item.querySelectorAll<HTMLButtonElement>('[data-action]')) {
      const action = button.dataset.action as Action;
      const on = active && e.action === action;
      button.classList.toggle('running', !!on);
      const label = card === 'formula' ? 'Log ' + amount(phone.step, phone) + ' formula'
        : card === 'sleep' ? (on ? 'Stop sleep' : 'Start sleep')
        : card === 'nursing' ? (on ? 'Stop' : active ? 'Switch' : 'Start') + ' nursing ' + action
        : 'Log ' + action;
      button.setAttribute('aria-label', label);
      button.title = label;
      if (card === 'nursing') find(button, 'span:last-child').textContent = on ? 'Stop' : names[action];
    }
    const panel = find(item, '.history');
    panel.hidden = !expanded;
    if (expanded) {
      if (card === 'sleep') find(item, '[data-cmd="earlier"]').hidden = !!active;
      const recent = rows.filter(row => running(row) || (row.end ?? row.at) > now - 24 * hour);
      const groups = card === 'nursing' && e ? sessions(recent).flatMap(group =>
        group[0].person === phone.name ? group.map(row => [row]) : [group]) : recent.map(row => [row]);
      records(find(panel, '.entries'), groups, now, phone);
    }
  }
}

function renderJournal(root: HTMLElement, phone: Phone, events: Entry[], now: number) {
  const journal = find(root, '.journal');
  const chart = phone.chart;
  const sleep = chart === 'Sleep';
  const bottles = chart === 'Bottles';
  const days = week(events, chart, now);
  const selected = days.find(d => d.day === phone.date) ?? days[6];
  const peak = Math.max(...days.map(d => d.value), 1);
  const title = sleep ? 'Hours asleep' : bottles ? 'Volume (' + phone.unit + ')' : 'Diaper changes';
  const value = (d: typeof selected) => !d.rows.length ? 'No logs' : sleep ? duration(d.value)
    : bottles ? count(d.rows.length, 'bottle') + ' · ' + amount(d.value, phone) : count(d.value, 'change');
  journal.dataset.view = chart;
  find(journal, '.chart-title strong').textContent = title;
  for (const b of journal.querySelectorAll<HTMLElement>('[data-chart]')) b.setAttribute('aria-pressed', String(b.dataset.chart === chart));
  for (const b of journal.querySelectorAll<HTMLElement>('[data-day]')) {
    const d = days[Number(b.dataset.day)];
    const day = d === days[6] ? 'Today' : weekday.format(d.day);
    b.setAttribute('aria-label', day + ' ' + date.format(d.day) + ', ' + value(d));
    b.setAttribute('aria-pressed', String(d === selected));
    find(b, '.column').style.height = (d.value ? Math.max(4, 100 * d.value / peak) : 0) + '%';
    find(b, 'b').textContent = !d.rows.length ? '' : sleep ? (d.value / hour).toFixed(1) : String(bottles ? volume(d.value, phone) : d.value);
    find(b, '.weekday').textContent = day;
  }
  find(journal, '.totals span').textContent = selected === days[6] ? 'Today so far' : date.format(selected.day);
  find(journal, '.totals strong').textContent = value(selected);
  journal.classList.toggle('all-entries', phone.journalPage != null);
  find(journal, '.list-title strong').textContent = chart + ' · ' + (selected === days[6] ? 'Today' : date.format(selected.day));
  find(journal, '[data-cmd="all"]').textContent = 'All ' + selected.rows.length + ' entries ›';
  records(find(journal, '.entries'), selected.rows, now, phone, selected.day);
}

function renderLock(root: HTMLElement, phone: Phone, events: Entry[], now: number) {
  find(root, '.clock span').textContent = lockDate.format(now);
  find(root, '.clock time').textContent = time.format(now).split(' ')[0].replace(/\s*[AP]M$/, '');
  function tile(kind: string, name: string, value: string, info: string) {
    const el = find(root, '[data-live="' + kind + '"]');
    find(el, 'span').textContent = 'Ella' + name;
    find(el, 'strong').textContent = value;
    find(el, 'small').textContent = info;
  }
  const sleeps = forCard(events, 'sleep');
  const sleep = sleeps[0];
  const diaper = forCard(events, 'diaper')[0];
  const feedHistory = feeds(events);
  const own = feedHistory.find(e => running(e) && e.person === phone.name);
  const finished = sessions(feedHistory).find(group => !running(group[0]))?.[0];
  find(root, '[data-live="feed"]').dataset.feed = own || (finished && finished.action !== 'formula') ? 'nursing' : 'formula';
  if (own) {
    const group = sessions(forCard(feedHistory, 'nursing'))[0];
    tile('feed', ' is nursing', duration(elapsed(group, now)), names[own.action] + ' since ' + time.format(own.at));
  } else if (finished) {
    const at = finished.end ?? finished.at;
    tile('feed', '’s last feed', ago(at, now), (finished.action === 'formula' ? 'Formula' : 'Nursing') + ' at ' + time.format(at));
  } else tile('feed', '’s last feed', 'No logs yet', '');
  if (diaper) tile('diaper', '’s last diaper', ago(diaper.at, now), names[diaper.action] + ' at ' + time.format(diaper.at));
  else tile('diaper', '’s last diaper', 'No logs yet', '');
  if (sleep) {
    const at = sleep.end ?? sleep.at;
    tile('sleep', running(sleep) ? ' is sleeping' : ' is awake', duration(now - at), 'Since ' + time.format(at));
  } else tile('sleep', '’s last sleep', 'No logs yet', '');
}

export function renderPhone(root: HTMLElement, phone: Phone, events: Entry[], now: number) {
  const lock = find(root, '[data-cmd="lock"]');
  const label = phone.locked ? 'Unlock' : 'Lock';
  lock.setAttribute('aria-label', label + ' ' + phone.name + '’s phone');
  find(lock, 'span').textContent = label;
  root.classList.toggle('is-locked', phone.locked);
  find(root, '.app').hidden = phone.locked;
  find(root, '.locked').hidden = !phone.locked;
  if (phone.locked) return renderLock(root, phone, events, now);
  const quick = phone.tab === 'quick';
  find(root, '.quick').hidden = !quick;
  find(root, '.journal').hidden = quick;
  find(root, '[data-cmd="units"]').hidden = !quick;
  for (const b of root.querySelectorAll<HTMLElement>('[data-tab]')) b.setAttribute('aria-pressed', String(b.dataset.tab === phone.tab));
  if (quick) renderActions(root, phone, events, now);
  else renderJournal(root, phone, events, now);
}
