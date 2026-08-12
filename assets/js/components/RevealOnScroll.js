import Component from '../core/Component.js';
import { qsa, prefersReducedMotion } from '../core/dom.js';

/**
 * Fades elements in as they enter the viewport.
 * Elements are revealed immediately when reduced motion is preferred
 * or IntersectionObserver is unavailable, so content is never hidden.
 */
export default class RevealOnScroll extends Component {
  constructor(selector, options = {}) {
    super(document.body, options);
    this.selector = selector;
  }

  render() {
    this.targets = qsa(this.selector);
    if (!this.targets.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      this.targets.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    this.targets.forEach((node) => node.classList.add('reveal'));

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          this.observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    this.targets.forEach((node) => this.observer.observe(node));
  }

  destroy() {
    this.observer?.disconnect();
    return super.destroy();
  }
}
