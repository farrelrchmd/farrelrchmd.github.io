/**
 * Inline monoline icon set — replaces the Font Awesome CDN request.
 * Each entry is the inner markup of a 24×24 stroked SVG.
 */
const PATHS = {
  mail: '<path d="M3 7.5l9 5.5 9-5.5M4.5 5h15a1.5 1.5 0 011.5 1.5v11a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5v-11A1.5 1.5 0 014.5 5z"/>',
  linkedin:
    '<path d="M4.5 9.5v10M4.5 5.5v.01M10 19.5v-10M10 13.6c0-2.2 1.6-4.1 3.75-4.1S17.5 11.4 17.5 13.6v5.9"/>',
  github:
    '<path d="M9 19c-4 1.3-4-2.2-5.5-2.7M15 21v-3.5a3 3 0 00-.8-2.3c2.6-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 00-1.2-3.1 4.2 4.2 0 00-.1-3.1s-1-.3-3.2 1.2a11 11 0 00-5.8 0C6.9 2.9 6 3.2 6 3.2a4.2 4.2 0 00-.1 3.1A4.5 4.5 0 004.6 9.4c0 4.5 2.7 5.5 5.3 5.8a3 3 0 00-.8 2.3V21"/>',
  instagram:
    '<rect x="3.5" y="3.5" width="17" height="17" rx="4.8"/><circle cx="12" cy="12" r="3.9"/><path d="M17.1 6.9v.01"/>',

  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2 5.2-5.2 2 2-5.2 5.2-2z"/>',
  scales:
    '<path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a3 3 0 005 0L5 8zm14 0l-2.5 6a3 3 0 005 0L19 8zM12 5.5L5 8m7-2.5L19 8"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',

  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  external: '<path d="M14 5h5v5M19 5l-8.5 8.5M18 14.5V19H5V6h4.5"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  eye: '<path d="M2.5 12S6.5 5.5 12 5.5 21.5 12 21.5 12 17.5 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
};

/**
 * @param {keyof PATHS} name
 * @param {number} [size]
 * @returns {string} SVG markup, or an empty string for an unknown name.
 */
export function icon(name, size = 20) {
  const body = PATHS[name];
  if (!body) return '';
  return (
    `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ` +
    `aria-hidden="true" focusable="false">${body}</svg>`
  );
}

export default icon;
