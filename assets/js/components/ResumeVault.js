import Component from '../core/Component.js';
import { qs, qsa, el } from '../core/dom.js';
import { icon } from '../core/icons.js';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const CARD_WIDTH = 62;

const mailto = ({ to, subject, body }) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Greedy word wrap — keeps the text card readable in a fixed-width editor. */
const wrap = (text, width = CARD_WIDTH) =>
  text.split(/\s+/).reduce((lines, word) => {
    const candidate = `${lines[lines.length - 1]} ${word}`.trim();
    if (candidate.length <= width) lines[lines.length - 1] = candidate;
    else lines.push(word);
    return lines;
  }, ['']);

/**
 * The "Download CV" easter egg.
 *
 * There is no PDF to serve, so every `[data-resume]` link opens this dialog
 * instead of 404-ing. Each attempt advances one stage of the copy; the last
 * one hands over a generated text card. Without JavaScript the same links
 * fall through to their href — the contact section — so nothing dead-ends.
 */
export default class ResumeVault extends Component {
  render() {
    this.body = qs('[data-vault-body]', this.root);
    this.closeButton = qs('[data-vault-close]', this.root);
    this.overlay = qs('[data-vault-overlay]', this.root);
    if (this.closeButton) this.closeButton.innerHTML = icon('close', 20);

    this.attempts = 0;
    this.lastFocused = null;
    this.copyTimer = null;
    this.intentId = this.options.vault.intents[0].id;

    qsa('[data-resume]').forEach((trigger) => trigger.setAttribute('aria-haspopup', 'dialog'));
  }

  bind() {
    this.on(document, 'click', this.onDocumentClick);
    this.on(this.closeButton, 'click', this.close);
    this.on(this.overlay, 'click', this.close);
    this.on(document, 'keydown', this.onKeydown);

    // Delegated: the panel's contents are rebuilt on every open.
    this.delegate('click', '[data-vault-intent]', this.selectIntent);
    this.delegate('click', '[data-vault-copy]', this.copyEmail);
    this.delegate('click', '[data-vault-card]', this.downloadCard);
  }

  onDocumentClick(event) {
    const trigger = event.target.closest('[data-resume]');
    if (!trigger) return;
    event.preventDefault();
    this.open(trigger);
  }

