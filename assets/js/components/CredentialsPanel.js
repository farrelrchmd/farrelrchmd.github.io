import Component from '../core/Component.js';
import { qs, el } from '../core/dom.js';
import { icon } from '../core/icons.js';

/** Renders the education entries and the certification badges. */
export default class CredentialsPanel extends Component {
  render() {
    const { education = [], certifications = [] } = this.options;

    qs('[data-education]', this.root)?.replaceChildren(
      ...education.map((entry) =>
        el('li', { class: 'credential' }, [
          el('strong', { class: 'credential__title', text: entry.institution }),
          el('span', { class: 'credential__detail', text: entry.credential }),
          el('small', { class: 'credential__meta', text: entry.meta }),
        ])
      )
    );

    qs('[data-certifications]', this.root)?.replaceChildren(
      ...certifications.map((cert) => this.buildCertificate(cert))
    );
  }

  buildCertificate(cert) {
    const body = el('div', { class: 'certificate__body' }, [
      el(
        'a',
        { class: 'certificate__link', href: cert.url, target: '_blank', rel: 'noopener' },
        [el('strong', { text: cert.name }), el('span', { html: icon('external', 14) })]
      ),
      el(
        'ul',
        { class: 'certificate__skills' },
        cert.skills.map((skill) => el('li', { text: skill }))
      ),
      el('small', { class: 'credential__meta', text: cert.meta }),
    ]);

    const badge = el(
      'a',
      {
        class: 'certificate__badge',
        href: cert.url,
        target: '_blank',
        rel: 'noopener',
        tabindex: '-1',
        'aria-hidden': 'true',
      },
      [el('img', { src: cert.image, alt: '', loading: 'lazy' })]
    );

    return el('li', { class: 'certificate' }, [body, badge]);
  }
}
