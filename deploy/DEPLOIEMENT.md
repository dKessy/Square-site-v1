# Mettre le site Square en ligne sur une VM Debian 13

Principe : le **serveur Node.js** du site tourne sur la VM (port 3000), maintenu en marche par **pm2**.
**Nginx Proxy Manager** reçoit les visiteurs en HTTPS (nom de domaine + certificat) et transmet au site.

```
Internet ──443──▶ Nginx Proxy Manager (domaine + SSL) ──▶ VM Debian :3000  Node.js (pm2)
```

Ressources : 1 vCPU et 1 Go de RAM suffisent (le site consomme environ 40 Mo).

Les commandes de ce guide se lancent en **root**. Celles qui commencent par `sudo -u square` s'exécutent
en tant qu'utilisateur `square`, sous lequel tourne le site (plus sûr que root).

## Installation rapide (une seule commande)

Sur la VM Debian 13, en **root** :

```bash
curl -fsSL https://raw.githubusercontent.com/dKessy/Square-site-v1/main/deploy/install.sh -o install.sh && bash install.sh
```

Le script installe tout (Node.js, pm2, le site), le lance et le relance au démarrage de la VM.
À la fin, il affiche l'adresse à mettre dans Nginx Proxy Manager (`http://IP-DE-LA-VM:3000`).
**Pour mettre le site à jour plus tard, relancez simplement `bash install.sh`.**

Le détail des étapes, si vous préférez les faire à la main, suit ci-dessous.

---

## 1. Paquets à installer

```bash
apt update && apt upgrade -y
apt install -y git nodejs npm sudo ufw
```

Vérifiez la version de Node.js : il faut **20 ou plus** (Debian 13 fournit Node.js 20).

```bash
node -v
```

Si la version est inférieure à 20, installez Node.js 22 depuis NodeSource :

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && apt install -y nodejs
```

Installez pm2 (pour tous les utilisateurs) :

```bash
npm install -g pm2
```

Nginx n'est **pas** nécessaire sur cette VM : c'est Nginx Proxy Manager qui joue ce rôle.

## 2. Utilisateur dédié et code du site

```bash
adduser --system --group --home /srv/square square
```

```bash
sudo -u square git clone https://github.com/dKessy/Square-site-v1.git /srv/square/site
```

Si le dépôt est privé, utilisez une « deploy key » GitHub (clé SSH en lecture seule) et l'adresse
`git@github.com:dKessy/Square-site-v1.git`.

## 3. Réglage : écouter sur le réseau

Par défaut, le site n'écoute qu'en local (127.0.0.1). Nginx Proxy Manager tourne dans Docker
ou sur une autre machine : il faut donc que le site écoute sur le réseau. Créez le fichier `.env` :

```bash
echo "HOST=0.0.0.0" | sudo -u square tee /srv/square/site/.env
```

(Ce fichier reste sur le serveur, il n'est pas envoyé sur GitHub. On peut aussi y mettre `PORT=…`.)

## 4. Installation et lancement

```bash
cd /srv/square/site && sudo -u square npm ci
```

```bash
cd /srv/square/site && sudo -u square npm run pm2:start
```

`pm2:start` construit le site (`dist/`) puis le lance. Vérifiez :

```bash
sudo -u square pm2 status
```

```bash
curl -I http://127.0.0.1:3000
```

Relance automatique au redémarrage de la VM :

```bash
sudo -u square pm2 save
```

```bash
env PATH=$PATH:/usr/bin pm2 startup systemd -u square --hp /srv/square
```

À ce stade, le site est visible depuis votre réseau à l'adresse `http://IP-DE-LA-VM:3000`.

## 5. Pare-feu

Le port 3000 ne doit être ouvert **qu'à Nginx Proxy Manager**, pas à tout Internet.

```bash
ufw allow OpenSSH
```

Remplacez `IP_NPM` par l'adresse IP de la machine qui fait tourner Nginx Proxy Manager :

```bash
ufw allow from IP_NPM to any port 3000 proto tcp
```

```bash
ufw enable
```

Si Nginx Proxy Manager tourne **sur la même VM** dans Docker, autorisez le réseau Docker à la place
(`ufw allow from 172.16.0.0/12 to any port 3000 proto tcp`) et utilisez l'IP de la VM (ou `172.17.0.1`)
comme destination à l'étape suivante.

## 6. Nom de domaine et Nginx Proxy Manager

1. Chez le registraire, faites pointer le domaine (enregistrements **A** `@` et `www`) vers l'IP publique
   de Nginx Proxy Manager. Ses ports 80 et 443 doivent être accessibles depuis Internet.
2. Dans Nginx Proxy Manager : **Hosts → Proxy Hosts → Add Proxy Host**.

| Onglet | Champ | Valeur |
|---|---|---|
| Details | Domain Names | `votre-domaine.nc`, `www.votre-domaine.nc` |
| | Scheme | `http` |
| | Forward Hostname / IP | IP de la VM Debian |
| | Forward Port | `3000` |
| | Block Common Exploits | ✅ |
| | Websockets Support | inutile |
| SSL | SSL Certificate | votre certificat, ou « Request a new SSL Certificate » (Let's Encrypt) |
| | Force SSL | ✅ |
| | HTTP/2 Support | ✅ |
| | HSTS Enabled | ✅ (une fois que le HTTPS fonctionne) |

Enregistrez, puis ouvrez `https://votre-domaine.nc`.

## 7. Mettre à jour le site

Après chaque modification poussée sur GitHub :

```bash
cd /srv/square/site && sudo -u square git pull && sudo -u square npm ci && sudo -u square npm run pm2:restart
```

## Bon à savoir

- **Demandes de rappel** : enregistrées dans `/srv/square/site/data/rappels.jsonl` (une ligne par demande).
- **Journaux du site** : `sudo -u square pm2 logs square-site`
- **Erreur « EACCES / permission denied »** : un fichier a été créé en root. Corrigez avec
  `chown -R square:square /srv/square`.
- **Sans Nginx Proxy Manager** : si vous préférez un Nginx installé directement sur la VM, la configuration
  prête à l'emploi est dans `deploy/nginx-square.conf` (dans ce cas, pas de fichier `.env` : le site reste en local).
