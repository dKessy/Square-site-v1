// Serveur de production : sert le site construit (dist/) et l'API.
// Lancement : `npm start`, ou avec pm2 : `npm run pm2:start`.
import express from 'express';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createApiRouter } from './api.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '0.0.0.0';

if (!existsSync(path.join(distDir, 'index.html'))) {
  console.error('Le dossier dist/ est introuvable. Lancez d’abord `npm run build`.');
  process.exit(1);
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);

app.use('/api', createApiRouter());

// Anciennes adresses de la V1
const redirects = { '/lxc-vps.html': '/lxc', '/a-propos.html': '/square', '/support.html': '/support' };
app.get(Object.keys(redirects), (req, res) => res.redirect(301, redirects[req.path]));

// Fichiers versionnés par Vite : cache long. Pages HTML : toujours revalidées.
app.use('/assets', express.static(path.join(distDir, 'assets'), { immutable: true, maxAge: '1y' }));
app.use(express.static(distDir, { extensions: ['html'], maxAge: '1h', setHeaders: (res, file) => {
  if (file.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
} }));

app.use((_req, res) => {
  res.status(404).sendFile(path.join(distDir, '404.html'));
});

app.listen(port, host, () => {
  console.log(`Square — site en ligne sur http://${host === '0.0.0.0' ? 'localhost' : host}:${port}`);
});
