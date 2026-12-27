(() => {
  const root = document.documentElement;
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const theme = document.querySelector('.switch');
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  const masthead = document.querySelector('.masthead');
  const icon = (button, name) => button.querySelector('use').setAttribute('href', '#' + name);

  function syncTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
    theme.setAttribute('aria-pressed', String(dark));
    icon(theme, dark ? 'sun' : 'moon');
  }
  syncTheme();
  systemTheme.addEventListener('change', syncTheme);
  theme.addEventListener('click', () => {
    root.dataset.theme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    syncTheme();
  });

  function showMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    icon(menu, open ? 'cross' : 'bars');
    if (open) nav.querySelector('a').focus();
  }
  menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !menu.contains(event.target)) showMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!masthead.contains(event.target) && nav.classList.contains('open')) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 50rem)').addEventListener('change', () => showMenu(false));

  const links = Array.from(nav.querySelectorAll('[data-section]'));
  const sections = links.map(link => document.getElementById(link.dataset.section));
  const isHome = sections.every(Boolean);

  for (const group of document.querySelectorAll('.filters')) {
    const buttons = group.querySelectorAll('[data-filter]');
    const papers = group.closest('section').querySelectorAll('.paper');
    for (const filter of buttons) {
      filter.addEventListener('click', () => {
        buttons.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
        papers.forEach(paper => {
          paper.hidden = filter.dataset.filter === 'first' && paper.dataset.first !== 'true';
        });
        if (isHome) updateNav();
      });
    }
  }

  if (!isHome) return;

  function updateNav() {
    const top = masthead.offsetHeight + 36;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= top) active = index;
    });
    // Several short sections may share the last screen.
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
      const target = sections.findIndex(section => '#' + section.id === location.hash);
      active = target >= active ? target : sections.length - 1;
    }
    if (!links[active].hasAttribute('aria-current')) {
      links.forEach(link => link.removeAttribute('aria-current'));
      links[active].setAttribute('aria-current', 'location');
    }
  }
  ['load', 'scroll', 'resize', 'hashchange'].forEach(event => {
    window.addEventListener(event, updateNav, { passive: true });
  });
  updateNav();

  const copy = document.querySelector('.copy');
  const email = document.querySelector('.email a');
  const feedback = document.querySelector('.feedback');
  let reset;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(email.textContent);
      feedback.textContent = 'Copied';
      icon(copy, 'check');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = 'Email selected. Copy with ⌘C or Ctrl+C.';
    }
    reset = setTimeout(() => {
      feedback.textContent = '';
      icon(copy, 'copy');
    }, 2300);
  });
})();
