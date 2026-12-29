const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activateTab(name, moveFocus = false) {
  const tab = tabs.find((item) => item.dataset.tab === name) || tabs[0];
  if (!tab) return;

  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tab.dataset.tab;
  });

  if (moveFocus) tab.focus();

  try {
    history.replaceState(null, '', `#${tab.dataset.tab}`);
  } catch {
    // Some local file previews do not allow history updates.
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab.dataset.tab));

  tab.addEventListener('keydown', (event) => {
    let nextIndex = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      activateTab(tabs[nextIndex].dataset.tab, true);
    }
  });
});

document.querySelectorAll('[data-tab-link]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    activateTab(link.dataset.tabLink);
  });
});

const initialTab = window.location.hash.slice(1) || 'home';
activateTab(initialTab);
