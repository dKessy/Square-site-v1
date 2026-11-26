// API du site : demandes de rappel.
// Utilisée par le serveur de production (server/index.js) et par Vite en développement.
import express from 'express';
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = process.env.DATA_DIR || path.join(root, 'data');
const rappelsFile = path.join(dataDir, 'rappels.jsonl');

const clean = (value, max) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export function createApiRouter() {
  const router = express.Router();
  router.use(express.json({ limit: '10kb' }));

  router.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  router.post('/rappel', async (req, res) => {
    const nom = clean(req.body?.nom, 120);
    const telephone = clean(req.body?.telephone, 30);
    const sujet = clean(req.body?.sujet, 80);
    const errors = {};

    if (nom.length < 2) errors.nom = 'Indiquez votre nom ou celui de votre société.';
    if (!/^\+?[\d\s.-]{6,20}$/.test(telephone)) errors.telephone = 'Indiquez un numéro de téléphone valide.';

    if (Object.keys(errors).length) {
      return res.status(422).json({ ok: false, errors });
    }

    const demande = { date: new Date().toISOString(), nom, telephone, sujet: sujet || null };
    try {
      await mkdir(dataDir, { recursive: true });
      await appendFile(rappelsFile, JSON.stringify(demande) + '\n', 'utf8');
      console.log('[rappel] nouvelle demande', demande.date, sujet || '');
      return res.status(201).json({ ok: true });
    } catch (err) {
      console.error('[rappel] enregistrement impossible', err);
      return res.status(500).json({ ok: false, message: 'Une erreur est survenue. Appelez-nous au 27 08 02.' });
    }
  });

  return router;
}
