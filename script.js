(() => {
  const tabButtons = [...document.querySelectorAll('[role="tab"][data-tab]')];
  const railButtons = [...document.querySelectorAll('.rail-button[data-tab]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const validTabs = new Set(tabButtons.map((button) => button.dataset.tab));

  function setActiveTab(tab, updateUrl = true, moveFocus = false) {
    const activeTab = validTabs.has(tab) ? tab : 'overview';

    tabButtons.forEach((button) => {
      const isActive = button.dataset.tab === activeTab;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-selected', String(isActive));
      button.tabIndex = isActive ? 0 : -1;
      if (isActive && moveFocus) button.focus();
    });

    railButtons.forEach((button) => {
      const isActive = button.dataset.tab === activeTab;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-current', isActive ? 'page' : 'false');
    });

    panels.forEach((panel) => {
      const isActive = panel.dataset.panel === activeTab;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });

    if (updateUrl) {
      const url = new URL(window.location.href);
      if (activeTab === 'overview') url.searchParams.delete('tab');
      else url.searchParams.set('tab', activeTab);
      window.history.pushState({ tab: activeTab }, '', url);
    }
  }

  [...tabButtons, ...railButtons].forEach((button) => {
    button.addEventListener('click', () => setActiveTab(button.dataset.tab));
  });

  document.querySelectorAll('[data-open-tab]').forEach((button) => {
    button.addEventListener('click', () => setActiveTab(button.dataset.openTab));
  });

  document.querySelector('.tab-bar')?.addEventListener('keydown', (event) => {
    const currentIndex = tabButtons.findIndex((button) => button === document.activeElement);
    if (currentIndex < 0) return;
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabButtons.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabButtons.length - 1;
    else return;
    event.preventDefault();
    setActiveTab(tabButtons[nextIndex].dataset.tab, true, true);
  });

  window.addEventListener('popstate', () => {
    setActiveTab(new URLSearchParams(window.location.search).get('tab'), false);
  });

  document.querySelectorAll('.work-card details').forEach((details) => {
    details.addEventListener('toggle', () => {
      if (!details.open) return;
      document.querySelectorAll('.work-card details[open]').forEach((other) => {
        if (other !== details) other.open = false;
      });
    });
  });

  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  setActiveTab(new URLSearchParams(window.location.search).get('tab'), false);
})();
