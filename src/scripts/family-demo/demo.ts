import {
  cards, category, chartForCard, elapsed, expireTimers, forCard, hour, log, midnight, minute, newest, people, running, sampleHistory,
  sessions, validateEdit, type Action, type Card, type Chart, type Entry, type Person,
} from './history';
import { amount, count, duration, find, initialPhones, names, renderPhone, switchLabel, tallScreen, time, type Phone } from './screens';

const cardOrder: Record<Person, Card[]> = {
  Mom: ['formula', 'sleep', 'nursing', 'diaper', 'bath'],
  Dad: ['sleep', 'diaper', 'bath', 'formula', 'nursing'],
  Grandma: ['formula', 'diaper', 'sleep', 'bath', 'nursing'],
};

const tips = [
  ['Try logging a bottle.', 'Tap the bottle icon in Quick Actions. Check the update on another phone.'],
  ['Choose another caregiver’s phone.', 'Each phone remembers its own screen.'],
  ['How long was Ella’s last nap?', 'Tap the Sleep card in Quick Actions to see the last 24 hours.'],
  ['How much formula did Ella drink?', 'Open Journal and choose Bottles to see the amount logged each day.'],
  ['Check the last feed without unlocking.', 'Lock a phone to preview Live Activities.'],
  ['Try nursing on Mom’s phone.', 'Mom can switch sides. Dad and Grandma see the total time.'],
];

function localInput(timestamp: number) {
  return new Date(timestamp - new Date(timestamp).getTimezoneOffset() * minute).toISOString().slice(0, 19);
}

