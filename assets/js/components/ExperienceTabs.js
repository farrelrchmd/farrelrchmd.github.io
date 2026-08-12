import Component from '../core/Component.js';
import { qs, qsa, el } from '../core/dom.js';

/**
 * Renders the experience list as an accessible tablist with one detail
 * panel per role. Supports arrow-key navigation between tabs.
 */
export default class ExperienceTabs extends Component {
  render() {
    const { entries = [] } = this.options;
    this.entries = entries;

    this.tablist = qs('[data-exp-tablist]', this.root);
    this.panels = qs('[data-exp-panels]', this.root);
    if (!this.tablist || !this.panels) return;

    this.tablist.replaceChildren(...this.buildTabs());
    this.panels.replaceChildren(...entries.map((entry, i) => this.buildPanel(entry, i)));

    this.tabs = qsa('[role="tab"]', this.tablist);
    this.activate(0, { focus: false });
  }

  buildTabs() {
    const nodes = [];
    let lastType = null;

    this.entries.forEach((entry, index) => {
      if (entry.type !== lastType) {
        nodes.push(el('p', { class: 'exp-group', text: entry.type, role: 'presentation' }));
        lastType = entry.type;
      }

      nodes.push(
        el(
          'button',
          {
            class: 'exp-tab',
            type: 'button',
            role: 'tab',
            id: `tab-${entry.id}`,
            'aria-controls': `panel-${entry.id}`,
            'aria-selected': 'false',
            tabindex: '-1',
            dataset: { index: String(index) },
          },
          [
            el('span', { class: 'exp-tab__role', text: entry.role }),
            el('span', { class: 'exp-tab__org', text: entry.org }),
            el('span', { class: 'exp-tab__period', text: entry.period }),
          ]
        )
      );
    });

    return nodes;
  }

  buildPanel(entry, index) {
    return el(
      'article',
      {
        class: 'exp-panel',
        id: `panel-${entry.id}`,
        role: 'tabpanel',
        'aria-labelledby': `tab-${entry.id}`,
        tabindex: '0',
        hidden: index !== 0,
      },
      [
        el('header', { class: 'exp-panel__head' }, [
          el('h3', { text: entry.role }),
          el('p', { class: 'exp-panel__org', text: `${entry.org} · ${entry.period}` }),
        ]),
        el(
          'ul',
          { class: 'exp-panel__list' },
          entry.highlights.map((line) => el('li', { text: line }))
        ),
        el(
          'ul',
          { class: 'tag-row' },
          entry.stack.map((tool) => el('li', { class: 'tag', text: tool }))
        ),
      ]
    );
  }

  bind() {
    this.delegate('click', '[role="tab"]', (_event, tab) =>
      this.activate(Number(tab.dataset.index))
    );
    this.on(this.tablist, 'keydown', this.onKeydown);
  }

  onKeydown(event) {
    const offsets = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    const step = offsets[event.key];

    if (step) {
      event.preventDefault();
      const next = (this.current + step + this.tabs.length) % this.tabs.length;
      this.activate(next);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      this.activate(event.key === 'Home' ? 0 : this.tabs.length - 1);
    }
  }

  /**
   * @param {number} index
   * @param {{focus?: boolean}} [opts]
   */
  activate(index, { focus = true } = {}) {
    if (!this.tabs?.length) return;
    this.current = index;

    this.tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    qsa('.exp-panel', this.panels).forEach((panel, i) => {
      panel.hidden = i !== index;
    });

    if (focus) this.tabs[index].focus();
  }
}
