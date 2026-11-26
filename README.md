# Square — site vitrine (V1)

Site de **Square, hébergement cloud calédonien**, intégré depuis la maquette Figma
« Square — Hébergement cloud calédonien » (fichier *Figma basics*).

Outils : **Vite** (développement et build), **Node.js + Express** (serveur de production et API),
**pm2** (maintien du serveur en ligne), **npm**.

## Pages

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Toutes les sections de la maquette, dans l’ordre |
| VPS LXC et VPS complet | `lxc-vps.html` | Offres MICRO1G / 2G / 4G, comparatif LXC ou VPS, solutions, rappel |
| Support technique | `support.html` | Support humain, engagements, formulaire de rappel |
| À propos | `a-propos.html` | Le cloud calédonien, engagements, le fil Square, rappel |
| Erreur 404 | `404.html` | Page introuvable |

Les sections sont écrites **une seule fois** dans `partials/sections/` et réutilisées sur
plusieurs pages grâce à la balise `<!-- @include sections/offres.html -->`.
L’en-tête et le pied de page sont dans `partials/header.html` et `partials/footer.html`.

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

## Formulaire « Faites-vous rappeler »

Le formulaire envoie les demandes à `POST /api/rappel` (`server/api.js`).
Chaque demande est ajoutée, une par ligne, dans `data/rappels.jsonl` (dossier ignoré par git ;
modifiable avec la variable `DATA_DIR`). Les boutons « Déployer un serveur », « Mails », « Domaines »…
pré-remplissent le sujet de la demande.

## À compléter

- **Adresse de SQUARECLOUD** (espace client) : à renseigner dans `src/main.js` (`SQUARECLOUD_URL`).
  En attendant, le lien ouvre le formulaire de rappel.
- **Mentions légales** et **politique de confidentialité** : pages à créer (liens du pied de page).
- **VM, Mails, Domaines, offre CWP** : la maquette n’a pas de contenu dédié. Ces liens mènent pour l’instant
  au comparatif ou au formulaire de rappel avec le bon sujet.
- **Envoi des demandes par e-mail** : aujourd’hui elles sont enregistrées dans un fichier sur le serveur.

## Structure

```
├── index.html, lxc-vps.html, support.html, a-propos.html, 404.html
├── partials/            en-tête, pied de page et sections partagées
├── public/images/       logo, mascotte hotline, carte de la Nouvelle-Calédonie
├── src/main.js          menu mobile, animations d’apparition, formulaire
├── src/styles/main.css  styles (couleurs et tailles relevées dans Figma)
├── server/              serveur Express + API
├── vite.config.js       pages et inclusion des partials
└── ecosystem.config.cjs configuration pm2
```