// Demo only. No storage, accounts, network or analytics for simulated records.
function mount(root: HTMLElement) {
  const form = find<HTMLFormElement>(root, 'form');
  const dialog = find<HTMLDialogElement>(root, 'dialog');
  const undo = find<HTMLButtonElement>(root, '[data-cmd="undo"]');
  const pause = find(root, '[data-cmd="pause"]');
  const template = find<HTMLTemplateElement>(root, '[data-app]');
  const pager = find<HTMLTemplateElement>(root, '[data-pager]');
  const devices = people.map(name => find(root, '[data-owner="'+name+'"]'));
  const selectors = Array.from(root.querySelectorAll<HTMLElement>('[data-person]'));
  const live = find(root, '[data-status]');
  const title = find(root, '[data-hint]');
  const followUp = find(root, '[data-next]');
  const mobileHint = find(root, '[data-mobile-hint]');
  const firstHint = [title.textContent!, followUp.textContent!, mobileHint.textContent!];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const signal = new AbortController();
  const options = { signal: signal.signal };
  for (const [i, el] of devices.entries()) {
    const app = find(el, '.app');
    app.replaceChildren(find(app, '.top'), template.content.cloneNode(true));
    for (const list of app.querySelectorAll('.entries')) list.after(pager.content.cloneNode(true));
    if (people[i] === 'Mom') find(app, '.privacy').remove();
    else app.querySelectorAll('[data-card="nursing"] [data-action]').forEach(button => button.remove());
    // Reorder the actual controls so keyboard focus follows the cards.
    const quick = find(app, '.quick');
    for (const key of cardOrder[people[i]]) quick.append(find(quick, '[data-card="' + key + '"]'));
  }

  let phones = initialPhones();
  let positions: Person[] = ['Dad', 'Mom', 'Grandma'];
  let events = sampleHistory(Date.now());
  const snapshots: Entry[][] = [];
  let recentId: number | undefined;
  let receiptTimer: number;
  let hintIndex = 0;
  let paused = reduced.matches;
  let nextHint = 0;
  let timer: number;
  let visible = false;
  let lastDraw = 0;
  const current = () => phones[people.indexOf(positions[1])];
  const front = () => devices[people.indexOf(positions[1])];

  function hint(line: string, follow: string, compact: string | null = line) {
    title.textContent = line;
    followUp.textContent = follow;
    if (compact != null) {
      live.textContent = line + ' ' + follow;
      mobileHint.textContent = compact;
    }
    nextHint = Date.now() + (compact != null ? 18_000 : 10_000);
  }

  function updatePause() {
    pause.classList.toggle('paused', paused);
    pause.title = paused ? 'Resume tips' : 'Pause tips';
    pause.setAttribute('aria-label', pause.title);
    nextHint = Date.now() + 10_000;
  }

  function refreshNames(now: number) {
    const recent = events.find(e => e.id === recentId);
    for (const button of selectors) {
      const phone = phones[people.indexOf(button.dataset.person as Person)];
      button.setAttribute('aria-pressed', String(phone === current()));
      const subtitle = button.querySelector('small');
      if (subtitle) {
        button.dataset.screen = phone.locked ? 'locked' : phone.tab;
        subtitle.textContent = switchLabel(phone, events, now, recent);
      }
    }
  }

  function render(now = Date.now()) {
    lastDraw = now;
    events = expireTimers(events, now);
    for (const [i, el] of devices.entries()) {
      const phone = phones[i];
      const slot = positions.indexOf(phone.name);
      el.dataset.slot = ['left','center','right'][slot];
      find(el, '.device').inert = slot !== 1;
      renderPhone(el, phone, events, now);
    }
    refreshNames(now);
    undo.disabled = snapshots.length === 0;
  }

  function hideReceipts() {
    root.querySelectorAll<HTMLElement>('.receipt').forEach(el => el.hidden = true);
  }

  function clearFeedback() {
    clearTimeout(receiptTimer);
    hideReceipts();
    root.querySelectorAll('.changed').forEach(el => el.classList.remove('changed'));
  }

  function feedback(message: string, card?: Card) {
    clearFeedback();
    const privateTimer = card === 'nursing' && events.some(e => category(e.action) === 'nursing' && running(e));
    for (const [i, el] of devices.entries()) {
      const phone = phones[i];
      if (phone !== current()) {
        const badge = find(el, '.receipt');
        badge.textContent = message;
        badge.hidden = false;
      }
      if (!card || (privateTimer && phone.locked && phone.name !== 'Mom')) continue;
      const tile = card === 'nursing' || card === 'formula' ? 'feed' : card;
      const target = phone.locked ? el.querySelector('[data-live="' + tile + '"]')
        : phone.tab === 'quick' ? el.querySelector('[data-card="' + card + '"] .row')
        : phone.chart === chartForCard[card] ? el.querySelector('.plot') : null;
      if (target) {
        target.classList.add('changed');
        if (!reduced.matches) target.getAnimations().forEach(animation => {
          if (animation instanceof CSSAnimation) animation.currentTime = 0;
        });
      }
    }
    receiptTimer = window.setTimeout(clearFeedback, 3500);
  }

  function commit(next: Entry[], id?: number) {
    snapshots.push(events);
    if (snapshots.length > 40) snapshots.shift();
    events = next;
    recentId = id;
    render();
  }

  function record(action: Action, earlier = 0) {
    const phone = current();
    const result = log(events, phone.name, action, Date.now(), phone.step, earlier);
    if (!result.entry) return hint(result.error, 'Tap the card to see recent entries.');
    const e = result.entry;
    phone.historyPage = 0;
    commit(result.events, e.id);
    let message = names[action];
    const card = category(action);
    switch (card) {
      case 'diaper':
        hint(phone.name + ' logged a diaper change.', 'Check the time on a locked phone or see today’s Diapers chart.',
          phone.name + ' logged ' + message + '. All phones updated.');
        break;
      case 'sleep':
        message = running(e) ? 'Sleep started' : 'Awake';
        hint(running(e) ? 'Ella’s sleep timer is running.' : 'The nap is in the Journal.',
          running(e) ? 'Lock a phone to watch the timer, or tap the face to stop.' : 'Open Sleep to see how the day adds up.',
          running(e) ? 'Nap started. Stop it on another phone.' : 'Nap saved on all three phones.');
        break;
      case 'nursing':
        message = running(e) ? 'Nursing' : 'Feed ended';
        hint(running(e) ? phone.name + ' started on the ' + action + '.' : 'Nursing finished.',
          running(e) ? 'Tap the other side to switch, or the same side to stop.' : 'Tap the Nursing card to review the feed.',
          running(e) ? 'Switch sides or tap Stop to finish.' : 'Feed saved. Only Mom sees each side.');
        break;
      case 'formula': {
        message = amount(e.ml!, phone);
        const dadLocked = phones.some(p => p.name === 'Dad' && p.locked);
        hint(phone.name + ' logged ' + message + ' of formula.',
          (dadLocked ? 'Check Dad’s Lock Screen.' : 'Check another phone.') + ' Tap the bottle icon again within two minutes to add more.',
          message + ' logged. ' + (dadLocked ? 'Choose Dad below to see the feed time.' : 'Choose another phone below to see the update.'));
        break;
      }
      case 'bath':
        hint('Bath logged for Ella.', 'Look at the Bath card on another phone. Baths stay off the Lock Screen.');
    }
    feedback(message + ' · ' + time.format(e.end ?? e.at), card);
  }

  function reset() {
    phones = initialPhones();
    positions = ['Dad', 'Mom', 'Grandma'];
    events = sampleHistory(Date.now());
    recentId = undefined;
    snapshots.length = 0;
    clearFeedback();
    render();
    root.querySelectorAll('.quick, .journal, .entries').forEach(el => el.scrollTop = 0);
    hintIndex = 0;
    hint(firstHint[0], firstHint[1], firstHint[2]);
  }

  function screenTip(phone: Phone) {
    if (phone.locked) return 'Tap an update to open it.';
    if (phone.tab === 'journal') return phone.journalPage == null ? 'Pick a day, or tap Quick Actions to log.' : 'Tap an entry for details.';
    if (phone.expanded === 'nursing' && phone.name !== 'Mom') return 'Mom chose to share nursing totals only.';
    return phone.expanded ? 'Tap the card again to close.' : 'Tap a circle to log. Tap a card for history.';
  }

  function selectPhone(name: Person, button: HTMLElement) {
    if (name === positions[1]) return;
    const pos = positions.indexOf(name);
    positions[pos] = positions[1];
    positions[1] = name;
    hideReceipts();
    render();
    const phone = current();
    if (button.classList.contains('bring')) find(front(), '.owner').focus({ preventScroll: true });
    hint(name + '’s phone' + (phone.locked ? ' is locked.' : ' is in front.'),
      phone.locked ? 'Unlock to pick up where ' + name + ' left off.'
      : phone.tab === 'journal' ? 'Choose a day or tap Quick Actions to log something.' : 'Tap a circle to log. Tap a card for recent entries.',
      screenTip(phone));
  }

  function changeTab(tab: Phone['tab'], chart?: Chart) {
    const phone = current();
    if (tab === 'quick' && phone.tab === 'quick') phone.expanded = undefined;
    phone.tab = tab;
    phone.journalPage = undefined;
    if (chart) {
      phone.chart = chart;
      phone.date = undefined;
    }
    render();
    if (chart) find(front(), '.journal .entries').scrollTop = 0;
    if (tab === 'quick') hint('Try a quick log.', 'Tap a circle to log. Tap a card to review or edit.', screenTip(phone));
    else hint('A week with Ella.', 'Choose a day to see its entries. Your logs update the charts.', screenTip(phone));
  }

  function showHistory(card: Card) {
    const phone = current();
    phone.expanded = phone.expanded === card ? undefined : card;
    phone.historyPage = 0;
    render();
    const area = find(front(), '.quick');
    if (phone.expanded) {
      const el = find(area, '[data-card="' + card + '"]');
      // Reveal the first entry while keeping the card and its action buttons
      // visible, even when the list is taller than the phone.
      const rect = el.getBoundingClientRect();
      const viewport = area.getBoundingClientRect();
      area.scrollTop += Math.min(rect.top - viewport.top - 4, Math.max(0, rect.bottom - viewport.bottom + 5));
      if (card === 'formula') {
        return hint('Bottle history covers the last 24 hours, even across midnight.',
          'Tap the bottle icon to log ' + amount(phone.step, phone) + ' of formula.',
          'Bottles stay visible past midnight. Tap the bottle icon to log ' + amount(phone.step, phone) + '.');
      }
      const readOnly = card === 'nursing' && phone.name !== 'Mom';
      hint(cards[card].name + ' · last 24 hours',
        readOnly ? 'Mom chose to share total nursing time. Only she sees the time on each side.' : 'Tap Edit to make a correction. Tap the card again to close.',
        screenTip(phone));
    } else hint('Try a quick log.', 'Tap a circle to log. Tap a card to review or edit.', screenTip(phone));
  }

  // The editor opens from a recent row or a day in the Journal. Only fixed
  // demo values and dates are editable. Closing it never commits a draft.
  const input = (key: string) => form.elements.namedItem(key) as HTMLInputElement;
  let edit: Entry | undefined;
  let mode: 'reset' | 'entry' | 'units' | 'earlier' | 'details';
  const error = find(form, '.error');
  function openSheet(type: typeof mode, e?: Entry, description = '') {
    mode = type;
    edit = e;
    const phone = current();
    dialog.dataset.theme = phone.name;
    const fields: string[] = [];
    const title = { reset: 'Reset the demo?', entry: 'Edit entry', units: 'Bottle preferences', earlier: 'When did sleep start?', details: 'Entry details' };
    const submit = { reset: 'Reset', entry: 'Save', units: 'Save', earlier: 'Start sleep', details: 'Done' };
    const fieldset = (key: string, value: string) => { fields.push(key); input(key).value = value; };
    error.textContent = '';
    if (type === 'entry' && e) {
      title.entry = 'Edit ' + names[e.action].toLowerCase() + (category(e.action) === 'nursing' ? ' nursing' : '');
      fieldset('start', localInput(e.at));
      if (e.end != null) fieldset('end', localInput(e.end));
      if (e.ml != null) {
        const number = input('amount');
        number.step = number.min = phone.unit === 'oz' ? '0.1' : '1';
        find(number.parentElement!, 'span').textContent = 'Amount (' + phone.unit + ')';
        fieldset('amount', String(phone.unit === 'oz' ? Number((e.ml / 30).toFixed(1)) : e.ml));
      }
    } else if (type === 'reset') description = 'Restore Ella’s sample week and discard your changes on all three phones?';
    else if (type === 'units') {
      description = 'Choose how much each tap adds on ' + phone.name + '’s phone.';
      fieldset('increment', phone.step + ':' + phone.unit);
    } else if (type === 'earlier') {
      description = 'Start up to 15 minutes earlier, after Ella’s last sleep ended.';
      fieldset('earlier', '1');
    }
    for (const field of form.querySelectorAll<HTMLInputElement>('input, select')) {
      field.disabled = !fields.includes(field.name);
      field.parentElement!.hidden = field.disabled;
    }
    find(form, 'h3').textContent = title[type];
    find(form, '.message').textContent = description;
    find(form, '[data-cmd="delete"]').hidden = type !== 'entry';
    find(form, '[data-cmd="cancel"]').hidden = type === 'details';
    find(form, '[type="submit"]').textContent = submit[type];
    dialog.showModal();
  }

  function viewRow(id: number, journal: boolean) {
    const e = events.find(item => item.id === id);
    if (!e) return;
    const group = journal ? sessions(forCard(events, category(e.action))).find(g => g[0] === e)! : [e];
    const sharedNursing = category(e.action) === 'nursing' && e.person !== current().name;
    if (group.length === 1 && !running(e) && !sharedNursing) return openSheet('entry', e);
    const details = sharedNursing ? 'Nursing · ' + duration(elapsed(group, Date.now()))
      : group.map(item => names[item.action] + ' · ' + time.format(item.at) +
        (item.end ? ' to ' + time.format(item.end) : running(item) ? ' · ongoing' : '')).join('\n');
    const more = running(e) ? 'Use ' + e.person + '’s Quick Actions to stop the timer.' :
      sharedNursing ? 'Individual sides are shown on ' + e.person + '’s phone.' :
      e.at > Date.now() - 24 * hour ? 'Open the ' + cards[category(e.action)].name + ' card to edit recent entries.' : '';
    openSheet('details', e, details + '\n' + more);
  }

  function saveEntry(remove = false) {
    if (!edit) return;
    const next = events.filter(e => e !== edit);
    if (!remove) {
      const changed = { ...edit, at: new Date(input('start').value).getTime() };
      if (edit.end != null) changed.end = new Date(input('end').value).getTime();
      if (edit.ml != null) changed.ml = Math.round(input('amount').valueAsNumber * (current().unit === 'oz' ? 30 : 1));
      const message = validateEdit(events, changed, Date.now());
      if (message) { error.textContent = message; return; }
      next.push(changed);
    }
    dialog.close();
    commit(next.sort(newest), remove ? undefined : edit.id);
    const note = remove ? 'Entry deleted' : 'Entry updated';
    hint(note + ' on all three phones.', 'Use Undo to restore the last change.');
    feedback(note, category(edit.action));
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (mode === 'entry') return saveEntry();
    dialog.close();
    if (mode === 'reset') reset();
    if (mode === 'earlier') record('sleep', input('earlier').valueAsNumber);
    if (mode === 'units') {
      const [step, unit] = input('increment').value.split(':');
      current().unit = unit as Phone['unit'];
      current().step = Number(step);
      render();
      hint('Bottle amount set for ' + current().name + '.', 'Tap the bottle once per ' + amount(Number(step), current()) + '.');
    }
  }, options);

  // A hold previews the offset without starting anything until release.
  // Native click handles keyboard activation and taps shorter than 1.5 s.
  let hold: number | undefined;
  let heldButton: HTMLElement | undefined;
  let offset = 0;
  let cancelledTap = false;
  function clearHold() {
    clearInterval(hold);
    hold = undefined;
    heldButton = undefined;
    offset = 0;
  }
  function cancelHold() {
    if (!heldButton) return;
    // Touchscreens can deliver a click to the original button after a slide.
    cancelledTap = true;
    if (offset) hint('Sleep timer cancelled.', 'Tap the sleep face to start now, or hold to start earlier.');
    clearHold();
  }
  root.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelledTap = false;
    const button = (event.target as Element).closest<HTMLElement>('[data-action="sleep"]');
    if (!button || button.classList.contains('running')) return;
    clearHold();
    heldButton = button;
    const start = performance.now();
    hold = window.setInterval(() => {
      offset = Math.min(15, Math.floor((performance.now() - start) / 1500));
      hint('Start ' + count(offset, 'minute') + ' ago?', 'Release to start sleep. Slide away to cancel.');
    }, 1500);
  }, options);
  root.addEventListener('pointermove', event => {
    if (!heldButton) return;
    const r = heldButton.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) cancelHold();
  }, options);
  root.addEventListener('pointercancel', cancelHold, options);
  window.addEventListener('pointerup', () => {
    if (!heldButton) return;
    const finished = hold;
    clearInterval(hold);
    window.setTimeout(() => { if (hold === finished) cancelHold(); }, 400);
  }, options);
  window.addEventListener('blur', cancelHold, options);

  root.addEventListener('click', event => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button');
    if (!button || button.disabled) return;
    root.classList.remove('inviting');
    nextHint = Date.now() + 18_000;
    const { person, cmd, action, tab, day, chart, id } = button.dataset;
    if (person) return selectPhone(person as Person, button);
    const phone = current();
    const tile = button.dataset.live;
    if (tile) {
      phone.locked = false;
      if (tile === 'sleep') {
        phone.expanded = undefined;
        changeTab('quick');
      } else if (button.dataset.feed === 'nursing') {
        phone.tab = 'quick';
        phone.expanded = undefined;
        showHistory('nursing');
      } else changeTab('journal', tile === 'diaper' ? 'Diapers' : 'Bottles');
      const target = phone.tab === 'journal' ? '[data-chart][aria-pressed="true"]'
        : phone.expanded ? '[data-card="nursing"] .summary' : '[data-action="sleep"]';
      find(front(), target).focus({ preventScroll: true });
      return;
    }
    if (cmd === 'all' || cmd === 'back' || cmd === 'prev' || cmd === 'next') {
      if (cmd === 'all') phone.journalPage = 0;
      else if (cmd === 'back') phone.journalPage = undefined;
      else {
        const step = cmd === 'prev' ? -1 : 1;
        if (phone.tab === 'journal') phone.journalPage = (phone.journalPage ?? 0) + step;
        else phone.historyPage += step;
      }
      render();
      mobileHint.textContent = screenTip(phone);
      if (cmd === 'all' || cmd === 'back') {
        find(front(), cmd === 'all' ? '[data-cmd="back"]' : '[data-cmd="all"]').focus({ preventScroll: true });
      } else if (button.disabled) {
        find(button.parentElement!, 'button:enabled').focus({ preventScroll: true });
      }
      return;
    }
    if (cmd === 'lock') {
      const name = button.closest('article')!.dataset.owner as Person;
      const phone = phones[people.indexOf(name)];
      phone.locked = !phone.locked;
      render();
      if (phone === current() && !phone.locked && event.detail === 0) {
        find(front(), phone.tab === 'quick' ? '[data-cmd="units"]' : '[data-chart][aria-pressed="true"]').focus();
      }
      hint(name + '’s phone is ' + (phone.locked ? 'locked.' : 'unlocked.'),
        phone.locked ? 'Live Activities show recent care at a glance with Plus.' : 'Everything is right where ' + name + ' left it.',
        screenTip(current()));
      return;
    }
    if (action) {
      if (action === 'sleep' && cancelledTap && event.detail > 0) return;
      record(action as Action, heldButton === button ? offset : 0);
      clearHold();
    } else if (tab) changeTab(tab as Phone['tab']);
    else if (chart) changeTab('journal', chart as Chart);
    else if (day != null) {
      current().date = day === '6' ? undefined : midnight(Date.now(), Number(day) - 6);
      render();
      find(front(), '.journal .entries').scrollTop = 0;
    } else if (id) viewRow(Number(id), cmd === 'related-history');
    else if (cmd === 'history' || cmd === 'collapse' || cmd === 'related') {
      const card = button.closest<HTMLElement>('[data-card]')!.dataset.card as Card;
      if (cmd !== 'related') {
        showHistory(card);
        if (cmd === 'collapse') find(front(), '[data-card="' + card + '"] .summary').focus({ preventScroll: true });
      } else {
        changeTab('journal', chartForCard[card]);
        find(front(), '[data-chart][aria-pressed="true"]').focus({ preventScroll: true });
      }
    } else if (cmd === 'pause') { paused = !paused; updatePause(); }
    else if (cmd === 'undo' && snapshots.length) {
      events = snapshots.pop()!;
      recentId = undefined;
      render();
      feedback('Undone');
      hint('Last change undone.', 'All three phones share the updated history.');
    } else if (cmd === 'cancel') dialog.close();
    else if (cmd === 'delete') saveEntry(true);
    else if (cmd === 'reset' && !snapshots.length) reset();
    else if (cmd === 'reset' || cmd === 'units' || cmd === 'earlier') openSheet(cmd);
  }, options);

  function tick() {
    const now = Date.now();
    if (Math.floor(now / minute) !== Math.floor(lastDraw / minute) || events.some(running)) render(now);
    if (!paused && !dialog.open && !awaitingInvitation && now >= nextHint) {
      const [line, follow] = tips[hintIndex];
      hintIndex = (hintIndex + 1) % tips.length;
      hint(line, follow, null);
    }
  }
  function watch() {
    clearInterval(timer);
    if (!visible || document.hidden) return;
    nextHint = Date.now() + 10_000;
    tick();
    timer = window.setInterval(tick, 1000);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    watch();
  });
  // Keep the opening invitation for when the first action is actually in view.
  let awaitingInvitation = true;
  const invitation = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    awaitingInvitation = false;
    invitation.disconnect();
    if (title.textContent === firstHint[0]) {
      root.classList.add('inviting');
      nextHint = Date.now() + 18_000;
    }
  });
  document.addEventListener('visibilitychange', watch, options);
  tallScreen.addEventListener('change', () => render(), options);
  updatePause();
  render();
  root.classList.add('ready');
  observer.observe(root);
  invitation.observe(find(front(), '[data-card="formula"] .summary'));
  return () => {
    signal.abort();
    observer.disconnect();
    invitation.disconnect();
    clearInterval(timer);
    clearTimeout(receiptTimer);
    clearHold();
  };
}

customElements.define('family-demo', class extends HTMLElement {
  private cleanup?: () => void;
  connectedCallback() { this.cleanup = mount(this); }
  disconnectedCallback() { this.cleanup?.(); }
});
