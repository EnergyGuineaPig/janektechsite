(() => {
    'use strict';
    const buttons = [...document.querySelectorAll('.jm-mode-switch [role="tab"]')];
    const preview = document.getElementById('browser-preview');
    const panels = { normal: document.getElementById('normal-desktop'), private: document.getElementById('private-desktop'), tor: document.getElementById('tor-desktop') };
    const labels = { normal: ['Jome 3.2', 'System DNS'], private: ['Private session', 'Optional Jome DNS'], tor: ['Connected through Tor', 'DNS through Tor'] };

    function selectMode(button, focus = false) {
        const mode = button.dataset.mode;
        if (!panels[mode]) return;
        buttons.forEach(item => { const selected = item === button; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; });
        Object.entries(panels).forEach(([name, panel]) => { panel.hidden = name !== mode; });
        preview.dataset.mode = mode;
        const badge = document.getElementById('preview-mode');
        badge.hidden = mode === 'normal';
        badge.textContent = mode === 'tor' ? 'Tor' : 'Private';
        document.getElementById('preview-status').textContent = labels[mode][0];
        document.getElementById('preview-dns').textContent = labels[mode][1];
        document.getElementById('mode-panel').setAttribute('aria-labelledby', button.id);
        if (focus) button.focus();
    }
    buttons.forEach((button, index) => {
        button.addEventListener('click', () => selectMode(button));
        button.addEventListener('keydown', event => {
            let next;
            if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
            if (event.key === 'ArrowLeft') next = (index + buttons.length - 1) % buttons.length;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = buttons.length - 1;
            if (next !== undefined) { event.preventDefault(); selectMode(buttons[next], true); }
        });
    });

    const menu = document.getElementById('mobile-menu');
    const navigation = document.getElementById('nav-links');
    function closeMenu() { navigation.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation'); }
    menu.addEventListener('click', () => {
        const expanded = menu.getAttribute('aria-expanded') !== 'true';
        menu.setAttribute('aria-expanded', String(expanded));
        menu.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
        navigation.classList.toggle('is-open', expanded);
    });
    navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
    window.matchMedia('(min-width: 621px)').addEventListener('change', closeMenu);
})();
