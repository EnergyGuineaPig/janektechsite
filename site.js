(() => {
  document.body.classList.add('site-ready');
  const header = document.querySelector('.jt-header');
  const nav = header?.querySelector('.jt-nav');
  if (nav) {
    const menu = document.createElement('button');
    menu.type = 'button'; menu.className = 'site-menu'; menu.textContent = 'Menu';
    menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation');
    nav.id ||= 'site-navigation'; menu.setAttribute('aria-controls', nav.id);
    nav.before(menu);
    const setOpen = open => { header.dataset.navOpen = String(open); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); menu.textContent = open ? 'Close' : 'Menu'; };
    menu.addEventListener('click', () => setOpen(header.dataset.navOpen !== 'true'));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') setOpen(false); });
    nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  }
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const buttons = [...group.querySelectorAll('[role=tab]')];
    const activate = button => {
      buttons.forEach(tab => {
        const selected = tab === button;
        tab.setAttribute('aria-selected', String(selected)); tab.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute('aria-controls')); if (panel) panel.hidden = !selected;
      });
    };
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => activate(button));
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1) + buttons.length) % buttons.length;
        activate(buttons[next]); buttons[next].focus();
      });
    });
  });
  const search = document.getElementById('app-search');
  if (search) {
    const cards = [...document.querySelectorAll('.app-card')];
    const filters = [...document.querySelectorAll('[data-filter]')]; let active = 'all';
    const update = () => {
      const query = search.value.trim().toLowerCase(); let count = 0;
      cards.forEach(card => {
        const shown = (active === 'all' || card.dataset.category.split(' ').includes(active)) && (card.dataset.name + ' ' + card.textContent).toLowerCase().includes(query);
        card.hidden = !shown; if (shown) count++;
      });
      filters.forEach(button => { const selected = button.dataset.filter === active; button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected)); });
      document.getElementById('visible-count').textContent = count;
      document.getElementById('empty-state').hidden = count !== 0;
    };
    search.addEventListener('input', update);
    filters.forEach(button => button.addEventListener('click', () => { active = button.dataset.filter; update(); }));
    document.querySelector('[data-reset-search]')?.addEventListener('click', () => { search.value = ''; active = 'all'; update(); search.focus(); });
    update();
  }
})();
