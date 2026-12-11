# Site Square — version WordPress

Le même site (design Figma, 26 pages, formulaire de rappel), mais **modifiable depuis l'admin WordPress**.

- `square/` : le thème WordPress « Square ». À l'activation, il crée automatiquement les pages,
  le menu et la page d'accueil.
- `docker-compose.yml` : WordPress + base de données MariaDB, prêts à lancer.

---

## Installation sur la VM Debian 13

### 1. Installer Docker (en root)

```bash
apt update && apt install -y git docker.io docker-compose
```

Vérifiez que la commande suivante répond (sinon, installez Docker avec `curl -fsSL https://get.docker.com | sh`) :

```bash
docker compose version
```

### 2. Récupérer le site (branche `wordpress`)

```bash
git clone -b wordpress https://github.com/dKessy/Square-site-v1.git /srv/square-wp
```

```bash
cd /srv/square-wp/wordpress
```

### 3. Choisir les mots de passe de la base de données

```bash
cp .env.example .env
```

```bash
nano .env
```

Remplacez les deux mots de passe par des mots de passe longs et différents (vous n'aurez pas à les retenir).
`WP_PORT` est le port du site sur la VM (8080 par défaut).

### 4. Lancer WordPress

```bash
docker compose up -d
```

Le site démarre automatiquement avec la VM (`restart: unless-stopped`).

### 5. Assistant WordPress

Ouvrez **`http://IP-DE-LA-VM:8080`** dans votre navigateur :

1. Langue : **Français**.
2. Titre du site : *Square*, puis **votre identifiant et votre mot de passe administrateur**
   (évitez l'identifiant « admin »).
3. Connectez-vous.

### 6. Activer le thème Square

Dans l'admin : **Apparence → Thèmes → Square → Activer**.

C'est tout : les 26 pages, le menu et la page d'accueil sont créés. Le site est en ligne sur `http://IP-DE-LA-VM:8080`.

### 7. Nom de domaine (Nginx Proxy Manager)

1. Dans Nginx Proxy Manager, créez un **Proxy Host** : votre domaine → `http`, IP de la VM, port `8080`,
   avec votre certificat SSL et **Force SSL**.
2. Dans WordPress : **Réglages → Général**, remplacez les deux adresses (`http://IP-DE-LA-VM:8080`)
   par **`https://votre-domaine.nc`**, puis enregistrez. Reconnectez-vous ensuite sur `https://votre-domaine.nc/wp-admin`.

---

## Utiliser l'admin (`/wp-admin`)

| Je veux… | Où |
|---|---|
| Modifier le texte d'une page | **Pages** → la page → cliquer dans le texte |
| Changer un bouton (texte, lien, couleur) | cliquer sur le bouton ; couleur : panneau de droite → **Styles** → Orange ou Bleu nuit |
| Modifier le menu | **Apparence → Menus** |
| Lire les demandes de rappel | menu **Demandes de rappel** (une copie est aussi envoyée par e-mail à l'adresse de l'admin) |
| Ajouter une actualité | **Articles → Ajouter** |
| Modifier la description pour Google | dans la page : panneau de droite → **Extrait** |

La **page d'accueil** est faite de blocs « HTML personnalisé » (une section par bloc, pour garder le design
exact) : on peut y modifier les textes, mais en faisant attention aux balises. Les **autres pages** sont faites de blocs
classiques (titres, paragraphes, boutons) : elles se modifient comme un document.

Le formulaire « Être rappelé » s'insère dans n'importe quelle page avec le bloc **Code court** : `[square_rappel]`.

## Mettre à jour le thème

Après une modification du thème poussée sur GitHub :

```bash
cd /srv/square-wp && git pull
```

Le thème est relié directement au dossier `wordpress/square` : rien d'autre à faire.
Les **pages déjà créées ne sont jamais écrasées** : vos modifications faites dans l'admin sont conservées.

## Sauvegarde

Les données (base de données, images envoyées, extensions) sont dans les volumes Docker `wordpress_db` et
`wordpress_wordpress`. Une extension comme *UpdraftPlus* permet aussi des sauvegardes depuis l'admin.

## Sécurité

- Faites les **mises à jour** proposées dans l'admin (WordPress, extensions).
- Mot de passe fort + double authentification (extension *Two Factor*).
- Dans Nginx Proxy Manager, une **Access List** peut réserver `/wp-admin` à votre adresse IP.

## Pour les développeurs

Le thème est construit à partir du site (branche `main`) : textes dans `content/pages.js`, styles dans
`src/styles/main.css` (+ `wordpress/square/assets/css/wordpress.css`). Après une modification :

```bash
npm install && npm run wordpress
```
