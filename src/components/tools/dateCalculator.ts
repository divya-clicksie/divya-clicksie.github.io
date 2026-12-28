import { track } from './events';

interface DateCalculator {
  slug: string;
  // Render the result and return only validated inputs for local storage.
  calculate: () => Record<string, string> | undefined;
  restore: (saved: Record<string, unknown>) => boolean;
  reset?: () => void;
  focus: () => void;
  copied: string;
}

export function setupDateCalculator(config: DateCalculator) {
  const form = document.querySelector<HTMLFormElement>('.date-calculator form')!;
  const answer = document.getElementById('answer')!;
  const examples = Array.from(answer.children, node => ({ node, text: node.textContent }));
  const storage = document.getElementById('storage')!;
  const storageNote = storage.textContent;
  const feedback = document.getElementById('feedback')!;
  const error = document.getElementById('error')!;
  const output = document.getElementById('output')!;
  const key = 'nubo:tools:v1:' + config.slug;
  let started = false;
  let complete = false;

  form.hidden = false;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && typeof saved === 'object' && !Array.isArray(saved) && config.restore(saved)) {
      output.hidden = !config.calculate();
    }
  } catch {
    storage.textContent = 'Saved dates could not be read. You can still calculate here.';
  }

  function clearResult() {
    error.textContent = feedback.textContent = '';
    if (!output.hidden) examples.forEach(({ node, text }) => node.textContent = text);
    output.hidden = true;
  }

  form.addEventListener('input', () => {
    if (!started) track('tool-start');
    started = true;
    clearResult();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearResult();
    const inputs = config.calculate();
    if (!inputs) return;
    output.hidden = false;
    if (!started) track('tool-start');
    if (!complete) track('tool-complete');
    started = complete = true;
    try {
      localStorage.setItem(key, JSON.stringify({ ...inputs, savedAt: Date.now() }));
      storage.textContent = storageNote;
    } catch {
      storage.textContent = 'Your result is ready. This browser couldn’t save the dates.';
    }
    if (matchMedia('(max-width: 47.99rem)').matches) answer.closest('.answer')!.scrollIntoView({ block: 'nearest' });
  });
  function clearSaved() {
    try {
      localStorage.removeItem(key);
      storage.textContent = 'Saved dates cleared. Calculate again to save new dates.';
    } catch {
      storage.textContent = 'Couldn’t access saved dates. Check your browser’s site data.';
    }
    feedback.textContent = '';
  }
  form.querySelector('#clear')!.addEventListener('click', clearSaved);
  form.addEventListener('reset', () => {
    clearSaved();
    clearResult();
    started = complete = false;
    // The browser restores each control's default after the reset event.
    setTimeout(() => {
      config.reset?.();
      config.focus();
    });
  });
  output.querySelector('#print')!.addEventListener('click', () => {
    track('tool-print');
    window.print();
  });
  output.querySelector('#copy')!.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(answer.innerText);
      feedback.textContent = config.copied;
      track('tool-copy');
    } catch {
      window.getSelection()?.selectAllChildren(answer);
      feedback.textContent = 'Select and copy the result above.';
    }
  });
}
