import Component from '../core/Component.js';
import { el } from '../core/dom.js';
import { icon } from '../core/icons.js';

/** Renders the contact channels as a row of link cards. */
export default class ContactList extends Component {
  render() {
    const { channels = [] } = this.options;

    this.root.replaceChildren(
      ...channels.map((channel) =>
        el(
          'a',
          {
            class: 'contact-card',
            href: channel.url,
            ...(channel.url.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {}),
          },
          [
            el('span', { class: 'contact-card__icon', html: icon(channel.icon, 18) }),
            el('span', { class: 'contact-card__body' }, [
              el('span', { class: 'contact-card__label', text: channel.label }),
              el('span', { class: 'contact-card__value', text: channel.value }),
            ]),
          ]
        )
      )
    );
  }
}
