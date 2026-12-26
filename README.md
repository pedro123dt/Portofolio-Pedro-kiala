# Portfolio BTS SIO option SISR : Pedro Kangila Kiala

Site statique (HTML, CSS, JavaScript) prêt pour **GitHub Pages**. Aucun outil à installer, aucun appel à un service externe sauf le formulaire de contact (FormSubmit) et la carte (OpenStreetMap).

## 1. Mettre le site en ligne (5 minutes)

1. Créez un compte sur https://github.com puis un nouveau dépôt **public** nommé `portfolio` (nom recommandé).
2. Dans le dépôt : **Add file, Upload files**, puis glissez **tout le contenu de ce dossier** (le fichier `index.html` doit être à la racine du dépôt, avec le dossier `assets`, etc.). Le fichier caché `.nojekyll` n'est pas bloquant s'il n'apparaît pas.
3. Cliquez sur **Commit changes**.
4. **Settings, Pages** : *Source* = « Deploy from a branch », *Branch* = `main`, dossier `/ (root)`, puis **Save**.
5. Après 1 à 2 minutes, le site est à l'adresse `https://VOTRE-IDENTIFIANT.github.io/portfolio/`. C'est l'adresse à donner dans votre dossier.

> Si le dépôt porte un autre nom que `portfolio`, ouvrez `404.html` et changez la ligne `var DEPOT = "portfolio";`.

## 2. À renseigner une seule fois (fichier `assets/js/data.js`)

| Élément | Où | Pourquoi |
|---|---|---|
| Identifiant GitHub | `contact.github` (ex. `"https://github.com/mon-pseudo"`) | Le guide exige un lien GitHub explicite. Tant que la ligne est vide, l'icône et la carte GitHub sont masquées. |
| Liens des projets | `liens.github`, `liens.documentation`, `liens.production` de chaque projet | Les boutons n'apparaissent que si le lien est renseigné. |

La photo (`assets/img/photo.jpg`) et l'e-mail (`kialapedrokanguila@gmail.com`) sont déjà en place.

## 3. Activer le formulaire de contact (obligatoire, une fois)

Le formulaire utilise le service gratuit FormSubmit.
1. Une fois le site en ligne, envoyez-vous un premier message depuis le formulaire.
2. FormSubmit envoie un e-mail d'activation à `kialapedrokanguila@gmail.com` : cliquez sur le lien de confirmation (regardez aussi les courriers indésirables).
3. Les messages suivants arrivent ensuite directement dans votre boîte mail.

Si l'envoi échoue, le formulaire propose un lien pour écrire par e-mail.

## 4. Comment le site est construit

Page unique : accueil (bouton « Bienvenue »), puis le panneau Profil (« Bonjour »), le bouton « Voir mon CV » qui descend jusqu'au bouton « Télécharger mon CV », puis Parcours, Compétences, Réalisations et Contact. Le menu à gauche suit le défilement. Les fiches de réalisation sont dans `projet.html`.

## 5. Alimenter le portfolio tout au long de l'année

Tout se passe dans `assets/js/data.js` (ouvrable dans le Bloc-notes, ou directement sur GitHub avec le crayon).
- **Nouvelle réalisation** : copiez un bloc de la liste `projets`, changez `id`, textes, `technos`, `competences`.
- **Vignettes « À venir »** (Windows 11 et Active Directory, Windows Server, Cisco, PowerShell, atelier 2, stage) : ce sont des sujets envisagés. Quand un projet démarre, passez son `statut` à `"en-cours"` ou `"realise"`, ajoutez `cadre`, `objectifs`, `demarche`, `schema` et `competences` : sa fiche s'ouvre alors. Modifiez ou supprimez les sujets qui ne seront pas réalisés.
- **Compétences du bloc 1** : indiquez leurs numéros (ex. `"1.5"`). Elles apparaissent sur la fiche du projet et sur sa vignette. Le guide demande que l'ensemble des réalisations couvre tout le bloc 1.
- **Réalisation professionnelle** (atelier, stage) : `categorie: "professionnel"`.
- **Documentation** : déposez le PDF dans `assets/docs/` et renseignez `liens.documentation`.
- **Mention « Claude (IA) »** : le texte est dans `mentionIA` en haut de `data.js`.
- **CV** : remplacez `assets/docs/CV_Pedro_Kangila_Kiala.pdf` et `assets/img/cv-apercu.png` (image de la première page) quand il évolue.
- **Nouveau logo** : ajoutez une entrée dans `technos` (lettres `mono` ou pictogramme `ui` si vous n'avez pas de logo).

## 6. Tester sur votre ordinateur (facultatif)

Dans ce dossier : `python -m http.server 8000`, puis ouvrez http://localhost:8000.

## Crédits
Police Plus Jakarta Sans (licence OFL, hébergée dans `assets/fonts`), logos de marques Simple Icons (CC0). Les tuiles à pictogramme ou à lettres (Windows, Active Directory, GLPI, Azure, SSH, etc.) sont des remplacements, sans logo officiel. L'illustration de l'accueil est originale.
