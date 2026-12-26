/* ============================================================
   DONNÉES DU PORTFOLIO : c'est LE fichier à modifier pour alimenter le site.
   Le portfolio se complète tout au long de la formation :
   - ajoutez un bloc dans « projets » à chaque nouvelle réalisation ;
   - indiquez dans « competences » les identifiants du bloc 1 couverts (ex. "1.5") ;
   - passez le statut d'un projet de "a-venir" à "en-cours" ou "realise" pour ouvrir sa fiche.
   Dans les textes, **mot** met le mot en gras.
   ============================================================ */

window.SITE = {

  /* ---------- Identité (accueil) ---------- */
  identite: {
    prenom: "Pedro",
    nom: "Kangila Kiala",
    titre: "Étudiant en informatique, systèmes et réseaux",
    formation: "1re année de BTS SIO, option SISR",
    formationDetail: "BTS Services informatiques aux organisations, option Solutions d'infrastructure, systèmes et réseaux",
    etablissement: "CNED de Poitiers",
    photo: "assets/img/photo.jpg",
    cv: "assets/docs/CV_Pedro_Kangila_Kiala.pdf",
    cvApercu: "assets/img/cv-apercu.png"
  },

  /* Mention affichée dans la section Réalisations et sur chaque fiche */
  mentionIA: "Descriptifs rédigés par Claude (IA). Informations renseignées par Pedro Kangila Kiala.",

  /* ---------- Profil ---------- */
  profil: {
    paragraphes: [
      "Je m'appelle Pedro Kangila Kiala. Depuis 2026 je prépare le BTS SIO option SISR avec le CNED de Poitiers. C'est une formation à distance : il faut savoir s'organiser seul, et c'est une habitude que je suis en train de prendre.",
      "Avant l'informatique, il y a eu la relation client. J'ai décroché en 2026 le titre de conseiller relation client à distance, puis j'ai fait un stage de réceptionniste dans un hôtel. On y apprend vite à comprendre ce que veut vraiment la personne en face de soi, et je compte bien m'en servir quand je ferai du support.",
      "Ce qui m'a décidé pour l'informatique, c'est d'avoir assemblé mon propre ordinateur. Comprendre pièce par pièce comment tout fonctionne m'a plu tout de suite. En ce moment je m'exerce sur un serveur Debian, sur GLPI pour l'inventaire et les tickets, et sur un site WordPress hébergé dans une machine virtuelle Azure. Je vise le métier de technicien systèmes et réseaux, et je cherche un stage pour voir ce métier de l'intérieur."
    ],
    metiers: ["Technicien systèmes et réseaux", "Technicien support (helpdesk)", "Administrateur systèmes et réseaux, plus tard"],
    stage: {
      titre: "Je cherche un stage",
      texte: "Entre **mai et août 2027**, pendant **4 à 5 semaines**, dans le domaine des **systèmes et réseaux**. Si votre structure accueille des stagiaires, écrivez-moi."
    },
    langues: [
      { nom: "Portugais", niveau: "C2" },
      { nom: "Anglais", niveau: "A2+" },
      { nom: "Espagnol", niveau: "A2" }
    ],
    qualites: [
      { nom: "Sens du service", preuve: "stage de réceptionniste" },
      { nom: "Communication", preuve: "titre de conseiller relation client à distance" },
      { nom: "Autonomie", preuve: "BTS suivi à distance" },
      { nom: "Esprit d'équipe", preuve: "basket" },
      { nom: "Persévérance", preuve: "piano" }
    ],
    interets: ["Lecture", "Piano", "Basket"]
  },

  /* ---------- Parcours de formation (du plus récent au plus ancien) ---------- */
  parcours: [
    {
      periode: "2026-2027", type: "formation", enCours: true,
      titre: "BTS SIO (Services informatiques aux organisations), option SISR (Solutions d'infrastructure, systèmes et réseaux), 1re année",
      lieu: "CNED de Poitiers, formation à distance",
      statut: "En cours", categorie: "Formation actuelle",
      detail: "L'option SISR apprend à installer, configurer, sécuriser et dépanner les systèmes et les réseaux d'une organisation, et à aider ses utilisateurs. Je suis la première année à distance."
    },
    {
      periode: "Mai-juin 2026", type: "experience",
      titre: "Stage de réceptionniste",
      lieu: "Hôtel Ibis Styles",
      statut: "Stage", categorie: "Expérience",
      detail: "Accueil des clients et traitement de leurs demandes."
    },
    {
      periode: "2026", type: "certification",
      titre: "Titre professionnel Conseiller relation client à distance (CRCD), niveau 4",
      lieu: "Objectif Emploi Ouest",
      statut: "Titre obtenu en 2026", categorie: "Certification",
      detail: "Formation de mars à juillet 2026 : relation client à distance, écoute, traitement des réclamations et argumentation."
    },
    {
      periode: "2023", type: "diplome",
      titre: "Baccalauréat technologique",
      lieu: "Lycée ITAS",
      statut: "Diplôme obtenu en 2023", categorie: "Diplôme",
      detail: "Cursus suivi de 2020 à 2023."
    }
  ],

  /* ---------- Parcours de professionnalisation ---------- */
  professionnalisation: [
    {
      quand: "2026",
      titre: "Relation client à distance",
      pourquoi: "Le titre CRCD et le stage d'accueil m'ont appris à écouter une demande avant d'y répondre, ce qui sert directement dans le support aux utilisateurs."
    },
    {
      quand: "2026-2027",
      titre: "BTS SIO option SISR, 1re année",
      pourquoi: "J'ai choisi SISR parce que je veux installer, configurer et dépanner des systèmes et des réseaux. Les projets de cette année (GLPI, WordPress sur Azure, ce portfolio) travaillent les compétences du bloc 1."
    },
    {
      quand: "À venir",
      titre: "Atelier de professionnalisation 2",
      pourquoi: "Ma première réalisation professionnelle du BTS, qui viendra compléter les projets scolaires."
    },
    {
      quand: "Mai-août 2027",
      titre: "Stage de 4 à 5 semaines en systèmes et réseaux",
      pourquoi: "Intervenir auprès d'utilisateurs, diagnostiquer des incidents et voir comment une équipe informatique travaille au quotidien."
    }
  ],

  /* ---------- Technologies (tuiles) ----------
     icone = logo de marque (assets/js/icons.js) ; ui = pictogramme générique (common.js) ; mono = lettres.   */
  technos: {
    win11:      { nom: "Windows 11", ui: "monitor", couleur: "#2f6fb0" },
    winserver:  { nom: "Windows Server", ui: "server", couleur: "#2f6fb0" },
    debian:     { nom: "Debian", icone: "debian", couleur: "#A81D33" },
    ubuntu:     { nom: "Ubuntu", icone: "ubuntu", couleur: "#E95420" },
    cisco:      { nom: "Cisco IOS", icone: "cisco", couleur: "#049fd9" },
    ad:         { nom: "Active Directory", court: "Active Directory", ui: "annuaire", couleur: "#2f6fb0" },
    impression: { nom: "Services d'impression", court: "Impression", ui: "imprimante", couleur: "#c0504d" },
    sauvegarde: { nom: "Sauvegarde", ui: "sauvegarde", couleur: "#d49a2a" },
    ssh:        { nom: "SSH", ui: "terminal", couleur: "#44546a" },
    apache:     { nom: "Apache HTTP Server", court: "Apache", icone: "apache", couleur: "#7C297D" },
    mariadb:    { nom: "MariaDB", icone: "mariadb", couleur: "#003545" },
    php:        { nom: "PHP", icone: "php", couleur: "#777BB4" },
    glpi:       { nom: "GLPI", mono: "GLPI", couleur: "#2F7D8C" },
    ocs:        { nom: "OCS Inventory", court: "OCS Inventory", ui: "inventaire", couleur: "#6b3a7d" },
    virtualbox: { nom: "VirtualBox", icone: "virtualbox", couleur: "#183A61" },
    powershell: { nom: "PowerShell", ui: "terminal", couleur: "#2f6fb0" },
    azure:      { nom: "Machine virtuelle Azure", court: "Azure", ui: "nuage", couleur: "#0078D4" },
    git:        { nom: "Git", icone: "git", couleur: "#F03C2E" },
    github:     { nom: "GitHub", icone: "github", couleur: "#181717" },
    msproject:  { nom: "Microsoft Project", court: "MS Project", ui: "planning", couleur: "#31752F" },
    wordpress:  { nom: "WordPress", icone: "wordpress", couleur: "#21759B" },
    html:       { nom: "HTML", icone: "html5", couleur: "#E34F26" },
    css:        { nom: "CSS", mono: "CSS", couleur: "#1572B6" },
    js:         { nom: "JavaScript", icone: "javascript", couleur: "#B59B00" },
    csharp:     { nom: "C# (Visual Studio)", court: "C#", mono: "C#", couleur: "#68217A" }
  },

  /* ---------- Compétences techniques ---------- */
  competencesTechniques: [
    { categorie: "Systèmes d'exploitation", items: ["win11", "winserver", "debian", "ubuntu"] },
    { categorie: "Réseaux et infrastructures", items: ["cisco", "ad", "impression", "sauvegarde", "ssh"] },
    { categorie: "Services et administration", items: ["apache", "mariadb", "php", "glpi", "ocs"] },
    { categorie: "Outils et virtualisation", items: ["virtualbox", "powershell", "azure", "git", "github"] },
    { categorie: "Gestion de projet et web", items: ["msproject", "wordpress", "html", "css", "csharp"] }
  ],

  /* ---------- Référentiel du bloc 1 (sert aux fiches de réalisation) ---------- */
  bloc1: [
    { domaine: "Gérer le patrimoine informatique", items: [
      { id: "1.1", libelle: "Recenser et identifier les ressources numériques" },
      { id: "1.2", libelle: "Exploiter des référentiels, normes et standards adoptés par le prestataire informatique" },
      { id: "1.3", libelle: "Mettre en place et vérifier les niveaux d'habilitation associés à un service" },
      { id: "1.4", libelle: "Vérifier les conditions de la continuité d'un service informatique" },
      { id: "1.5", libelle: "Gérer des sauvegardes" },
      { id: "1.6", libelle: "Vérifier le respect des règles d'utilisation des ressources numériques" }
    ]},
    { domaine: "Répondre aux incidents et aux demandes d'assistance et d'évolution", items: [
      { id: "2.1", libelle: "Collecter, suivre et orienter des demandes" },
      { id: "2.2", libelle: "Traiter des demandes concernant les services réseau et système, applicatifs" },
      { id: "2.3", libelle: "Traiter des demandes concernant les applications" }
    ]},
    { domaine: "Développer la présence en ligne de l'organisation", items: [
      { id: "3.1", libelle: "Participer à la valorisation de l'image de l'organisation sur les médias numériques, en tenant compte du cadre juridique et des enjeux économiques" },
      { id: "3.2", libelle: "Référencer les services en ligne de l'organisation et mesurer leur visibilité" },
      { id: "3.3", libelle: "Participer à l'évolution d'un site Web exploitant les données de l'organisation" }
    ]},
    { domaine: "Travailler en mode projet", items: [
      { id: "4.1", libelle: "Analyser les objectifs et les modalités d'organisation d'un projet" },
      { id: "4.2", libelle: "Planifier les activités" },
      { id: "4.3", libelle: "Évaluer les indicateurs de suivi d'un projet et analyser les écarts" }
    ]},
    { domaine: "Mettre à disposition des utilisateurs un service informatique", items: [
      { id: "5.1", libelle: "Réaliser les tests d'intégration et d'acceptation d'un service" },
      { id: "5.2", libelle: "Déployer un service" },
      { id: "5.3", libelle: "Accompagner les utilisateurs dans la mise en place d'un service" }
    ]},
    { domaine: "Organiser son développement professionnel", items: [
      { id: "6.1", libelle: "Mettre en place son environnement d'apprentissage personnel" },
      { id: "6.2", libelle: "Mettre en œuvre des outils et stratégies de veille informationnelle" },
      { id: "6.3", libelle: "Gérer son identité professionnelle, développer son projet professionnel" }
    ]}
  ],

  /* ---------- Réalisations ----------
     categorie : "scolaire" | "professionnel"
     statut    : "en-cours" | "realise" | "a-venir"   (« a-venir » : vignette sans fiche détaillée)
     competences : identifiants du bloc 1 couverts (ex. "1.1")
     liens     : github / documentation (PDF) / production, "" tant qu'il n'existe pas
     miniature : image facultative ; sinon une vignette est générée à partir des technologies   */
  projets: [
    {
      id: "glpi-debian",
      titre: "Gérer le parc informatique avec GLPI sur Debian",
      categorie: "scolaire", statut: "en-cours", periode: "2026-2027",
      resume: "Installation de **GLPI** sur un serveur **Debian** pour inventorier le matériel et suivre les demandes des utilisateurs avec des tickets.",
      technos: ["debian", "apache", "mariadb", "php", "glpi"],
      couleur: "#2f5576",
      cadre: "Projet de première année du BTS SIO option SISR, sur un serveur de test. Le scénario : une petite organisation veut savoir de quoi son parc est fait et ne plus perdre les demandes de ses utilisateurs.",
      objectifs: [
        "Installer un serveur Debian avec Apache, MariaDB et PHP",
        "Installer et configurer GLPI",
        "Recenser les postes, périphériques et logiciels dans l'inventaire",
        "Collecter, suivre et orienter les demandes grâce aux tickets"
      ],
      demarche: [
        "Préparer le serveur Debian : installation, mises à jour, accès à distance en SSH",
        "Installer Apache, MariaDB et PHP, puis créer la base de données de GLPI",
        "Installer GLPI et le configurer : entités, utilisateurs, profils",
        "Remplir l'inventaire : ordinateurs, périphériques, logiciels",
        "Créer des tickets de test et suivre leur traitement, de l'attribution à la clôture",
        "Rédiger la documentation avec des captures d'écran"
      ],
      schema: [
        { titre: "Poste utilisateur", sous: "navigateur web" },
        { titre: "Serveur Debian", sous: "Apache + PHP" },
        { titre: "GLPI", sous: "inventaire et tickets" },
        { titre: "MariaDB", sous: "base de données" }
      ],
      competences: ["1.1", "2.1", "5.2"],
      liens: { github: "", documentation: "", production: "" }
    },
    {
      id: "wordpress-azure",
      titre: "Mettre un site WordPress en ligne sur une machine virtuelle Azure",
      categorie: "scolaire", statut: "en-cours", periode: "2026-2027",
      resume: "Création d'un site **WordPress** hébergé sur une **machine virtuelle Azure**, avec les règles du **RGPD** et un travail sur le **référencement**.",
      technos: ["wordpress", "azure", "php"],
      couleur: "#1c5d8a",
      cadre: "Projet de première année du BTS SIO option SISR. Le scénario : mettre en ligne le site d'une organisation en respectant ses obligations légales et en le rendant visible sur les moteurs de recherche.",
      objectifs: [
        "Créer et configurer une machine virtuelle sur Azure",
        "Installer et configurer WordPress",
        "Rendre le site conforme au RGPD : mentions légales, politique de confidentialité, cookies, données collectées",
        "Améliorer le référencement et mesurer la visibilité du site"
      ],
      demarche: [
        "Créer la machine virtuelle Azure et ouvrir les accès nécessaires",
        "Installer WordPress et les composants dont il a besoin",
        "Configurer le site : thème, pages, contenus",
        "Appliquer les règles du RGPD : mentions légales, cookies, données collectées",
        "Optimiser le référencement : titres, descriptions, structure des pages",
        "Mesurer la visibilité du site et documenter le projet"
      ],
      schema: [
        { titre: "Visiteur", sous: "navigateur web" },
        { titre: "Machine virtuelle Azure", sous: "hébergement" },
        { titre: "Serveur web", sous: "et base de données" },
        { titre: "Site WordPress", sous: "RGPD et référencement" }
      ],
      competences: ["3.1", "3.2", "5.2"],
      liens: { github: "", documentation: "", production: "" }
    },
    {
      id: "portfolio",
      titre: "Construire mon identité professionnelle : ce portfolio",
      categorie: "scolaire", statut: "en-cours", periode: "2026-2027",
      resume: "Un portfolio en **HTML, CSS et JavaScript**, publié avec **GitHub Pages** et complété tout au long de la formation.",
      technos: ["html", "css", "js", "git", "github"],
      couleur: "#16243a",
      miniature: "assets/img/miniature-portfolio.png",
      cadre: "Réalisation demandée dans le BTS SIO : un portfolio en ligne qui présente le parcours, les compétences et les réalisations, et qui s'enrichit pendant les deux années de formation.",
      objectifs: [
        "Présenter le profil, le parcours et les compétences techniques",
        "Rassembler les réalisations et indiquer les compétences du référentiel qu'elles couvrent",
        "Publier le site gratuitement avec GitHub Pages",
        "Permettre de prendre contact grâce à un formulaire"
      ],
      demarche: [
        "Lire les attentes du guide de réalisation du portfolio",
        "Organiser le site : accueil, profil, parcours, compétences, réalisations, contact",
        "Coder les pages en HTML, CSS et JavaScript",
        "Versionner le code avec Git et le publier sur GitHub Pages",
        "Ajouter chaque nouvelle réalisation au fil de l'année"
      ],
      schema: [
        { titre: "Fichiers du site", sous: "HTML, CSS, JavaScript" },
        { titre: "Dépôt GitHub", sous: "versionnage avec Git" },
        { titre: "GitHub Pages", sous: "hébergement gratuit" },
        { titre: "Visiteur", sous: "navigateur web" }
      ],
      competences: ["6.3"],
      liens: { github: "", documentation: "", production: "" }
    },
    {
      id: "incidents-ad",
      titre: "Répondre aux incidents et aux demandes d'évolution",
      categorie: "scolaire", statut: "a-venir", periode: "2026-2027", vignette: "Windows 11, Ubuntu et Active Directory",
      resume: "Sujet envisagé : des postes **Windows 11** et **Ubuntu** dans **VirtualBox**, rattachés à un annuaire **Active Directory**, avec des pannes simulées à diagnostiquer.",
      technos: ["win11", "ubuntu", "ad", "virtualbox"],
      couleur: "#1f3350",
      competences: []
    },
    {
      id: "sauvegarde-droits",
      titre: "Gérer les sauvegardes et les droits d'accès",
      categorie: "scolaire", statut: "a-venir", periode: "2026-2027", vignette: "Windows Server",
      resume: "Sujet envisagé : un serveur **Windows Server** avec des partages de fichiers, des droits par groupe d'utilisateurs et une **sauvegarde** planifiée.",
      technos: ["winserver", "ad", "sauvegarde"],
      couleur: "#2b4467",
      competences: []
    },
    {
      id: "reseau-cisco",
      titre: "Installer un petit réseau d'entreprise",
      categorie: "scolaire", statut: "a-venir", periode: "2027", vignette: "Cisco IOS",
      resume: "Sujet envisagé : configuration de commutateurs et d'un routeur **Cisco IOS** pour relier plusieurs réseaux locaux.",
      technos: ["cisco"],
      couleur: "#243b5a",
      competences: []
    },
    {
      id: "powershell",
      titre: "Automatiser des tâches d'administration",
      categorie: "scolaire", statut: "a-venir", periode: "2027", vignette: "PowerShell",
      resume: "Sujet envisagé : des scripts **PowerShell** pour créer des comptes utilisateurs et lancer des tâches de maintenance.",
      technos: ["powershell", "ad"],
      couleur: "#1a2f4a",
      competences: []
    },
    {
      id: "atelier-2",
      titre: "Atelier de professionnalisation 2",
      categorie: "professionnel", statut: "a-venir", periode: "À venir", vignette: "Atelier 2",
      resume: "Première réalisation professionnelle du BTS, menée dans le cadre de l'**atelier de professionnalisation 2**. Elle sera détaillée ici avec les compétences du bloc 1 mobilisées.",
      technos: [],
      couleur: "#1b2c45",
      competences: []
    },
    {
      id: "stage-2027",
      titre: "Stage en entreprise : systèmes et réseaux",
      categorie: "professionnel", statut: "a-venir", periode: "Mai-août 2027", vignette: "Stage, mai-août 2027",
      resume: "Stage de **4 à 5 semaines** dans le domaine des **systèmes et réseaux**. Les réalisations faites pendant le stage seront présentées ici.",
      technos: [],
      couleur: "#33506f",
      competences: []
    }
  ],

  /* ---------- Contact ---------- */
  contact: {
    ville: "Vaux-le-Pénil (77)",
    carte: { lat: 48.5256, lon: 2.6867 },
    telephone: "07 51 23 82 31",
    email: "kialapedrokanguila@gmail.com",
    linkedin: "https://www.linkedin.com/in/pedro-k-7613ba356",
    github: ""                       // ex. "https://github.com/votre-identifiant" ; la carte GitHub n'apparaît que si renseigné
  }
};
