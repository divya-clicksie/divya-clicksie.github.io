// Only the action and this fixed placement reach analytics. Never attach form data.
export function track(action: 'tool-start' | 'tool-complete' | 'tool-copy' | 'tool-print') {
  document.dispatchEvent(new CustomEvent('nubo:interaction', { detail: { action, placement: 'tool' } }));
}
