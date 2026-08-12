import Component from '../core/Component.js';
import { el } from '../core/dom.js';
import { icon } from '../core/icons.js';

/** Renders the approach / values / goals cards. */
export default class PillarGrid extends Component {
  render() {
    const { pillars = [] } = this.options;

    this.root.replaceChildren(
      ...pillars.map((pillar) =>
        el('article', { class: 'pillar' }, [
          el('span', { class: 'pillar__icon', html: icon(pillar.icon, 22) }),
          el('h3', { class: 'pillar__title', text: pillar.title }),
          el('p', { class: 'pillar__body', text: pillar.body }),
          el(
            'ul',
            { class: 'pillar__list' },
            pillar.points.map((point) => el('li', { text: point }))
          ),
        ])
      )
    );
  }
}
