import Component from '../core/Component.js';
import { el } from '../core/dom.js';

/** Renders skill groups as titled tag clusters. */
export default class SkillsGrid extends Component {
  render() {
    const { groups = [] } = this.options;

    this.root.replaceChildren(
      ...groups.map(({ group, items }) =>
        el('div', { class: 'skill-group' }, [
          el('h3', { class: 'skill-group__title', text: group }),
          el(
            'ul',
            { class: 'tag-row' },
            items.map((item) => el('li', { class: 'tag', text: item }))
          ),
        ])
      )
    );
  }
}
