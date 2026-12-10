#!/usr/bin/env bash
# Installation / mise à jour du site Square sur Debian 13 — à lancer en root :
#   bash install.sh
# Le site répond ensuite sur http://IP-DE-LA-VM:3000 (à brancher dans Nginx Proxy Manager).
# Relancer le même script plus tard met le site à jour.
set -euo pipefail

REPO="https://github.com/dKessy/Square-site-v1.git"
DIR="/srv/square/site"
PORT="${PORT:-3000}"

[ "$(id -u)" -eq 0 ] || { echo "Lancez ce script en root."; exit 1; }

# Commandes lancées en tant que « square », avec le même PATH que root (pour trouver node et pm2)
as_square() { sudo -u square env PATH="$PATH" HOME=/srv/square "$@"; }

echo "==> Paquets"
apt-get update -qq
apt-get install -y -qq git nodejs npm sudo curl >/dev/null
NODE_MAJOR=$(node -v | sed 's/^v\([0-9]*\).*/\1/')
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "==> Node.js $NODE_MAJOR trop ancien : installation de Node.js 22"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - >/dev/null
  apt-get install -y -qq nodejs >/dev/null
fi
command -v pm2 >/dev/null || npm install -g pm2 --silent

echo "==> Utilisateur « square »"
id square >/dev/null 2>&1 || adduser --system --group --home /srv/square square >/dev/null
# « square » ne peut pas entrer dans /root : on se place dans son dossier
cd /srv/square

echo "==> Code du site"
if [ -d "$DIR/.git" ]; then
  as_square git -C "$DIR" pull --ff-only
else
  as_square git clone -q "$REPO" "$DIR"
fi
# Écoute sur le réseau pour que Nginx Proxy Manager puisse joindre le site
printf 'HOST=0.0.0.0\nPORT=%s\n' "$PORT" | as_square tee "$DIR/.env" >/dev/null

echo "==> Dépendances et construction"
cd "$DIR"
as_square npm ci --silent
as_square npm run build --silent

echo "==> Lancement avec pm2"
if as_square pm2 describe square-site >/dev/null 2>&1; then
  as_square pm2 restart ecosystem.config.cjs --update-env >/dev/null
else
  as_square pm2 start ecosystem.config.cjs >/dev/null
fi
as_square pm2 save >/dev/null
env PATH="$PATH:/usr/bin" pm2 startup systemd -u square --hp /srv/square >/dev/null 2>&1 \
  || echo "   (démarrage automatique non configuré : systemd indisponible)"

sleep 2
if curl -fs -o /dev/null "http://127.0.0.1:$PORT/"; then
  IP=$(hostname -I | awk '{print $1}')
  echo
  echo "✅ Site en ligne : http://$IP:$PORT"
  echo "   Dans Nginx Proxy Manager : Forward Hostname/IP = $IP, Forward Port = $PORT, Scheme = http"
else
  echo "❌ Le site ne répond pas. Journaux : sudo -u square pm2 logs square-site"
  exit 1
fi
