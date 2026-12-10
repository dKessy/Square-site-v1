# Mettre le site Square en ligne sur une VM Debian 13

Principe : **Nginx** reçoit les visiteurs en HTTPS et transmet au **serveur Node.js** du site,
qui tourne en local (127.0.0.1:3000) et que **pm2** maintient en marche.

```
Internet ──443──▶ Nginx (certificat SSL) ──▶ 127.0.0.1:3000  Node.js (pm2)
```

Ressources : 1 vCPU et 1 Go de RAM suffisent (le site consomme environ 40 Mo).

---

## 1. Paquets à installer

Connecté en root (ou avec `sudo`) :

```bash
apt update && apt upgrade -y
apt install -y git nodejs npm nginx ufw
```

Vérifiez la version de Node.js : il faut **20 ou plus** (Debian 13 fournit Node.js 20).

```bash
node -v
```

Si la version est inférieure à 20, installez Node.js 22 depuis NodeSource :

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && apt install -y nodejs
```

Installez pm2 :

```bash
npm install -g pm2
```

## 2. Pare-feu

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
```

Le port 3000 n'est **pas** ouvert : seul Nginx y accède, en local.

## 3. Utilisateur dédié et code du site

Le site tourne avec un utilisateur sans droits d'administration :

```bash
adduser --system --group --home /srv/square square
```

```bash
sudo -u square git clone https://github.com/dKessy/Square-site-v1.git /srv/square/site
```

Si le dépôt est privé, utilisez une « deploy key » GitHub (clé SSH en lecture seule) et l'adresse
`git@github.com:dKessy/Square-site-v1.git`.

## 4. Installation et lancement

```bash
cd /srv/square/site
```

```bash
sudo -u square npm ci
```

```bash
sudo -u square npm run pm2:start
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

## 5. Nom de domaine

Chez le registraire, créez deux enregistrements DNS vers l'adresse IP publique de la VM :

| Type | Nom | Valeur |
|---|---|---|
| A | `@` (votre-domaine.nc) | IP de la VM |
| A | `www` | IP de la VM |

Ajoutez des enregistrements AAAA si la VM a une IPv6. La propagation peut prendre de quelques minutes à quelques heures.

## 6. Nginx

Le fichier `deploy/nginx-square.conf` est prêt. Copiez-le, puis remplacez **`exemple.nc`** par votre domaine
et les deux chemins `ssl_certificate` / `ssl_certificate_key` par ceux de votre certificat :

```bash
cp /srv/square/site/deploy/nginx-square.conf /etc/nginx/sites-available/square
```

```bash
nano /etc/nginx/sites-available/square
```

```bash
ln -s /etc/nginx/sites-available/square /etc/nginx/sites-enabled/square
```

```bash
rm -f /etc/nginx/sites-enabled/default
```

```bash
nginx -t && systemctl reload nginx
```

Le certificat doit couvrir le domaine **et** `www` (sinon, retirez le bloc « www → domaine principal »).
Si vous utilisez Let's Encrypt avec certbot, les chemins sont
`/etc/letsencrypt/live/votre-domaine/fullchain.pem` et `privkey.pem`.

## 7. Mettre à jour le site

Après chaque modification poussée sur GitHub :

```bash
cd /srv/square/site && sudo -u square git pull && sudo -u square npm ci && sudo -u square npm run pm2:restart
```

## Bon à savoir

- **Demandes de rappel** : enregistrées dans `/srv/square/site/data/rappels.jsonl` (une ligne par demande).
- **Journaux du site** : `sudo -u square pm2 logs square-site`
- **Journaux Nginx** : `/var/log/nginx/access.log` et `error.log`
- **Port ou adresse** : modifiables dans `ecosystem.config.cjs` (`PORT`, `HOST`). Si vous changez le port,
  changez aussi `proxy_pass` dans la configuration Nginx.
