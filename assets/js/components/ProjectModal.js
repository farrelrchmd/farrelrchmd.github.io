import Component from '../core/Component.js';
import { qs, qsa, el } from '../core/dom.js';
import { icon } from '../core/icons.js';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog showing the full detail of a single project.
 * Traps focus while open and restores it to the trigger on close.
 */
export default class ProjectModal extends Component {
  render() {
    this.body = qs('[data-modal-body]', this.root);
    this.closeButton = qs('[data-modal-close]', this.root);
    this.overlay = qs('[data-modal-overlay]', this.root);
    if (this.closeButton) this.closeButton.innerHTML = icon('close', 20);
    this.lastFocused = null;
  }

  bind() {
    this.on(this.closeButton, 'click', this.close);
    this.on(this.overlay, 'click', this.close);
    this.on(document, 'keydown', this.onKeydown);
  }

  onKeydown(event) {
    if (!this.isOpen) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'Tab') this.trapFocus(event);
  }

  get isOpen() {
    return this.root.classList.contains('is-open');
  }

  /**
   * @param {Object} project - Entry from the projects dataset.
   * @param {Element} [trigger] - Element focus returns to on close.
   */
  open(project, trigger) {
    if (!this.body) return;
    this.lastFocused = trigger || document.activeElement;
    this.body.replaceChildren(...this.buildContent(project));

    this.root.classList.add('is-open');
    this.root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    this.closeButton?.focus();
  }

  close() {
    if (!this.isOpen) return;
    this.root.classList.remove('is-open');
    this.root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    this.lastFocused?.focus?.();
  }

  buildContent(project) {
    const meta = [
      ['Role', project.role],
      ['Year', project.year],
      ['Tools', project.tools],
    ];

    return [
      el('p', { class: 'modal__eyebrow', text: 'Project Detail' }),
      el('h2', { id: 'modal-title', class: 'modal__title', text: project.title }),
      el('p', { class: 'modal__subtitle', text: project.subtitle }),
      el(
        'ul',
        { class: 'modal__tags' },
        project.tags.map((tag) => el('li', { text: tag }))
      ),
      el('p', { class: 'modal__description', text: project.description }),
      el('h3', { class: 'modal__heading', text: 'Key Features' }),
      el(
        'ul',
        { class: 'modal__list' },
        project.features.map((line) => el('li', { text: line }))
      ),
      el(
        'dl',
        { class: 'modal__meta' },
        meta.map(([label, value]) =>
          el('div', { class: 'modal__meta-item' }, [
            el('dt', { text: label }),
            el('dd', { text: value }),
          ])
        )
      ),
      project.links.length
        ? el(
            'div',
            { class: 'modal__links' },
            project.links.map((link) =>
              el('a', { class: 'btn btn--primary', href: link.url, target: '_blank', rel: 'noopener' }, [
                link.text,
                el('span', { html: icon('arrowRight', 16) }),
              ])
            )
          )
        : null,
    ].filter(Boolean);
  }

  trapFocus(event) {
    const focusable = qsa(FOCUSABLE, this.root).filter((node) => node.offsetParent !== null);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
