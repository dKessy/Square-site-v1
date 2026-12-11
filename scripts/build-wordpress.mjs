// Construit le thème WordPress (wordpress/square) à partir du site :
//  - styles, police, images et JavaScript ;
//  - contenu des pages en blocs WordPress (content/*.html + pages.json), installé à l'activation du thème.
// Lancement : npm run wordpress
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../content/pages.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const theme = path.join(root, 'wordpress/square');
const out = (...p) => path.join(theme, ...p);
const read = (...p) => readFileSync(path.join(root, ...p), 'utf8');

/* ---------- Ressources ---------- */
mkdirSync(out('assets/images'), { recursive: true });
mkdirSync(out('assets/fonts'), { recursive: true });
for (const f of readdirSync(path.join(root, 'public/images'))) copyFileSync(path.join(root, 'public/images', f), out('assets/images', f));

const fontDir = path.join(root, 'node_modules/@fontsource-variable/inter/files');
const fonts = [
  ['inter-latin-ext-wght-normal.woff2', 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'],
  ['inter-latin-wght-normal.woff2', 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'],
];
for (const [f] of fonts) copyFileSync(path.join(fontDir, f), out('assets/fonts', f));
const fontFace = fonts.map(([f, range]) => `@font-face {
  font-family: 'Inter Variable';
  font-style: normal;
  font-display: swap;
  font-weight: 100 900;
  src: url(../fonts/${f}) format('woff2-variations');
  unicode-range: ${range};
}`).join('\n');

const css = read('src/styles/main.css');
const wpCss = readFileSync(out('assets/css/wordpress.css'), 'utf8');
writeFileSync(out('assets/css/main.css'), `/* Généré par scripts/build-wordpress.mjs — modifier src/styles/main.css ou assets/css/wordpress.css */\n${fontFace}\n\n${css}\n\n${wpCss}`);

const js = read('src/main.js').replace(/^import .*\n/gm, '');
writeFileSync(out('assets/js/main.js'), `// Généré par scripts/build-wordpress.mjs à partir de src/main.js\n${js}`);

/* ---------- Blocs WordPress ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const text = (s) => esc(s).replace(/\n/g, '<br>');
const attrs = (o) => (o && Object.keys(o).length ? ' ' + JSON.stringify(o) : '');

function href(target) {
  if (/^(https?:|tel:|mailto:|#)/.test(target)) return target;
  if (target === 'accueil') return '/';
  const [slug, query] = target.split('?');
  return `/${slug}/${query ? `?${query}` : ''}`;
}

const p = (html, className) =>
  `<!-- wp:paragraph${attrs(className && { className })} -->\n<p${className ? ` class="${className}"` : ''}>${html}</p>\n<!-- /wp:paragraph -->`;
const h = (level, html, className) =>
  `<!-- wp:heading${attrs({ ...(level !== 2 && { level }), ...(className && { className }) })} -->\n<h${level} class="wp-block-heading${className ? ` ${className}` : ''}">${html}</h${level}>\n<!-- /wp:heading -->`;
const group = (className, inner, tagName = 'div') =>
  `<!-- wp:group${attrs({ ...(tagName !== 'div' && { tagName }), className, layout: { type: 'default' } })} -->\n<${tagName} class="wp-block-group ${className}">${inner.join('\n\n')}</${tagName}>\n<!-- /wp:group -->`;
function button([target, label], style) {
  const className = style ? `is-style-${style}` : '';
  return `<!-- wp:button${attrs(className && { className })} -->\n<div class="wp-block-button${className ? ` ${className}` : ''}"><a class="wp-block-button__link wp-element-button" href="${esc(href(target))}">${esc(label)}</a></div>\n<!-- /wp:button -->`;
}
const buttons = (list, className) =>
  `<!-- wp:buttons${attrs(className && { className })} -->\n<div class="wp-block-buttons${className ? ` ${className}` : ''}">${list.join('\n\n')}</div>\n<!-- /wp:buttons -->`;
const html = (raw) => `<!-- wp:html -->\n${raw.trim()}\n<!-- /wp:html -->`;
const shortcode = (code) => `<!-- wp:shortcode -->\n${code}\n<!-- /wp:shortcode -->`;

function linkValue(v) {
  return /^https?:\/\//.test(v) ? `<a href="${esc(v)}">${esc(v)}</a>` : text(v);
}

function section(s) {
  const inner = [h(2, text(s.h), 'info-block__title')];
  if (s.p) inner.push(p(text(s.p), 'info-block__text'));
  if (s.rows) {
    inner.push(group('info-rows', s.rows.map(([k, v]) => group('info-row', [p(text(k), 'info-row__label'), p(linkValue(v), 'info-row__value')]))));
  }
  if (s.cards) {
    inner.push(group(`info-cards info-cards--${s.cards.length}`, s.cards.map(([title, body, target, label]) => {
      const c = [h(3, text(title), 'info-card__title'), p(text(body), 'info-card__text')];
      if (target) c.push(buttons([button([target, label])]));
      return group('info-card', c);
    })));
  }
  if (s.cta) inner.push(buttons([button(s.cta)]));
  return group('info-block reveal', inner, 'section');
}

function innerPage(pg) {
  const hero = [
    p(`<a href="/">← Accueil</a>`, 'page-hero__back'),
    p(text(pg.eyebrow), 'page-hero__eyebrow'),
    h(1, pg.h1.map(esc).join('<br>'), 'page-hero__title'),
    p(text(pg.lead), 'page-hero__lead'),
    buttons(pg.actions.map((a, i) => button(a, i ? 'navy' : '')), 'hero__actions'),
  ];
  const blocks = [group('page-hero page-hero--inner section--dark', hero, 'section')];
  if (pg.form) blocks.push(shortcode('[square_rappel]'));
  blocks.push(group('info-body', pg.sections.map(section)));
  return blocks.join('\n\n') + '\n';
}

/** Accueil : chaque section du site devient un bloc HTML ; le formulaire devient le bloc court [square_rappel]. */
function homePage() {
  const index = read('index.html');
  const sections = [...index.matchAll(/<!-- @include sections\/([\w-]+)\.html -->/g)].map((m) => m[1]);
  return sections.map((name) => {
    if (name === 'rappel') return shortcode('[square_rappel]');
    let s = read('partials/sections', `${name}.html`);
    s = s.replace(/(src|href)="\/images\//g, '$1="{{theme}}/assets/images/');
    s = s.replace(/href="\/([\w-]+)(#[\w-]+)?"/g, (_m, slug, hash = '') => `href="/${slug}/${hash}"`);
    return html(s);
  }).join('\n\n') + '\n';
}

rmSync(out('content'), { recursive: true, force: true });
mkdirSync(out('content'));
const list = [{ slug: 'accueil', title: 'Accueil', description: 'Hébergement cloud en Nouvelle-Calédonie : VPS LXC, VPS complet, sites web, e-mails et noms de domaine. Données à Nouméa, support humain.' }];
writeFileSync(out('content/accueil.html'), homePage());
for (const pg of pages) {
  list.push({ slug: pg.slug, title: pg.title.replace(/ — .*/, ''), description: pg.description, nav: pg.active });
  writeFileSync(out('content', `${pg.slug}.html`), innerPage(pg));
}
writeFileSync(out('content/pages.json'), JSON.stringify(list, null, 2) + '\n');
console.log(`Thème WordPress : ${list.length} pages, ressources copiées dans wordpress/square/.`);