  onKeydown(event) {
    if (!this.isOpen) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'Tab') this.trapFocus(event);
  }

  get isOpen() {
    return this.root.classList.contains('is-open');
  }

  /** @returns {Object} The stage for the current attempt, clamped to the last one. */
  get stage() {
    const { stages } = this.options.vault;
    return stages[Math.min(this.attempts, stages.length) - 1];
  }

  /** @returns {Object} `mailto` parts for whichever intent chip is selected. */
  get mail() {
    const { vault } = this.options;
    const intent = vault.intents.find(({ id }) => id === this.intentId) ?? vault.intents[0];
    return { to: vault.to, subject: intent.subject, body: intent.body };
  }

  /**
   * The friendliest line in the dialog: my actual local time, so nobody has to
   * wonder whether they are shouting into a void at 3am.
   */
  get clockLine() {
    const { clock } = this.options.vault;
    try {
      const now = new Date();
      const time = new Intl.DateTimeFormat('en-US', {
        timeZone: clock.timeZone, hour: 'numeric', minute: '2-digit', hour12: true,
      }).format(now);
      const hour = Number(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: clock.timeZone, hour: 'numeric', hour12: false,
        }).format(now)
      );
      const band = clock.bands.find(({ from, to }) =>
        from <= to ? hour >= from && hour < to : hour >= from || hour < to
      );
      return `${time} in ${clock.city} — ${band.line}`;
    } catch {
      return clock.fallback;
    }
  }

  open(trigger) {
    if (!this.body) return;
    this.attempts += 1;
    this.lastFocused = trigger || document.activeElement;
    this.body.replaceChildren(...this.buildContent(this.stage));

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

  buildContent(stage) {
    const { vault } = this.options;

    const log = el('ul', { class: 'vault__log', 'aria-hidden': 'true' }, [
      el('li', { class: 'vault__line', text: `$ ${stage.request}` }),
      ...stage.responses.map((line) =>
        el('li', { class: 'vault__line vault__line--out', text: `→ ${line}` })
      ),
    ]);

    const intents = el('div', { class: 'vault__intents' }, [
      el('p', { class: 'vault__intents-label', id: 'vault-intents', text: vault.intentLabel }),
      el(
        'div',
        { class: 'vault__chips', role: 'group', 'aria-labelledby': 'vault-intents' },
        vault.intents.map((intent) =>
          el('button', {
            class: `vault__chip${intent.id === this.intentId ? ' is-active' : ''}`,
            type: 'button',
            'aria-pressed': String(intent.id === this.intentId),
            dataset: { vaultIntent: intent.id },
            text: intent.label,
          })
        )
      ),
    ]);

    const actions = el('div', { class: 'vault__actions' }, [
      el('a', { class: 'btn btn--primary', href: mailto(this.mail), 'data-vault-mail': true }, [
        el('span', { html: icon('mail', 16) }),
        'Ask me for it',
      ]),
      el('a', { class: 'btn btn--ghost', href: vault.linkedin, target: '_blank', rel: 'noopener' }, [
        el('span', { html: icon('linkedin', 16) }),
        'Say hi on LinkedIn',
      ]),
      stage.unlock &&
        el('button', { class: 'btn btn--ghost vault__unlock', type: 'button', 'data-vault-card': true }, [
          el('span', { html: icon('arrowRight', 16) }),
          stage.unlock,
        ]),
    ].filter(Boolean));

    const copy = el('button', { class: 'vault__copy', type: 'button', 'data-vault-copy': true }, [
      el('span', { class: 'vault__copy-value', text: vault.to }),
      el('span', { class: 'vault__copy-hint', text: 'copy' }),
    ]);

    return [
      el('p', { class: 'modal__eyebrow', text: 'Resume · request log' }),
      log,
      el('h2', { id: 'vault-title', class: 'vault__title', text: stage.title }),
      el('p', { class: 'vault__note', text: stage.note }),
      intents,
      actions,
      el('p', { class: 'vault__hint', text: vault.mailHint }),
      copy,
      el('div', { class: 'vault__foot' }, [
        el('p', { class: 'vault__status' }, [
          el('span', { class: 'badge-dot', 'aria-hidden': 'true' }),
          this.clockLine,
        ]),
        el('p', { class: 'vault__promise' }, [
          vault.footnote,
          el('span', { class: 'vault__sign', text: vault.signature }),
        ]),
      ]),
    ];
  }

  /** Swaps which pre-written message the mail button carries. */
  selectIntent(event, chip) {
    this.intentId = chip.dataset.vaultIntent;

    qsa('[data-vault-intent]', this.root).forEach((node) => {
      const active = node === chip;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-pressed', String(active));
    });

    const mailButton = qs('[data-vault-mail]', this.root);
    if (mailButton) mailButton.href = mailto(this.mail);
  }

  async copyEmail(event, button) {
    const hint = qs('.vault__copy-hint', button);
    const { to } = this.options.vault;

    try {
      await navigator.clipboard.writeText(to);
      hint.textContent = 'copied ✓';
    } catch {
      // Clipboard blocked (insecure context, denied permission): select it instead.
      const range = document.createRange();
      range.selectNodeContents(qs('.vault__copy-value', button));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      hint.textContent = 'press ⌘/Ctrl + C';
    }

    button.classList.add('is-copied');
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => {
      hint.textContent = 'copy';
      button.classList.remove('is-copied');
    }, 2400);
  }

  /** Builds the consolation card in memory — no file ships with the site. */
  downloadCard(event, button) {
    const { vault, profile, ledger, contacts } = this.options;
    const rule = '─'.repeat(CARD_WIDTH);
    const pad = (label, width) => label.padEnd(width, ' ');

    const text = [
      rule,
      `${profile.name.toUpperCase()} — ${profile.title}`,
      `${profile.location}`,
      rule,
      '',
      ...vault.card.banner,
      '',
      rule,
      'SUMMARY',
      ...wrap(profile.summary).map((line) => `  ${line}`),
      '',
      'LEDGER',
      ...ledger.map(({ label, value }) => `  ${pad(label, 18)}${value}`),
      '',
      'REACH ME',
      ...contacts.map(({ label, url }) => `  ${pad(label, 18)}${url.replace('mailto:', '')}`),
      rule,
      ...wrap(vault.card.closing),
      '',
      vault.signature,
      `Generated ${new Date().toISOString().slice(0, 10)} · ${vault.to}`,
      '',
    ].join('\r\n');

    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = el('a', { href: url, download: vault.card.filename });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    button.lastChild.textContent = 'Saved to your downloads ✓';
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

  destroy() {
    clearTimeout(this.copyTimer);
    return super.destroy();
  }
}
