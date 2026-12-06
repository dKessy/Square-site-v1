// Génère une page HTML par entrée de content/pages.js (à la racine du projet).
// Lancé automatiquement par `npm run dev` et `npm run build` ; à la main : `npm run pages`.
import { writeFileSync, readdirSync, readFileSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../content/pages.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MARK = '<!-- Fichier généré par scripts/build-pages.mjs à partir de content/pages.js : ne pas modifier à la main. -->';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (s) => esc(s).replace(/\n/g, '<br />');

function href(target) {
  if (/^(https?:|tel:|mailto:|#)/.test(target)) return target;
  if (target === 'accueil') return '/';
  return `/${target}`;
}

function link(target, label, cls) {
  const external = /^https?:/.test(target);
  const attrs = external ? ' target="_blank" rel="noopener"' : '';
  // La flèche finale (→ ou ↗) est décorative : masquée aux lecteurs d'écran.
  const m = label.match(/^(.*?)\s*([→↗])$/);
  const inner = m ? `${esc(m[1])} <span aria-hidden="true">${m[2]}</span>` : esc(label);
  return `<a class="${cls}" href="${esc(href(target))}"${attrs}>${inner}</a>`;
}

function section(s, i) {
  const id = `bloc-${i + 1}`;
  let html = `        <section class="info-block reveal" aria-labelledby="${id}">\n`;
  html += `          <h2 class="info-block__title" id="${id}">${text(s.h)}</h2>\n`;
  if (s.p) html += `          <p class="info-block__text">${text(s.p)}</p>\n`;
  if (s.rows) {
    html += '          <dl class="info-rows">\n';
    for (const [k, v] of s.rows) {
      const value = /^https?:\/\//.test(v) ? `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(v)}</a>` : text(v);
      html += `            <div class="info-row"><dt>${text(k)}</dt><dd>${value}</dd></div>\n`;
    }
    html += '          </dl>\n';
  }
  if (s.cards) {
    html += `          <div class="info-cards info-cards--${s.cards.length}">\n`;
    for (const [title, body, target, label] of s.cards) {
      html += '            <article class="info-card">\n';
      html += `              <h3 class="info-card__title">${text(title)}</h3>\n`;
      html += `              <p class="info-card__text">${text(body)}</p>\n`;
      if (target) html += `              ${link(target, label, 'btn btn--orange')}\n`;
      html += '            </article>\n';
    }
    html += '          </div>\n';
  }
  if (s.cta) html += `          <p class="info-block__cta">${link(s.cta[0], s.cta[1], 'btn btn--orange')}</p>\n`;
  return html + '        </section>\n';
}

function render(p) {
  const [primary, secondary] = p.actions;
  const actions = [
    primary && link(primary[0], primary[1], 'btn btn--orange btn--lg'),
    secondary && link(secondary[0], secondary[1], 'btn btn--navy btn--lg'),
  ].filter(Boolean).join('\n            ');

  return `<!doctype html>
${MARK}
<html lang="fr">
  <head>
    <!-- @include head.html -->
    <title>${esc(p.title)} | Square</title>
    <meta name="description" content="${esc(p.description)}" />${p.robots ? `\n    <meta name="robots" content="${p.robots}" />` : ''}
  </head>
  <body data-page="${p.slug}"${p.active ? ` data-nav-active="${p.active}"` : ''}>
    <!-- @include header.html -->
    <main id="contenu">
      <section class="page-hero page-hero--inner section--dark" aria-labelledby="page-titre">
        <div class="container">
          <a class="btn btn--navy btn--back" href="/"><span aria-hidden="true">←</span> Accueil</a>
          <p class="page-hero__eyebrow">${text(p.eyebrow)}</p>
          <h1 class="page-hero__title" id="page-titre">${p.h1.map(esc).join('<br />')}</h1>
          <p class="page-hero__lead">${text(p.lead)}</p>
          <div class="hero__actions">
            ${actions}
          </div>
        </div>
      </section>
${p.form ? '\n      <!-- @include sections/rappel.html -->\n' : ''}
      <div class="info-body">
        <div class="container">
${p.sections.map(section).join('')}        </div>
      </div>

      <section class="accompagnement" aria-labelledby="accompagnement-titre">
        <div class="container">
          <h2 class="accompagnement__title" id="accompagnement-titre">${esc(p.accTitle || 'Un doute ? Parlons-en.')}</h2>
          <p class="accompagnement__text">Square · <a href="tel:+687270802">+687 27 08 02</a> · <a href="mailto:info@square.nc">info@square.nc</a><br />Lundi–vendredi : 7 h 45–12 h et 13 h–16 h 45 · Nouméa</p>
          <div class="accompagnement__actions">
            <a class="btn btn--orange btn--lg" href="/contact">Nous contacter <span aria-hidden="true">→</span></a>
            <a class="btn btn--navy btn--lg" href="/choisir">Choisir une solution</a>
          </div>
        </div>
      </section>
    </main>
    <!-- @include footer.html -->
  </body>
</html>
`;
}

// Supprime les pages générées qui n'existent plus dans content/pages.js
const slugs = new Set(pages.map((p) => p.slug));
for (const f of readdirSync(root)) {
  if (!f.endsWith('.html') || slugs.has(f.slice(0, -5))) continue;
  if (readFileSync(path.join(root, f), 'utf8').includes(MARK)) unlinkSync(path.join(root, f));
}

for (const p of pages) writeFileSync(path.join(root, `${p.slug}.html`), render(p));
console.log(`${pages.length} pages générées.`);
