import { defineConfig } from 'vite';
import express from 'express';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApiRouter } from './server/api.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const partialsDir = path.join(root, 'partials');
const pages = ['index', 'lxc-vps', 'support', 'a-propos', '404'];

// Remplace <!-- @include chemin.html --> par le contenu du fichier dans partials/.
// Permet de partager l'en-tête, le pied de page et les sections entre les pages.
function includePartials(html, depth = 0) {
  if (depth > 5) throw new Error('Inclusions trop imbriquées dans partials/');
  return html.replace(/<!--\s*@include\s+([\w./-]+)\s*-->/g, (_m, file) => {
    const full = path.join(partialsDir, file);
    if (!full.startsWith(partialsDir)) throw new Error(`Inclusion interdite : ${file}`);
    return includePartials(readFileSync(full, 'utf8'), depth + 1);
  });
}

function partialsPlugin() {
  return {
    name: 'square-partials',
    transformIndexHtml: { order: 'pre', handler: (html) => includePartials(html) },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(partialsDir)) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  };
}

// En développement, l'API (formulaire de rappel) tourne directement dans Vite.
function apiPlugin() {
  return {
    name: 'square-api',
    configureServer(server) {
      // Une app Express complète (et pas un simple Router) pour avoir res.json(), res.status()…
      const api = express();
      api.use(createApiRouter());
      server.middlewares.use('/api', api);
    },
  };
}

export default defineConfig({
  plugins: [partialsPlugin(), apiPlugin()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, path.join(root, `${p}.html`)])),
    },
  },
});
