// Configuration pm2 — `npm run pm2:start` construit le site puis lance ce processus.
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
      },
    },
  ],
};
