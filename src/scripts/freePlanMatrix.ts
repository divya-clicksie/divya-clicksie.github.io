// Keep every app in the static HTML and in print, even when a pair is selected.
export function showPlanComparison(tables: HTMLElement, selected: string) {
  tables.classList.toggle('pair', Boolean(selected));
  tables.querySelectorAll<HTMLElement>('[data-app]').forEach(cell => {
    const app = cell.dataset.app;
    cell.classList.toggle('omitted', Boolean(selected) && app !== 'Nubo' && app !== selected);
  });
}
