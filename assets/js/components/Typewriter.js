import Component from '../core/Component.js';
import { prefersReducedMotion } from '../core/dom.js';

/**
 * Types each role out character by character, holds, deletes, then moves on.
 * Falls back to a static list when reduced motion is requested, and pauses
 * itself while the tab is hidden so it never burns cycles in the background.
 */
export default class Typewriter extends Component {
  static TYPE_MS = 58;
  static DELETE_MS = 26;
  static HOLD_MS = 1700;
  static SWITCH_MS = 320;

  render() {
    const { words = [] } = this.options;
    this.words = words;
    this.wordIndex = 0;
    this.charIndex = 0;
    this.deleting = false;
    this.timer = null;

    if (!this.words.length) return;

    if (prefersReducedMotion()) {
      this.static = true;
      this.root.textContent = this.words.join(' · ');
    }
  }

  bind() {
    if (this.static || !this.words.length) return;

    this.tick();
    this.on(document, 'visibilitychange', () => {
      if (document.hidden) this.stop();
      else this.tick();
    });
  }

  /** One frame of the type/delete cycle; schedules the next itself. */
  tick() {
    if (this.static) return;
    const word = this.words[this.wordIndex];

    if (this.deleting) {
      this.charIndex -= 1;
      this.root.textContent = word.slice(0, this.charIndex);

      if (this.charIndex === 0) {
        this.deleting = false;
        this.wordIndex = (this.wordIndex + 1) % this.words.length;
        return this.schedule(Typewriter.SWITCH_MS);
      }
      return this.schedule(Typewriter.DELETE_MS);
    }

    this.charIndex += 1;
    this.root.textContent = word.slice(0, this.charIndex);

    if (this.charIndex === word.length) {
      this.deleting = true;
      return this.schedule(Typewriter.HOLD_MS);
    }
    return this.schedule(Typewriter.TYPE_MS);
  }

  schedule(delay) {
    this.stop();
    this.timer = window.setTimeout(() => this.tick(), delay);
  }

  stop() {
    if (this.timer) window.clearTimeout(this.timer);
    this.timer = null;
  }

  destroy() {
    this.stop();
    return super.destroy();
  }
}
