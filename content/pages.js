// Contenu des pages intérieures, relevé dans les frames « Square / … » du fichier Figma.
// Après une modification : `npm run pages` (lancé aussi automatiquement par `npm run dev` et `npm run build`).
//
// Liens : 'accueil' → /, un nom de page (ex. 'lxc') → /lxc, une adresse complète (https:, tel:, mailto:) telle quelle.
// Section : { h: titre, p: texte, rows: [[libellé, valeur]], cards: [[titre, texte, lien?, libellé du bouton?]], cta: [lien, libellé] }
// Un « \n » dans un texte devient un retour à la ligne.

const SOURCES = ['sources', 'Sources et conditions'];
const MICRO_NON_DOC = 'Disponibilité de l’offre, partage ou garantie CPU, localisation exacte, distributions proposées, sauvegardes, IPv6, ports entrants, dépassement de trafic, SLA, support, fiscalité, facturation, engagement et procédure de résiliation : Square doit préciser ces conditions. Aucune commande ou réservation n’est effectuée dans ce prototype.';
const SOURCE_FRISE = 'Frise de l’accueil officiel de Square, consultée le 1er décembre 2026. Il s’agit d’un repère historique, pas d’un article d’actualité détaillé : aucune date précise ou citation supplémentaire n’est inventée.';
const HISTOIRE = {
  2022: ['2022', 'L’implantation à Tahiti', 'histoire-2022', 'Lire le repère →'],
  2020: ['2020', 'La gestion des noms de domaine .nc', 'histoire-2020', 'Lire le repère →'],
  2015: ['2015', 'Un deuxième datacenter', 'histoire-2015', 'Lire le repère →'],
};

function micro(name, prix, cpu, ram, ssd, lead) {
  return {
    slug: name.toLowerCase(),
    title: `${name} — configuration VPS LXC`,
    description: `${name} : ${cpu} vCPU, ${ram} Go DDR4, ${ssd} Go SSD. Configuration de référence, conditions à confirmer auprès de Square.`,
    active: 'lxc',
    eyebrow: 'CONFIGURATION DE LA MAQUETTE',
    h1: [name],
    lead,
    actions: [['contact', 'Faire confirmer cette offre →'], SOURCES],
    sections: [
      {
        h: `Configuration ${name} · référence de maquette`,
        rows: [
          ['Prix affiché dans la maquette', `${prix} F CFP par mois — prix actuel et taxes non confirmés.`],
          ['Processeur', `${cpu} vCPU dans la maquette.`],
          ['Mémoire', `${ram} Go DDR4 dans la maquette.`],
          ['Stockage', `${ssd} Go SSD dans la maquette.`],
          ['Système / accès', 'Linux, SSH et root indiqués dans la maquette, à confirmer.'],
          ['Réseau / snapshot', 'IPv4 partagée, 100 Mbit/s, 1 To de trafic et 1 snapshot indiqués, à confirmer.'],
        ],
      },
      { h: 'Ce qui n’est pas encore documenté', p: MICRO_NON_DOC },
      {
        h: 'La suite du parcours',
        cards: [
          ['Vérifier la proposition', `Transmettez la référence ${name} à Square et demandez un devis avec ses conditions.`, `rappel?offre=${name}`, 'Contacter Square →'],
          ['Comparer les configurations', 'Retrouvez les trois configurations et leurs différences de ressources.', 'lxc', 'Retour aux offres →'],
        ],
      },
      {
        h: 'Source et statut',
        p: 'Source de cette configuration : maquette d’accueil fournie. Les pages officielles square.nc consultées le 1er décembre 2026 ne permettent pas de valider ce catalogue.',
        cta: ['sources', 'Voir les sources →'],
      },
    ],
  };
}

function histoire(year, slug, eyebrowTitle, h1, lead, actions, intro, limite, others) {
  return {
    slug,
    title: eyebrowTitle,
    description: lead,
    eyebrow: `LE FIL SQUARE / ${year}`,
    h1,
    lead,
    actions: [actions, SOURCES],
    sections: [
      { h: intro[0], p: intro[1] },
      { h: 'Ce que ce repère permet de dire', p: limite },
      { h: 'Source du repère historique', p: SOURCE_FRISE, cta: ['https://www.square.nc/', 'Voir l’histoire sur square.nc ↗'] },
      { h: 'Continuer dans le fil Square', cards: others.map((y) => HISTOIRE[y]) },
    ],
  };
}

