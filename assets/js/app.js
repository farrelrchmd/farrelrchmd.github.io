import { qs } from './core/dom.js';
import Navigation from './components/Navigation.js';
import Typewriter from './components/Typewriter.js';
import PillarGrid from './components/PillarGrid.js';
import SkillsGrid from './components/SkillsGrid.js';
import CredentialsPanel from './components/CredentialsPanel.js';
import ExperienceTabs from './components/ExperienceTabs.js';
import ProjectGallery from './components/ProjectGallery.js';
import ProjectModal from './components/ProjectModal.js';
import ContactList from './components/ContactList.js';
import ResumeVault from './components/ResumeVault.js';
import RevealOnScroll from './components/RevealOnScroll.js';

import {
  profile,
  ledger,
  navigation,
  pillars,
  skills,
  education,
  certifications,
  experience,
  projects,
  projectFilters,
  contacts,
  resumeVault,
} from './data/portfolio.js';

/**
 * Application root. Builds every component, mounts them, and owns the only
 * cross-component wiring on the page: the gallery handing a project to the modal.
 */
export default class App {
  constructor() {
    this.components = [];
  }

  init() {
    const modal = new ProjectModal('[data-modal]');

    this.components = [
      new Navigation('[data-nav]', { items: navigation }),
      new Typewriter('[data-typewriter]', { words: profile.roles }),
      new PillarGrid('[data-pillars]', { pillars }),
      new SkillsGrid('[data-skills]', { groups: skills }),
      new CredentialsPanel('[data-credentials]', { education, certifications }),
      new ExperienceTabs('[data-experience]', { entries: experience }),
      modal,
      new ProjectGallery('[data-projects]', {
        projects,
        filters: projectFilters,
        onSelect: (project, trigger) => modal.open(project, trigger),
      }),
      new ContactList('[data-contacts]', { channels: contacts }),
      new ResumeVault('[data-resume-vault]', { vault: resumeVault, profile, ledger, contacts }),
      new RevealOnScroll('[data-reveal]'),
    ];

    this.components.forEach((component) => component.mount());
    this.stampYear();
    return this;
  }

  stampYear() {
    const target = qs('[data-year]');
    if (target) target.textContent = String(new Date().getFullYear());
  }

  /** Tears every component down — useful for hot reloads and tests. */
  destroy() {
    this.components.forEach((component) => component.destroy());
    this.components = [];
    return this;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.portfolioApp = new App().init();
});
