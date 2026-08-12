import Component from '../core/Component.js';
import { qs, qsa, el } from '../core/dom.js';

/**
 * Site header: renders links from data, handles the mobile menu,
 * the scrolled state, and scroll-spy highlighting.
 */
export default class Navigation extends Component {
  render() {
    const { items = [] } = this.options;
    this.list = qs('[data-nav-list]', this.root);
    this.toggle = qs('[data-nav-toggle]', this.root);

    if (this.list) {
      this.list.replaceChildren(
        ...items.map(({ id, label }) =>
          el('a', { href: `#${id}`, 'data-nav-link': id, text: label })
        )
      );
    }

    this.links = qsa('[data-nav-link]', this.root);
    this.sections = items.map(({ id }) => document.getElementById(id)).filter(Boolean);
  }

  bind() {
    this.on(this.toggle, 'click', this.toggleMenu);
    this.delegate('click', '[data-nav-link]', () => this.closeMenu());
    this.on(window, 'scroll', this.onScroll, { passive: true });
    this.on(document, 'keydown', (event) => {
      if (event.key === 'Escape') this.closeMenu();
    });

    this.onScroll();
    this.observeSections();
  }

  toggleMenu() {
    const open = this.root.classList.toggle('is-open');
    this.toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  }

  closeMenu() {
    if (!this.root.classList.contains('is-open')) return;
    this.root.classList.remove('is-open');
    this.toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  onScroll() {
    this.root.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  /** Highlights the nav link matching the section currently in view. */
  observeSections() {
    if (!this.sections.length || !('IntersectionObserver' in window)) return;

    this.spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          this.links.forEach((link) =>
            link.classList.toggle('is-active', link.dataset.navLink === id)
          );
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    this.sections.forEach((section) => this.spy.observe(section));
  }

  destroy() {
    this.spy?.disconnect();
    return super.destroy();
  }
}
