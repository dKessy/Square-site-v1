// Configuration pm2 — `npm run pm2:start` construit le site puis lance ce processus.
// Réglages propres au serveur : fichier .env à côté de ce fichier (non versionné), par exemple
//   HOST=0.0.0.0
//   PORT=3000
const fs = require('node:fs');
const path = require('node:path');

const local = {};
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m) local[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

module.exports = {
  apps: [
    {
      name: 'square-site',
      script: 'server/index.js',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        // Par défaut : écoute uniquement en local (Nginx sur la même machine).
        // Avec Nginx Proxy Manager (Docker ou autre machine) : HOST=0.0.0.0 dans .env
        HOST: '127.0.0.1',
        ...local,
      },
    },
  ],
};
