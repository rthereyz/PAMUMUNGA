/* helpers.js: small shortcuts used by every section */
const $ = s => document.querySelector(s);               // one element
const $$ = s => [...document.querySelectorAll(s)];      // array of elements
// Photo frame that shows a label if the image file is missing
const photo = (src, alt) => `<div class="ph" data-label="Add photo: ${src}"><img src="${src}" alt="${alt}" onerror="this.remove()"></div>`;

// Small line-icon set used in card headings (profile, biology, SDGs...).
// Wrap a card <h3> title with icon(name) + text, e.g. `<span class="ic">${icon("leaf")}</span>Title`
const ICONS = {
  seed:'<path d="M12 22c-4-1-7-5-7-10a7 7 0 0 1 14 0c0 5-3 9-7 10Z"/><path d="M12 12v10"/>',
  ruler:'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 7v4M11 7v2M15 7v4M19 7v2"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 4 6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-6-4-9s1.5-6.4 4-9Z"/>',
  shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
  pin:'<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15 20c.2-2.6 2-4.6 4.4-5.4"/>',
  leaf:'<path d="M4 20C4 10 11 4 20 4c0 9-6 16-16 16Z"/><path d="M4 20c3-5 6-8 11-11"/>',
  wheat:'<path d="M12 22V4"/><path d="M12 6c-2 0-3-1-3-3M12 6c2 0 3-1 3-3M12 10c-2 0-3-1-3-3M12 10c2 0 3-1 3-3M12 14c-2 0-3-1-3-3M12 14c2 0 3-1 3-3"/>',
  building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/><path d="M10 21v-4h4v4"/>',
  thermo:'<path d="M12 14V4a2 2 0 1 0-4 0v10a4 4 0 1 0 4 0Z"/>',
  chevron:'<path d="m8 10 4 4 4-4"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||""}</svg>`;
const iconChip = name => `<span class="ic">${icon(name)}</span>`;
