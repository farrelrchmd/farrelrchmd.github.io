import { qs } from './dom.js';

/**
 * Base class for every UI component.
 *
 * Lifecycle: `new Component(root, options)` -> `mount()` -> `render()` -> `bind()`.
 * Subclasses override `render()` (produce markup) and `bind()` (attach listeners),
 * and may override `destroy()` for extra teardown. Listeners registered through
 * `this.on()` are removed automatically.
 */
export default class Component {
  /**
   * @param {Element|string} root - Element or selector the component owns.
   * @param {Object} [options] - Component-specific configuration.
   */
  constructor(root, options = {}) {
    this.root = typeof root === 'string' ? qs(root) : root;
    this.options = options;
    this.listeners = [];
    this.mounted = false;
  }

  /** True when the component has a root element to work with. */
  get isAvailable() {
    return this.root instanceof Element;
  }

  /**
   * Registers a listener and tracks it so `destroy()` can clean it up.
   * @param {EventTarget} target
   * @param {string} type
   * @param {Function} handler
   * @param {boolean|AddEventListenerOptions} [opts]
   */
  on(target, type, handler, opts) {
    if (!target) return this;
    const bound = handler.bind(this);
    target.addEventListener(type, bound, opts);
    this.listeners.push({ target, type, handler: bound, opts });
    return this;
  }

  /** Convenience delegated listener: fires when the event hits `selector`. */
  delegate(type, selector, handler) {
    return this.on(this.root, type, (event) => {
      const match = event.target.closest(selector);
      if (match && this.root.contains(match)) handler.call(this, event, match);
    });
  }

  /** Runs the lifecycle. Safe to call when the root is missing. */
  mount() {
    if (!this.isAvailable || this.mounted) return this;
    this.render();
    this.bind();
    this.mounted = true;
    return this;
  }

  /** Override to produce the component's markup. */
  render() {}

  /** Override to attach event listeners. */
  bind() {}

  /** Removes all tracked listeners. Override to release extra resources. */
  destroy() {
    this.listeners.forEach(({ target, type, handler, opts }) =>
      target.removeEventListener(type, handler, opts)
    );
    this.listeners = [];
    this.mounted = false;
    return this;
  }
}
