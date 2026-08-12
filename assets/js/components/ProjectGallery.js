import Component from '../core/Component.js';
import { qs, el } from '../core/dom.js';
import { icon } from '../core/icons.js';

/**
 * Renders the project cards and the category filter bar.
 * Choosing a card hands the project back through `options.onSelect`.
 */
export default class ProjectGallery extends Component {
  render() {
    const { projects = [], filters = [] } = this.options;
    this.projects = projects;

    this.filterBar = qs('[data-project-filters]', this.root);
    this.grid = qs('[data-project-grid]', this.root);
    this.status = qs('[data-project-status]', this.root);
    if (!this.grid) return;

    this.filterBar?.replaceChildren(
      ...filters.map(({ id, label }) =>
        el('button', {
          class: `filter${id === 'all' ? ' is-active' : ''}`,
          type: 'button',
          'aria-pressed': String(id === 'all'),
          dataset: { filter: id },
          text: label,
        })
      )
    );

    this.grid.replaceChildren(...projects.map((project) => this.buildCard(project)));
    this.announce(projects.length);
  }

  buildCard(project) {
    const overlay = el('div', { class: 'project__overlay', 'aria-hidden': 'true' }, [
      el('span', { class: 'project__overlay-btn' }, [
        el('span', { html: icon('eye', 18) }),
        'View Details',
      ]),
    ]);

    return el(
      'article',
      {
        class: 'project',
        dataset: { categories: project.categories.join(' ') },
      },
      [
        el('div', { class: 'project__media' }, [
          el('img', {
            src: project.image,
            alt: `${project.title} preview`,
            loading: 'lazy',
            decoding: 'async',
          }),
          overlay,
        ]),
        el('div', { class: 'project__body' }, [
          el(
            'ul',
            { class: 'project__tags' },
            project.cardTags.map((tag) => el('li', { text: tag }))
          ),
          el('h3', { class: 'project__title', text: project.title }),
          el('p', { class: 'project__tagline', text: project.tagline }),
        ]),
        el('button', {
          class: 'project__trigger',
          type: 'button',
          'aria-label': `View details for ${project.title}`,
          dataset: { projectTrigger: project.id },
        }),
      ]
    );
  }

  bind() {
    this.delegate('click', '[data-filter]', (_e, button) => this.applyFilter(button.dataset.filter));

    this.delegate('click', '[data-project-trigger]', (_e, trigger) => {
      const project = this.projects.find((item) => item.id === trigger.dataset.projectTrigger);
      if (project) this.options.onSelect?.(project, trigger);
    });
  }

  applyFilter(filter) {
    let visible = 0;

    this.filterBar?.querySelectorAll('[data-filter]').forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    this.grid.querySelectorAll('.project').forEach((card) => {
      const matches = filter === 'all' || card.dataset.categories.split(' ').includes(filter);
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    this.announce(visible);
  }

  announce(count) {
    if (this.status) this.status.textContent = `${count} project${count === 1 ? '' : 's'} shown`;
  }
}
