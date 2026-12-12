export function initNavigationCarousels() {
  for (const carousel of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
    const tablist = carousel.querySelector<HTMLElement>('[role="tablist"]');
    const stage = carousel.querySelector<HTMLElement>('.carousel-stage');
    const previous = carousel.querySelector<HTMLButtonElement>('.carousel-prev');
    const next = carousel.querySelector<HTMLButtonElement>('.carousel-next');
    if (!tablist || !stage || !previous || !next) continue;

    const tabs = [...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const panels = [...stage.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
    if (!tabs.length || tabs.length !== panels.length) continue;

    let selected = 0;
    let touchStart: { x: number; y: number } | undefined;

    const select = (index: number, focus = false) => {
      selected = (index + tabs.length) % tabs.length;
      for (const [position, tab] of tabs.entries()) {
        const active = position === selected;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[position].hidden = !active;
      }

      const activeTab = tabs[selected];
      const tabBounds = activeTab.getBoundingClientRect();
      const stripBounds = tablist.getBoundingClientRect();
      if (tabBounds.left < stripBounds.left) tablist.scrollLeft += tabBounds.left - stripBounds.left;
      if (tabBounds.right > stripBounds.right) tablist.scrollLeft += tabBounds.right - stripBounds.right;
      if (focus) activeTab.focus({ preventScroll: true });
    };

    const selectHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash === carousel.id) {
        select(0);
        return;
      }
      const index = panels.findIndex((panel) => panel.id === hash || panel.dataset.hashAliases?.split(' ').includes(hash));
      if (index >= 0) {
        select(index);
        carousel.scrollIntoView();
      }
    };

    tablist.hidden = false;
    previous.hidden = false;
    next.hidden = false;
    select(0);
    selectHash();
    window.addEventListener('hashchange', selectHash);

    tabs.forEach((tab, index) => tab.addEventListener('click', () => select(index)));
    previous.addEventListener('click', () => select(selected - 1));
    next.addEventListener('click', () => select(selected + 1));

    tablist.addEventListener('keydown', (event) => {
      const destinations: Record<string, number> = {
        ArrowLeft: selected - 1,
        ArrowRight: selected + 1,
        Home: 0,
        End: tabs.length - 1,
      };
      if (Object.hasOwn(destinations, event.key)) {
        event.preventDefault();
        select(destinations[event.key], true);
      }
    });

    stage.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'touch' && event.isPrimary) touchStart = { x: event.clientX, y: event.clientY };
    });
    stage.addEventListener('pointerup', (event) => {
      if (event.pointerType !== 'touch' || !event.isPrimary || !touchStart) return;
      const dx = event.clientX - touchStart.x;
      const dy = event.clientY - touchStart.y;
      touchStart = undefined;
      if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.25) select(selected + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener('pointercancel', () => { touchStart = undefined; });
  }
}
