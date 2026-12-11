# Square — site vitrine (V1)

Site de **Square, hébergement cloud calédonien**, intégré depuis la maquette Figma
« Square — Hébergement cloud calédonien » (fichier *Figma basics*).

Outils : **Vite** (développement et build), **Node.js + Express** (serveur de production et API),
**pm2** (maintien du serveur en ligne), **npm**.

> **Version WordPress** : ce dossier `wordpress/` (branche `wordpress`) contient le même site sous forme de thème WordPress, modifiable depuis l'admin. Voir [wordpress/README.md](wordpress/README.md).

## Pages

- **Accueil** (`index.html`) : toutes les sections de la maquette d’accueil. Elles sont écrites dans `partials/sections/`.
- **Pages intérieures** : 25 pages, une par frame « Square / … » du fichier Figma :
  choisir, vm, lxc, micro1g, micro2g, micro4g, site-web, mails, domaines, support, contact, rappel,
  square (à propos), histoire-2022, histoire-2020, histoire-2015, mentions, confidentialite, squarecloud,
  comparatif, work-pro, backup-pro, sur-mesure, simulation, sources.
- **Erreur 404** (`404.html`).

Les adresses sont sans extension (`/lxc`, `/contact`…). Les anciennes adresses de la V1
(`/lxc-vps.html`, `/a-propos.html`) redirigent vers les nouvelles.

### Modifier le texte d’une page intérieure

Tout le texte des pages intérieures est dans **`content/pages.js`**, un seul fichier.
Le script `scripts/build-pages.mjs` en génère les fichiers HTML (`lxc.html`, `vm.html`…). Il est lancé
automatiquement par `npm run dev` et `npm run build`, ou à la main avec `npm run pages`.
Ne modifiez pas les fichiers HTML générés : ils seraient écrasés.

L’en-tête, le pied de page et le bandeau jaune « Un doute ? Parlons-en. » sont communs à toutes les pages
(`partials/header.html`, `partials/footer.html`, `scripts/build-pages.mjs`).

## Installation

Il faut **Node.js 20 ou plus**.

```bash
npm install
```

## Développement

```bash
npm run dev
```

Le site est servi sur http://localhost:5173 avec rechargement automatique.
Le formulaire de rappel fonctionne aussi en développement.

## Production

```bash
npm run build
```

```bash
npm start
```

Le site construit (`dist/`) est servi sur http://localhost:3000 (port modifiable avec la variable `PORT`).

### Avec pm2

pm2 doit être installé sur le serveur (`npm install -g pm2`).

```bash
npm run pm2:start
```

Autres commandes : `npm run pm2:restart` (après une mise à jour), `npm run pm2:stop`, `npm run pm2:logs`.
Pour relancer le site automatiquement au redémarrage de la machine : `pm2 save`, puis `pm2 startup`.

### Sur un serveur (VM Debian + Nginx Proxy Manager)

Voir le guide pas à pas **[deploy/DEPLOIEMENT.md](deploy/DEPLOIEMENT.md)** (Nginx Proxy Manager, ou Nginx classique avec `deploy/nginx-square.conf`).

## Formulaire « Faites-vous rappeler »

Le formulaire envoie les demandes à `POST /api/rappel` (`server/api.js`).
Chaque demande est ajoutée, une par ligne, dans `data/rappels.jsonl` (dossier ignoré par git ;
modifiable avec la variable `DATA_DIR`). Les boutons « Déployer un serveur », « Mails », « Domaines »…
pré-remplissent le sujet de la demande.

## À compléter

- **Textes « maquette / à confirmer »** : la maquette Figma signale beaucoup d’informations non vérifiées (offres MICRO, CWP, mentions légales…). Une fois validées par Square, il suffit de corriger `content/pages.js`.
- **Envoi des demandes par e-mail** : aujourd’hui elles sont enregistrées dans un fichier sur le serveur.

## Structure

```
├── index.html, 404.html
├── *.html               pages intérieures (générées)
├── content/pages.js     texte des pages intérieures
├── scripts/             génération des pages
├── partials/            en-tête, pied de page et sections partagées
├── public/images/       logo, mascotte hotline, carte de la Nouvelle-Calédonie
├── src/main.js          menu mobile, animations d’apparition, formulaire
├── src/styles/main.css  styles (couleurs et tailles relevées dans Figma)
├── server/              serveur Express + API
├── vite.config.js       pages et inclusion des partials
├── deploy/              guide de mise en ligne et configuration Nginx
└── ecosystem.config.cjs configuration pm2
```