export const pages = [
  {
    slug: 'choisir',
    title: 'Choisir mon offre',
    description: 'Hébergement, messagerie, sauvegarde : choisissez un besoin et explorez les solutions Square.',
    eyebrow: 'UN PROJET, UNE SOLUTION',
    h1: ['Le bon point de départ.', 'Pour votre projet.'],
    lead: 'Hébergement, messagerie, sauvegarde : choisissez un besoin et explorez les informations disponibles.',
    actions: [['lxc', 'Explorer les offres LXC →'], SOURCES],
    sections: [
      {
        h: 'Quel projet souhaitez-vous lancer ?',
        p: 'Les parcours ci-dessous ouvrent chacun une page dédiée. Les offres non vérifiées sont explicitement identifiées.',
        cards: [
          ['Application Linux', 'Explorer les configurations LXC de la maquette et les points à confirmer.', 'lxc', 'Voir le LXC →'],
          ['Site WordPress ou PHP', 'Préparer l’hébergement ou la migration de votre site.', 'site-web', 'Voir les sites web →'],
          ['Machine virtuelle', 'Définir le système et les ressources nécessaires à votre environnement.', 'vm', 'Voir les VM →'],
        ],
      },
      {
        h: 'Les services publiés sur square.nc',
        cards: [
          ['Email Pro', 'Messagerie professionnelle, 3 Go inclus et protection antispam annoncée.', 'mails', 'Découvrir →'],
          ['Work Pro', 'Bureau ou application à distance, avec deux modes de tarification.', 'work-pro', 'Découvrir →'],
          ['Backup Pro', 'Sauvegarde de postes, NAS et serveurs ; 50 Go dans l’offre présentée.', 'backup-pro', 'Découvrir →'],
        ],
      },
      {
        h: 'Un besoin complémentaire ?',
        cards: [
          ['Nom de domaine', 'Demander les conditions d’enregistrement, de transfert ou de renouvellement.', 'domaines', 'Voir les domaines →'],
          ['Projet sur mesure', 'Rassembler vos contraintes et échanger avec Square.', 'sur-mesure', 'Préparer mon projet →'],
          ['Besoin d’aide', 'Retrouver les coordonnées et le portail de support officiel.', 'support', 'Obtenir de l’aide →'],
        ],
      },
    ],
  },
  {
    slug: 'vm',
    title: 'Machines virtuelles',
    description: 'Machine virtuelle ou conteneur LXC : comprenez les différences avant de définir votre configuration avec Square.',
    active: 'vm',
    eyebrow: 'MACHINES VIRTUELLES',
    h1: ['Votre environnement.', 'Vos besoins.'],
    lead: 'Comprenez les différences entre une machine virtuelle et un conteneur avant de définir votre configuration.',
    actions: [['sur-mesure', 'Décrire mon besoin →'], SOURCES],
    sections: [
      { h: 'Ce qu’est une machine virtuelle', p: 'Une machine virtuelle exécute un système d’exploitation dans un environnement virtualisé. Contrairement au conteneur LXC, elle peut disposer de son propre noyau. Le système effectivement disponible dépend du fournisseur et de la configuration.' },
      {
        h: 'Définir votre configuration',
        rows: [
          ['Système', 'Indiquez la distribution Linux ou la version Windows souhaitée ; compatibilité et licences à confirmer.'],
          ['Calcul et mémoire', 'Décrivez vos applications, le nombre d’utilisateurs et les ressources minimales requises.'],
          ['Disques et réseau', 'Précisez le volume utile, la croissance prévue, les besoins d’adresses IP et les flux à autoriser.'],
          ['Exploitation', 'Convenez de la gestion des mises à jour, des sauvegardes et des responsabilités d’administration.'],
        ],
      },
      { h: 'Offre commerciale à confirmer', p: 'Aucun catalogue VM actuel, tarif, SLA, délai de livraison ni licence incluse n’a été retrouvé dans les pages officielles consultées. Cette page ne promet donc ni Windows inclus, ni Docker pris en charge, ni déploiement automatique.', cta: ['sur-mesure', 'Demander une proposition →'] },
      {
        h: 'Comparer les approches',
        cards: [
          ['LXC', 'Un conteneur Linux partage le noyau de l’hôte.', 'lxc', 'Découvrir le LXC →'],
          ['Comparatif technique', 'Comprendre l’isolation, les systèmes et les responsabilités.', 'comparatif', 'Comparer →'],
        ],
      },
    ],
  },
  {
    slug: 'lxc',
    title: 'Hébergement LXC — offres MICRO',
    description: 'Les configurations VPS LXC MICRO1G, MICRO2G et MICRO4G de Square, hébergées en Nouvelle-Calédonie.',
    active: 'lxc',
    eyebrow: 'HÉBERGEMENT LXC',
    h1: ['Les offres de la maquette.', 'En toute transparence.'],
    lead: 'Retrouvez les trois configurations MICRO du premier site. Leur disponibilité et leurs conditions restent à confirmer auprès de Square.',
    actions: [['comparatif', 'Comparer LXC et VM →'], SOURCES],
    sections: [
      {
        h: 'Trois configurations présentes dans la maquette',
        p: 'Ces montants sont reproduits comme références de conception, et non comme prix actuels vérifiés. Régime de taxes, engagement, disponibilité et conditions de vente : à confirmer auprès de Square.',
        cards: [
          ['MICRO1G', '750 F CFP/mois dans la maquette\n1 vCPU · 1 Go DDR4\n10 Go SSD\nOffre non confirmée', 'micro1g', 'Détails MICRO1G →'],
          ['MICRO2G', '1 150 F CFP/mois dans la maquette\n2 vCPU · 2 Go DDR4\n30 Go SSD\nOffre non confirmée', 'micro2g', 'Détails MICRO2G →'],
          ['MICRO4G', '1 650 F CFP/mois dans la maquette\n2 vCPU · 4 Go DDR4\n50 Go SSD\nOffre non confirmée', 'micro4g', 'Détails MICRO4G →'],
        ],
      },
      {
        h: 'Caractéristiques également présentes dans la maquette',
        rows: [
          ['Système et accès', 'Linux, virtualisation LXC, accès SSH et root : à faire confirmer.'],
          ['Réseau', 'IPv4 partagée, port 100 Mbit/s et trafic 1 To : à faire confirmer.'],
          ['Protection', 'Un snapshot annoncé dans la maquette ; rétention, restauration et sauvegarde indépendante non documentées.'],
          ['Administration', 'L’option à +50 % figure dans la maquette mais n’est pas corroborée par les sources officielles consultées.'],
        ],
      },
      { h: 'Avant toute commande', p: 'Demandez un devis daté précisant les ressources, la localisation, les taxes, l’engagement, les conditions de résiliation, l’assistance et les modalités de sauvegarde. Un snapshot ne doit pas être assimilé à une sauvegarde indépendante.', cta: ['contact', 'Faire confirmer les conditions →'] },
    ],
  },
  micro('MICRO1G', '750', 1, 1, 10, 'Le point d’entrée présenté dans votre maquette : 1 vCPU, 1 Go de mémoire et 10 Go SSD. Ce n’est pas une offre commerciale vérifiée.'),
  micro('MICRO2G', '1 150', 2, 2, 30, 'La configuration mise en avant sur l’accueil : 2 vCPU, 2 Go de mémoire et 30 Go SSD. Ce n’est pas une offre commerciale vérifiée.'),
  micro('MICRO4G', '1 650', 2, 4, 50, 'La configuration MICRO à 4 Go de mémoire présentée dans la maquette. Les ressources et conditions sont à confirmer avant toute commande.'),
  {
    slug: 'site-web',
    title: 'Hébergement de sites web',
    description: 'WordPress, PHP, création ou migration : préparez votre projet d’hébergement de site avec Square.',
    active: 'site-web',
    eyebrow: 'SITES WEB',
    h1: ['Votre site.', 'Un hébergement adapté.'],
    lead: 'WordPress, PHP, création ou migration : préparez les éléments nécessaires pour faire chiffrer votre projet.',
    actions: [['sur-mesure', 'Parler de mon site →'], SOURCES],
    sections: [
      {
        h: 'WordPress, PHP ou migration',
        cards: [
          ['Site existant', 'Préparez l’URL, le CMS, sa version, la version PHP, le volume des fichiers et la taille de la base de données.'],
          ['Nouveau site', 'Décrivez les fonctions, le nombre de pages, les langues, l’audience attendue et les besoins de maintenance.'],
          ['Mise en ligne', 'Identifiez le titulaire du domaine, l’accès DNS, le certificat TLS et la gestion des emails.'],
        ],
      },
      { h: 'À propos de l’offre CWP à 550 F', p: 'Le montant de 550 F/mois est présent dans la maquette d’origine, mais aucun catalogue CWP actuel ne l’a confirmé dans les sources consultées. Espace disque, bases de données, domaines inclus, sauvegardes, version PHP, certificat, migration et taxes ne sont pas documentés. Aucun de ces éléments n’est présenté ici comme inclus.', cta: ['sur-mesure', 'Faire chiffrer mon site →'] },
      {
        h: 'Questions à poser avant de migrer',
        rows: [
          ['Disponibilité du service', 'Faire confirmer les versions PHP, les modules, les limites de ressources et les accès d’administration.'],
          ['Continuité et données', 'Convenir d’une sauvegarde, d’une fenêtre de bascule et d’un plan de retour arrière.'],
          ['Nom de domaine et emails', 'Vérifier les enregistrements DNS pour ne pas interrompre la messagerie.'],
        ],
      },
      {
        h: 'Les services associés',
        cards: [
          ['Votre domaine', 'Conditions d’enregistrement ou de transfert à demander.', 'domaines', 'Voir les domaines →'],
          ['Votre messagerie', 'Email Pro est présenté sur le site officiel de Square.', 'mails', 'Voir Email Pro →'],
        ],
      },
    ],
  },
  {
    slug: 'mails',
    title: 'Email Pro — messagerie professionnelle',
    description: 'Email Pro : une adresse professionnelle à votre nom de domaine, webmail et antispam, hébergée en Nouvelle-Calédonie.',
    active: 'mails',
    eyebrow: 'EMAIL PRO',
    h1: ['Votre messagerie.', 'À votre nom.'],
    lead: 'Une adresse professionnelle avec votre nom de domaine, un webmail et un hébergement annoncé en Nouvelle-Calédonie.',
    actions: [['contact', 'Contacter Square →'], SOURCES],
    sections: [
      {
        h: 'L’offre Email Pro publiée',
        cards: [
          ['735 XPF HT / mois', 'À partir de · prix promotionnel affiché\nPrix initial : 980 XPF HT/mois\nRéduction affichée : −25 %\nAucune date de fin publiée.', 'rappel?sujet=Email%20Pro', 'Demander confirmation →'],
          ['3 Go inclus', 'Webmail, protection antispam SpamTitan et partage de contacts et calendriers annoncés.\nPièces jointes jusqu’à 20 Mo.'],
        ],
      },
      {
        h: 'Une messagerie professionnelle',
        rows: [
          ['Votre nom de domaine', 'Adresses au nom de votre entreprise. Un domaine détenu chez un autre fournisseur est accepté selon la page officielle.'],
          ['Vos appareils', 'Accès depuis ordinateur, smartphone ou tablette ; utilisation du logiciel de messagerie habituel annoncée.'],
          ['Hébergement et support', 'Hébergement annoncé en Nouvelle-Calédonie et support situé à Nouméa.'],
          ['Évolution', 'Espace supplémentaire sur demande. Nombre de boîtes souscriptibles annoncé sans limite, mais pas de boîtes illimitées incluses dans le prix.'],
        ],
      },
      { h: 'Questions avant de souscrire', p: 'Faites préciser l’unité de facturation du prix affiché, le nombre de boîtes incluses, le coût du domaine, les protocoles, la migration, les sauvegardes, l’espace supplémentaire, l’engagement et les conditions de résiliation. Ces éléments ne sont pas tous détaillés publiquement.' },
      { h: 'Source officielle', p: 'Informations relevées sur la page Email Pro de Square le 1er décembre 2026. La promotion et ses conditions sont à reconfirmer.', cta: ['https://www.square.nc/mail-pro/', 'Consulter Email Pro sur square.nc ↗'] },
    ],
  },
  {
    slug: 'domaines',
    title: 'Noms de domaine',
    description: 'Enregistrement, transfert ou configuration de votre nom de domaine, dont les .nc, avec Square.',
    active: 'domaines',
    eyebrow: 'NOMS DE DOMAINE',
    h1: ['Votre nom.', 'Votre présence en ligne.'],
    lead: 'Enregistrement, transfert ou configuration : faites vérifier votre besoin et les conditions applicables par Square.',
    actions: [['rappel?sujet=Domaines', 'Demander une vérification →'], SOURCES],
    sections: [
      {
        h: 'Un besoin, trois démarches',
        cards: [
          ['Enregistrer', 'Transmettez le nom souhaité et l’extension. La disponibilité doit être vérifiée au moment de la demande.'],
          ['Transférer', 'Identifiez le titulaire et le prestataire actuel ; demandez la procédure et les conditions du transfert.'],
          ['Configurer', 'Préparez les enregistrements DNS nécessaires pour le site, la messagerie et les autres services.'],
        ],
      },
      { h: 'Ce qui est publié', p: 'La frise officielle indique qu’en 2020 l’OPT confie à Square la gestion des noms de domaine en .nc. Email Pro permet l’utilisation du domaine de votre entreprise, y compris lorsqu’il provient d’un autre fournisseur.', cta: ['histoire-2020', 'Lire le repère historique →'] },
      {
        h: 'Disponibilité et conditions à faire vérifier',
        rows: [
          ['Tarifs', 'Aucun tarif actuel d’enregistrement, de renouvellement ou de transfert retrouvé dans les sources consultées.'],
          ['Éligibilité et pièces', 'Faire confirmer les conditions du registre et les justificatifs applicables à l’extension demandée.'],
          ['Titulaire et accès', 'Préciser le titulaire légal, le contact administratif et la gestion des accès DNS.'],
          ['Renouvellement', 'Faire préciser la durée, la facturation, le renouvellement, l’expiration et les modalités de transfert.'],
        ],
      },
      { h: 'Aucune recherche de disponibilité simulée', p: 'Ce prototype n’interroge aucun registre et n’affiche aucun résultat de disponibilité inventé. Demandez une vérification réelle à Square.', cta: ['rappel?sujet=Domaines', 'Faire vérifier mon domaine →'] },
    ],
  },
  {
    slug: 'support',
    title: 'Support technique',
    description: 'Contactez le support Square par téléphone, email ou portail client. Une équipe locale à Nouméa.',
    active: 'support',
    eyebrow: 'ASSISTANCE',
    h1: ['Un vrai échange.', 'Un interlocuteur local.'],
    lead: 'Retrouvez les coordonnées et le portail de support publiés par Square. Aucun délai d’intervention non confirmé n’est annoncé ici.',
    actions: [['squarecloud', 'Accéder au portail →'], SOURCES],
    sections: [
      {
        h: 'Choisir le bon canal',
        cards: [
          ['Téléphone', '+687 27 08 02\nLundi–vendredi : 7 h 45–12 h\net 13 h–16 h 45 (horaires publiés).', 'tel:+687270802', 'Appeler →'],
          ['Email', 'info@square.nc\nDécrivez le service concerné et les symptômes, sans communiquer de mot de passe.', 'mailto:info@square.nc', 'Écrire à Square →'],
          ['Portail client', 'Le lien officiel « Espace Client » ouvre un portail de support avec connexion et récupération de mot de passe.', 'squarecloud', 'Accéder au portail →'],
        ],
      },
      {
        h: 'Préparer votre demande',
        rows: [
          ['Identifier', 'Nom de l’entreprise, coordonnées de retour et service concerné.'],
          ['Décrire', 'Message d’erreur exact, contexte, date et heure, impact et utilisateurs affectés.'],
          ['Documenter', 'Captures expurgées de données sensibles et étapes de reproduction, si disponibles.'],
          ['Protéger', 'Ne transmettez pas de mot de passe, de clé privée ou de code de double authentification.'],
        ],
      },
      { h: 'Périmètre et délais', p: 'Le site annonce un accompagnement technique, notamment avec Work Pro et Email Pro. Aucun service autonome de support 24 h/24, délai garanti de réponse ou SLA chiffré n’a été retrouvé dans les sources consultées. Vérifiez les engagements de votre contrat.' },
      { h: 'Contact officiel', cta: ['https://www.square.nc/contact/', 'Ouvrir la page Contact ↗'] },
    ],
  },
  {
    slug: 'contact',
    title: 'Nous contacter',
    description: 'Coordonnées de Square à Nouméa : téléphone, email, adresse et horaires.',
    eyebrow: 'CONTACT',
    h1: ['Parlons de', 'votre projet.'],
    lead: 'Une question sur une offre, une demande de devis ou un besoin d’assistance : voici les moyens de contacter Square.',
    actions: [['tel:+687270802', 'Appeler le 27 08 02 →'], SOURCES],
    sections: [
      {
        h: 'Retrouvez Square à Nouméa',
        rows: [
          ['Téléphone', '+687 27 08 02'],
          ['Email', 'info@square.nc'],
          ['Adresse', '5 rue du Maréchal Leclerc, Quartier Latin, Nouméa'],
          ['Horaires publiés', 'Du lundi au vendredi : 7 h 45–12 h et 13 h–16 h 45.'],
        ],
      },
      {
        h: 'Exemple de formulaire · démonstration',
        p: 'Le formulaire officiel comporte Nom & Prénom, E-mail et Message, tous obligatoires. L’exemple ci-dessous est fictif et non modifiable ; aucun envoi n’est effectué.',
        rows: [
          ['Nom & Prénom *', 'Camille Exemple — donnée fictive'],
          ['E-mail *', 'camille@example.com — adresse de démonstration'],
          ['Message *', 'Bonjour, je souhaite obtenir un devis et confirmer les conditions d’hébergement de mon projet.'],
        ],
        cta: ['simulation', 'Tester le parcours de validation →'],
      },
      {
        h: 'Envoyer une vraie demande',
        p: 'Utilisez le formulaire sur le site officiel ou votre messagerie. Aucun traitement, délai de rappel ou prise en charge automatique n’est promis par ce prototype.',
        cards: [
          ['Formulaire officiel', 'Saisissez vos coordonnées sur le site de Square.', 'https://www.square.nc/contact/', 'Ouvrir le formulaire ↗'],
          ['Par email', 'Votre logiciel de messagerie prend le relais.', 'mailto:info@square.nc', 'Écrire à info@square.nc →'],
        ],
      },
      { h: 'Vos données', p: 'La politique publiée comporte des rubriques non renseignées sur le formulaire commercial. Demandez à Square les précisions nécessaires sur les finalités, la conservation et l’exercice de vos droits.', cta: ['confidentialite', 'Lire les informations de confidentialité →'] },
    ],
  },
  {
    slug: 'rappel',
    title: 'Être rappelé',
    description: 'Laissez votre nom et votre numéro : un technico-commercial Square vous rappelle.',
    eyebrow: 'DEMANDE DE RAPPEL',
    h1: ['Faisons le point.', 'De vive voix.'],
    // Le site a un vrai formulaire de rappel (POST /api/rappel) : le texte « démonstration » de la maquette est adapté.
    lead: 'Laissez votre nom et votre numéro : un technico-commercial vous rappelle. Vous pouvez aussi utiliser les coordonnées officielles de Square.',
    actions: [['#rappel', 'Remplir le formulaire →'], ['contact', 'Voir les coordonnées']],
    form: true,
    sections: [
      {
        h: 'Pour une demande réelle',
        cards: [
          ['Appelez Square', '+687 27 08 02\nLundi–vendredi : 7 h 45–12 h et 13 h–16 h 45.', 'tel:+687270802', 'Appeler →'],
          ['Contactez l’équipe', 'Le formulaire officiel demande votre nom, votre email et votre message.', 'https://www.square.nc/contact/', 'Contacter Square ↗'],
        ],
      },
      { h: 'Traitement des coordonnées', p: 'Le nom, le numéro et le sujet saisis servent uniquement à vous rappeler. Le responsable du site doit encore préciser la finalité, la base légale, les destinataires, la conservation et les droits applicables.', cta: ['confidentialite', 'Confidentialité →'] },
    ],
  },
  {
    slug: 'square',
    title: 'À propos de Square',
    description: 'Square, le cloud calédonien depuis 1999 : travail à distance, sauvegarde et messagerie pour les entreprises de Nouvelle-Calédonie.',
    eyebrow: 'SQUARE DEPUIS 1999',
    h1: ['Le cloud calédonien.', 'Carrément proche.'],
    lead: 'Square présente des solutions informatiques pour les entreprises calédoniennes : travail à distance, sauvegarde et messagerie professionnelle.',
    actions: [['work-pro', 'Découvrir Work Pro →'], SOURCES],
    sections: [
      { h: 'Une entreprise implantée en Nouvelle-Calédonie', p: 'Le site officiel indique que Square a été fondée en 1999 par Grégory Beghain. L’entreprise accompagne les entreprises calédoniennes avec des solutions de travail à distance, de sauvegarde et de messagerie. Son adresse publiée est le 5 rue du Maréchal Leclerc, au Quartier Latin à Nouméa.' },
      {
        h: 'Les solutions présentées aujourd’hui',
        cards: [
          ['Work Pro', 'Un bureau ou une application accessible à distance.', 'work-pro', 'Découvrir →'],
          ['Backup Pro', 'Une sauvegarde de proximité pour postes, NAS et serveurs.', 'backup-pro', 'Découvrir →'],
          ['Email Pro', 'Une messagerie professionnelle avec votre domaine.', 'mails', 'Découvrir →'],
        ],
      },
      {
        h: 'Quelques repères publiés',
        cards: [
          ['2022 · Tahiti', 'Une implantation dans le Pacifique.', 'histoire-2022', 'Lire le repère →'],
          ['2020 · Domaines .nc', 'Une étape annoncée avec l’OPT.', 'histoire-2020', 'Lire le repère →'],
          ['2015 · Infrastructure', 'Création d’un deuxième datacenter.', 'histoire-2015', 'Lire le repère →'],
        ],
      },
      { h: 'Des informations à replacer dans leur contexte', p: 'Ces éléments reprennent les déclarations du site officiel. Ils ne prouvent ni une certification, ni un engagement de disponibilité, ni une conformité réglementaire. La date du premier datacenter est incohérente entre deux pages officielles : elle n’est pas reprise ici.', cta: ['sources', 'Sources et limites →'] },
    ],
  },
  histoire(2022, 'histoire-2022', '2022 · Implantation à Tahiti', ['Une présence', 'à Tahiti.'],
    'En 2022, Square indique s’implanter à Tahiti. Un repère de son histoire publié sur son site officiel.',
    ['square', 'Découvrir Square →'],
    ['L’implantation à Tahiti', 'La frise historique de square.nc indique que Square s’implante à Tahiti en 2022.'],
    'Aucune adresse d’établissement, équipe, infrastructure locale, offre tarifée ou modalité de support propre à Tahiti n’est documentée par ce seul repère. Contactez Square pour préciser votre besoin dans cette zone.',
    [2020, 2015]),
  histoire(2020, 'histoire-2020', '2020 · Domaines .nc', ['Les domaines .nc.', 'Un repère local.'],
    'En 2020, l’OPT confie à Square la gestion des noms de domaine en .nc, selon la frise historique officielle.',
    ['domaines', 'Parler de mon domaine →'],
    ['La gestion des noms de domaine .nc', 'La frise historique de square.nc indique qu’en 2020 l’OPT confie à Square la gestion des noms de domaine en .nc.'],
    'Cette mention historique ne précise pas les conditions actuelles d’éligibilité, les tarifs, les durées, les procédures de transfert ou les conditions de renouvellement. Elle ne garantit pas la disponibilité d’un nom.',
    [2022, 2015]),
  histoire(2015, 'histoire-2015', '2015 · Deuxième datacenter', ['Un deuxième', 'datacenter.'],
    'En 2015, Square indique créer un deuxième datacenter pour renforcer la sécurité des données de ses clients.',
    ['backup-pro', 'Découvrir Backup Pro →'],
    ['Un deuxième datacenter', 'La frise historique de square.nc indique la création d’un deuxième datacenter en 2015 afin de renforcer la sécurité des données clients.'],
    'Ce repère ne détaille ni les certifications, ni le niveau de redondance, ni le SLA ou les mesures de sécurité. La page Backup Pro décrit séparément un stockage dans deux proxicenter® en Nouvelle-Calédonie.',
    [2022, 2020]),
  {
    slug: 'mentions',
    title: 'Mentions légales',
    description: 'Mentions légales du site Square.',
    robots: 'noindex',
    eyebrow: 'INFORMATIONS LÉGALES',
    h1: ['Des informations', 'à compléter par Square.'],
    lead: 'La page officielle « Mentions légales » consultée ne contient pas de texte juridique propre. Les données absentes doivent être fournies et validées par Square avant publication.',
    actions: [['https://www.square.nc/mentions-legales/', 'Consulter la page officielle ↗'], SOURCES],
    sections: [
      { h: 'Statut de cette page', p: 'Lors de la consultation du 1er décembre 2026, la page officielle « Mentions légales » ne contient pas de texte juridique propre, au-delà de l’en-tête et du pied de page. Cette maquette signale cette absence ; elle ne constitue pas des mentions légales complètes.' },
      {
        h: 'Coordonnées effectivement publiées',
        rows: [
          ['Nom utilisé sur le site', 'Square'],
          ['Adresse de contact', '5 rue du Maréchal Leclerc, Quartier Latin, Nouméa'],
          ['Téléphone', '+687 27 08 02'],
          ['Email', 'info@square.nc'],
        ],
      },
      { h: 'Informations à fournir et valider par l’éditeur', p: 'Identité juridique complète, forme sociale, siège, immatriculation, capital le cas échéant, responsable de publication, identité et coordonnées de l’hébergeur et autres informations imposées par le droit applicable. Ces données ne sont pas déduites du logo, du nom commercial ou de l’adresse de contact.' },
      { h: 'Pas de conditions commerciales inventées', p: 'Aucun texte de conditions générales, de vente, d’utilisation, de remboursement ou de résiliation n’est créé à partir d’hypothèses. Pour contractualiser, demandez les documents applicables à Square.', cta: ['contact', 'Demander les informations légales →'] },
      { h: 'Source officielle à consulter', cta: ['https://www.square.nc/mentions-legales/', 'Ouvrir les mentions légales de Square ↗'] },
    ],
  },
  {
    slug: 'confidentialite',
    title: 'Confidentialité',
    description: 'Synthèse de la politique de confidentialité publiée par Square.',
    eyebrow: 'DONNÉES PERSONNELLES',
    h1: ['Comprendre les', 'informations publiées.'],
    lead: 'Synthèse de la politique publiée sur square.nc. Certaines rubriques sont incomplètes ; cette page ne constitue pas une validation de conformité.',
    actions: [['https://www.square.nc/politique-de-confidentialite/', 'Lire la politique officielle ↗'], SOURCES],
    sections: [
      { h: 'Portée de cette synthèse', p: 'La politique publiée identifie le site https://www.square.nc. Le texte comporte des clauses de type WordPress et plusieurs rubriques non renseignées. La synthèse ci-dessous ne remplace pas le texte officiel et n’affirme pas que tous les traitements sont décrits.' },
      {
        h: 'Données et services mentionnés',
        rows: [
          ['Commentaires', 'Données du formulaire, adresse IP et agent utilisateur du navigateur pour aider à détecter les commentaires indésirables.'],
          ['Gravatar', 'Transmission possible d’une chaîne anonymisée (hash de l’email) à Gravatar ; photo de profil rendue publique après validation du commentaire.'],
          ['Médias', 'Avertissement sur les métadonnées GPS EXIF des images, qui peuvent être extraites par les visiteurs.'],
          ['Contenus intégrés', 'Les sites tiers peuvent collecter des données, utiliser des cookies et suivre les interactions avec leurs contenus intégrés.'],
        ],
      },
      {
        h: 'Durées de cookies indiquées dans le texte',
        rows: [
          ['Commentaires', 'Cookies de nom, email et site : 1 an lorsque leur enregistrement est choisi.'],
          ['Test de connexion', 'Cookie temporaire supprimé à la fermeture du navigateur.'],
          ['Connexion', 'Cookies de connexion : 2 jours ; option « Se souvenir de moi » : 2 semaines.'],
          ['Préférences d’écran', '1 an.'],
          ['Édition / publication', 'Cookie contenant l’identifiant de publication : 1 jour.'],
        ],
      },
      { h: 'Conservation, accès et droits annoncés', p: 'Les commentaires et leurs métadonnées peuvent être conservés indéfiniment. Les utilisateurs enregistrés peuvent consulter, modifier ou supprimer les informations de leur profil, sauf leur identifiant ; les gestionnaires peuvent aussi y accéder. Le texte annonce la possibilité de demander un export ou une suppression des données, sous réserve des obligations administratives, légales ou de sécurité. Les commentaires peuvent être vérifiés par un service automatisé antispam.' },
      { h: 'Rubriques sans précision propre', p: 'Formulaires commerciaux, statistiques et audience, utilisation et transmission des données, contact pour les droits, mesures de protection, procédures en cas de fuite, données reçues de tiers, profilage et obligations sectorielles : les rubriques correspondantes ne fournissent pas d’explications complètes. Aucun délai de réponse, contact dédié ou durée de conservation du formulaire commercial n’est précisé.' },
      {
        h: 'Exercer vos droits ou demander des précisions',
        p: 'Le contact général publié est info@square.nc ; aucun contact spécialisé n’a été trouvé.',
        cards: [
          ['Texte officiel', 'Consulter la politique complète telle que publiée.', 'https://www.square.nc/politique-de-confidentialite/', 'Lire la politique ↗'],
          ['Politique Gravatar', 'Lien externe mentionné dans le texte publié.', 'https://automattic.com/privacy/', 'Ouvrir Automattic ↗'],
          ['Question à Square', 'Demander des précisions sur un traitement.', 'contact', 'Contacter Square →'],
        ],
      },
    ],
  },
  {
    slug: 'squarecloud',
    title: 'Espace client',
    description: 'Accédez au portail de support client de Square.',
    active: 'squarecloud',
    eyebrow: 'ESPACE CLIENT ET SUPPORT',
    h1: ['Le bon accès.', 'En toute sécurité.'],
    lead: 'Le lien client actuellement publié par Square mène à son portail de support. Aucune console nommée SQUARECLOUD n’a été identifiée dans les sources consultées.',
    actions: [['https://help.square.nc/support/login', 'Ouvrir le portail officiel ↗'], SOURCES],
    sections: [
      { h: 'Le portail actuellement lié par Square', p: 'La navigation officielle « Espace Client » renvoie vers help.square.nc/support/login. Le portail propose une connexion au support, la mémorisation de session, une réinitialisation de mot de passe et une connexion agent. Il s’ouvre sur son propre domaine ; aucune page authentifiée n’est reproduite ici.', cta: ['https://help.square.nc/support/login', 'Accéder au support officiel ↗'] },
      {
        h: 'Vous avez déjà un accès ?',
        cards: [
          ['Se connecter', 'Utilisez vos identifiants uniquement sur le portail officiel. Aucun mot de passe n’est demandé sur ce site.', 'https://help.square.nc/support/login', 'Ouvrir la connexion ↗'],
          ['Mot de passe oublié', 'Utilisez le lien de réinitialisation directement sur la page de connexion officielle. Aucun email de réinitialisation n’est envoyé ici.', 'https://help.square.nc/support/login', 'Aller au portail ↗'],
          ['Pas encore d’accès', 'Contactez Square pour connaître les modalités applicables à votre compte.', 'contact', 'Contacter Square →'],
        ],
      },
      { h: 'À propos du libellé SQUARECLOUD', p: 'Le libellé de la maquette d’accueil est conservé comme entrée de parcours. Il ne permet pas d’affirmer l’existence d’une console de déploiement, de facturation ou de gestion de serveurs. Le portail de support est le seul accès client identifié dans les pages officielles consultées.' },
      { h: 'Sécurité', p: 'Vérifiez le domaine et la connexion sécurisée avant de saisir des identifiants. Ne transmettez aucun mot de passe par formulaire de contact ou email.' },
    ],
  },
  {
    slug: 'comparatif',
    title: 'Comparer LXC et VM',
    description: 'LXC ou machine virtuelle : les différences techniques pour bien choisir votre hébergement.',
    active: 'vm',
    eyebrow: 'BIEN CHOISIR',
    h1: ['LXC ou VM ?', 'Comprendre avant de choisir.'],
    lead: 'Des différences techniques générales pour préparer votre échange. La disponibilité des systèmes et des ressources dépend de l’offre confirmée par Square.',
    actions: [['sur-mesure', 'Décrire mon besoin →'], SOURCES],
    sections: [
      {
        h: 'Deux modes de virtualisation',
        rows: [
          ['Isolation', 'LXC : isolation au niveau du système Linux. VM : environnement matériel virtualisé et système invité.'],
          ['Noyau', 'LXC : noyau Linux partagé avec l’hôte. VM : noyau du système invité.'],
          ['Systèmes', 'LXC : environnements Linux compatibles avec l’hôte. VM : systèmes compatibles avec l’hyperviseur et les licences.'],
          ['Ressources', 'Les limites CPU, RAM, disque et réseau dépendent de l’offre ; elles ne sont pas déduites de la technologie seule.'],
          ['Sécurité et maintenance', 'Répartir les responsabilités entre fournisseur et client, quelle que soit la technologie.'],
          ['Sauvegarde', 'Vérifier la portée, la fréquence, la rétention et les tests de restauration ; un snapshot seul n’est pas une garantie de reprise.'],
        ],
      },
      {
        h: 'Choisir selon le besoin, pas une promesse',
        p: 'Les délais de démarrage, les performances et la compatibilité applicative dépendent du contexte. Aucune mesure de performance, disponibilité garantie ou compatibilité Windows de l’offre Square n’est établie par ce comparatif.',
        cards: [
          ['Explorer le LXC', 'Consulter les configurations présentes dans la maquette.', 'lxc', 'Offres LXC →'],
          ['Préparer une VM', 'Décrire les ressources et le système nécessaires.', 'vm', 'Machines virtuelles →'],
        ],
      },
      { h: 'Faire valider votre architecture', p: 'Transmettez vos contraintes de sécurité, de licences, de disponibilité et de reprise à Square pour une proposition adaptée.', cta: ['sur-mesure', 'Parler de mon architecture →'] },
    ],
  },
  {
    slug: 'work-pro',
    title: 'Work Pro — bureau à distance',
    description: 'Work Pro : accédez à vos logiciels et données par Internet, par poste ou par application, hébergés en Nouvelle-Calédonie.',
    eyebrow: 'BUREAU À DISTANCE',
    h1: ['Votre bureau.', 'Là où vous travaillez.'],
    lead: 'Accédez à vos logiciels et données par Internet. Square annonce une compatibilité Windows, Linux, Mac OS, iOS et Android.',
    actions: [['rappel?sujet=Work%20Pro', 'Demander une proposition →'], SOURCES],
    sections: [
      {
        h: 'Deux façons de travailler à distance',
        cards: [
          ['Par poste', 'À partir de 7 875 XPF HT/mois\nPrix initial : 10 500 XPF HT/mois\nPromotion affichée : −25 %\n30 Go de stockage annoncés.', 'rappel?sujet=Work%20Pro%20par%20poste', 'Demander un devis →'],
          ['Par application', 'À partir de 9 375 XPF HT/mois\nPrix initial : 12 500 XPF HT/mois\nPromotion affichée : −25 %\nUtilisateurs illimités annoncés.', 'rappel?sujet=Work%20Pro%20par%20application', 'Demander un devis →'],
        ],
      },
      {
        h: 'Fonctions annoncées',
        rows: [
          ['Par poste', 'Données stockées en NC, sauvegardes incrémentielles, restauration en un clic, VPN/chiffrement, support, licence Microsoft et partage de fichiers.'],
          ['Par application', 'Application hébergée en NC, sauvegardes incrémentielles, VPN/chiffrement, support technique et licence Microsoft.'],
          ['Continuité', 'Sauvegarde quotidienne dans deux proxicenter® à Nouméa et surveillance quotidienne annoncées.'],
          ['Accès', 'Compatibilité annoncée avec Windows, Linux, Mac OS, iOS et Android.'],
        ],
      },
      { h: 'Conditions publiées et limites', p: 'Frais de mise en place offerts et mise à disposition en 48 heures annoncés. Essai gratuit proposé, sans durée publiée. L’offre par poste est présentée sans engagement ; le site indique l’absence de prélèvement le mois suivant la demande d’arrêt. Les versions/licences exactes, ressources CPU/RAM, SLA et conditions de l’offre par application sont à faire confirmer.' },
      { h: 'Vérifier la proposition avant de souscrire', p: 'Les promotions n’ont pas d’échéance publiée dans la page consultée. Vérifiez les prix, les frais et le périmètre de licence auprès de Square.', cta: ['https://www.square.nc/work-pro/', 'Consulter Work Pro sur square.nc ↗'] },
    ],
  },
  {
    slug: 'backup-pro',
    title: 'Backup Pro — sauvegarde professionnelle',
    description: 'Backup Pro : sauvegarde de postes, NAS et serveurs dans deux proxicenter® en Nouvelle-Calédonie.',
    eyebrow: 'SAUVEGARDE PROFESSIONNELLE',
    h1: ['Vos données.', 'Une sauvegarde de proximité.'],
    lead: 'Une solution de sauvegarde annoncée dans deux proxicenter® en Nouvelle-Calédonie, avec supervision quotidienne.',
    actions: [['contact', 'Contacter Square →'], SOURCES],
    sections: [
      {
        h: 'L’offre publiée',
        cards: [
          ['50 Go · 2 100 XPF HT/mois', 'À partir de · promotion affichée −50 %\nPrix initial : 4 200 XPF HT/mois\nAucune date de fin publiée.', 'rappel?sujet=Backup%20Pro', 'Demander confirmation →'],
          ['Essai de 30 jours', 'Le site annonce un essai gratuit de 30 jours et une offre sans engagement. Les conditions exactes sont à confirmer.', 'rappel?sujet=Essai%20Backup%20Pro', 'Parler à Square →'],
        ],
      },
      {
        h: 'Fonctionnalités annoncées',
        rows: [
          ['Supports', 'Sauvegarde de postes, NAS et serveurs ; compatibilité Linux et Windows annoncée.'],
          ['Transfert', 'Chiffrement avant transfert, sauvegarde par blocs et incrémentielle.'],
          ['Stockage', 'Deux proxicenter® géographiquement éloignés et interconnectés en Nouvelle-Calédonie.'],
          ['Restauration', 'Restauration d’un fichier ou d’une sauvegarde complète en un clic annoncée.'],
          ['Versions', 'Conservation des versions pendant au moins 30 jours et supervision quotidienne.'],
        ],
      },
      { h: 'Conditions et points à préciser', p: 'L’offre est annoncée flexible et ajustable. Le site indique l’absence de prélèvement le mois suivant une demande d’arrêt. Tarifs de capacité supplémentaire, volumes réellement protégeables, modalités de restauration, temps de reprise et SLA : à faire préciser. Une réponse FAQ officielle sur la confidentialité est tronquée ; aucun complément n’est inventé ici.' },
      { h: 'Source officielle', cta: ['https://www.square.nc/backup-pro/', 'Consulter Backup Pro sur square.nc ↗'] },
    ],
  },
  {
    slug: 'sur-mesure',
    title: 'Votre projet sur mesure',
    description: 'Préparez votre brief pour obtenir de Square une proposition d’hébergement adaptée.',
    eyebrow: 'VOTRE PROJET',
    h1: ['Partons de vos besoins.', 'Pas d’hypothèses.'],
    lead: 'Rassemblez les éléments utiles pour obtenir une proposition adaptée, avec des ressources et des conditions confirmées par Square.',
    actions: [['rappel?sujet=Projet%20sur%20mesure', 'Préparer ma demande →'], SOURCES],
    sections: [
      {
        h: 'Le brief utile à votre devis',
        rows: [
          ['Votre activité', 'Type de projet, utilisateurs, localisation, interlocuteur et objectifs.'],
          ['Votre environnement', 'Applications, versions, systèmes, dépendances, licences et prestataires actuels.'],
          ['Vos ressources', 'CPU, RAM, stockage, trafic, adresses IP et évolution prévisible.'],
          ['Vos données', 'Sensibilité, localisation souhaitée, accès, sauvegarde, rétention et exigences de reprise.'],
          ['Votre calendrier', 'Date cible, contraintes de migration, budget indicatif et fenêtre d’intervention.'],
        ],
      },
      { h: 'Obtenir des engagements clairs', p: 'Demandez un devis avec prix et taxes, frais de mise en service, ressources, licences, engagement, résiliation, disponibilité, assistance, sauvegardes et responsabilités. Aucun devis automatique ou montant estimé n’est généré ici.', cta: ['rappel?sujet=Devis%20sur%20mesure', 'Contacter Square pour un devis →'] },
      {
        h: 'Explorer les services publiés',
        cards: [
          ['Work Pro', 'Bureau et applications à distance.', 'work-pro', 'Découvrir →'],
          ['Backup Pro', 'Sauvegarde professionnelle de proximité.', 'backup-pro', 'Découvrir →'],
          ['Email Pro', 'Messagerie professionnelle à votre nom.', 'mails', 'Découvrir →'],
        ],
      },
    ],
  },
  {
    slug: 'simulation',
    title: 'Démonstration du formulaire',
    description: 'Fin du parcours de démonstration : aucune demande n’est envoyée.',
    robots: 'noindex',
    eyebrow: 'DÉMONSTRATION / AUCUN ENVOI',
    h1: ['Votre parcours est testé.', 'Aucune demande n’est envoyée.'],
    lead: 'Les champs et validations illustrent uniquement le parcours. Aucun compte n’est créé, aucun serveur n’est déployé et aucune donnée n’est transmise.',
    actions: [['https://www.square.nc/contact/', 'Contacter réellement Square →'], SOURCES],
    accTitle: 'Continuer la visite',
    sections: [
      { h: 'Démonstration terminée · pas de confirmation d’envoi', p: 'Ce message confirme seulement la navigation dans la démonstration. Il ne constitue ni une demande reçue par Square, ni un devis, ni une commande, ni une réservation de rappel. Aucun paiement n’est demandé.' },
      {
        h: 'Pour contacter Square réellement',
        cards: [
          ['Sur le site officiel', 'Ouvrez le formulaire Contact et saisissez votre demande.', 'https://www.square.nc/contact/', 'Ouvrir le formulaire ↗'],
          ['Par téléphone', '+687 27 08 02\nLundi–vendredi : 7 h 45–12 h et 13 h–16 h 45.', 'tel:+687270802', 'Appeler →'],
          ['Par email', 'Utilisez votre logiciel de messagerie et indiquez le service concerné.', 'mailto:info@square.nc', 'Écrire à Square →'],
        ],
      },
      {
        h: 'Reprendre le parcours',
        cards: [
          ['Demande de contact', 'Revoir l’exemple de demande.', 'contact', 'Retour au contact →'],
          ['Demande de rappel', 'Revoir le parcours de rappel.', 'rappel', 'Retour au rappel →'],
          ['Les solutions', 'Continuer à découvrir les pages du site.', 'choisir', 'Choisir une solution →'],
        ],
      },
    ],
  },
  {
    slug: 'sources',
    title: 'Sources et informations à confirmer',
    description: 'Les sources officielles utilisées pour ce site et les informations qui restent à confirmer par Square.',
    eyebrow: 'TRANSPARENCE ÉDITORIALE',
    h1: ['Ce qui est vérifié.', 'Ce qui reste à confirmer.'],
    lead: 'Sources officielles consultées le 1er décembre 2026. Les textes commerciaux peuvent évoluer ; faites confirmer les conditions avant tout engagement.',
    actions: [['https://www.square.nc/', 'Ouvrir square.nc ↗']],
    sections: [
      {
        h: 'Sources officielles utilisées',
        rows: [
          ['Accueil et histoire', 'https://www.square.nc/'],
          ['Work Pro', 'https://www.square.nc/work-pro/'],
          ['Backup Pro', 'https://www.square.nc/backup-pro/'],
          ['Email Pro', 'https://www.square.nc/mail-pro/'],
          ['Coordonnées et horaires', 'https://www.square.nc/contact/'],
          ['Support client', 'https://help.square.nc/support/login'],
          ['Mentions légales', 'https://www.square.nc/mentions-legales/'],
          ['Confidentialité', 'https://www.square.nc/politique-de-confidentialite/'],
        ],
      },
      { h: 'Ce qui est corroboré par ces pages', p: 'L’existence des présentations Work Pro, Backup Pro et Email Pro ; leurs caractéristiques et prix publiés ; les coordonnées et horaires de contact ; le portail de support ; les repères historiques de 2015, 2020 et 2022. Ce sont des déclarations du site officiel, non une vérification indépendante des services.' },
      { h: 'Ce qui provient uniquement de la maquette', p: 'Les offres MICRO1G, MICRO2G, MICRO4G, le prix CWP à 550 F/mois, leurs ressources et conditions, l’option d’administration à +50 %, le parcours de rappel et le libellé SQUARECLOUD ne sont pas validés par les pages officielles consultées. Les pages concernées le signalent explicitement.' },
      {
        h: 'Lacunes et incohérences à faire confirmer',
        rows: [
          ['Tarifs et disponibilité', 'Aucune échéance publiée pour les promotions Work Pro, Backup Pro et Email Pro. Catalogue VM/LXC/CWP actuel non retrouvé.'],
          ['Documents légaux', 'Mentions légales sans texte propre ; politique de confidentialité partiellement renseignée.'],
          ['Histoire', 'La date du premier datacenter diverge entre l’accueil et la page Contact. Elle n’est pas utilisée dans les nouvelles pages.'],
          ['Actualités', 'Les trois cartes historiques ne sont pas présentées comme des articles complets inexistants.'],
          ['À propos', 'La page officielle /a-propos/ contient des éléments génériques non fiables ; ils ne sont pas repris.'],
        ],
      },
      { h: 'Ce site, concrètement', p: 'Les onglets, cartes et boutons relient les pages ou ouvrent une source externe explicite. Seul le formulaire « Être rappelé » transmet une demande ; les autres exemples de formulaires sont des démonstrations, sans paiement, création de compte ni déploiement. Les conditions commerciales et juridiques doivent être validées par Square avant publication.', cta: ['contact', 'Demander les précisions à Square →'] },
    ],
  },
];
