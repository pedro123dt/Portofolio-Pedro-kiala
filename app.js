/* Page d'accueil : construit les sections à partir de assets/js/data.js */
(function () {
  "use strict";
  var P = window.PF, S = P.S, esc = P.esc, md = P.md, ico = P.ico;
  var $ = function (id) { return document.getElementById(id); };
  var I = S.identite;
  var nomComplet = I.prenom + " " + I.nom;

  P.renderNav("index");

  /* ---------- 2A · Accueil ---------- */
  $("accueil").innerHTML =
    '<div class="hero-in">' +
      '<div class="hero-texte">' +
        '<img class="hero-photo" src="' + esc(I.photo) + '" alt="Photo de ' + esc(nomComplet) + '" width="132" height="132">' +
        P.reseaux("reseaux reseaux-hero") +
        '<h1><span class="h1-prenom">' + esc(I.prenom) + '</span> <span class="h1-nom">' + esc(I.nom) + "</span></h1>" +
        '<p class="hero-titre">' + esc(I.titre) + "</p>" +
        '<p class="hero-formation">' + esc(I.formation) + " · " + esc(I.etablissement) + "</p>" +
        '<a class="btn btn-plein btn-grand" id="btn-bienvenue" href="#profil">Bienvenue ' + ico("down") + "</a>" +
      "</div>" +
      '<div class="hero-visuel"><img src="assets/img/hero.svg" alt="" width="560" height="460"></div>' +
    "</div>";

  /* ---------- 2B · Profil : le panneau « Bonjour » ---------- */
  $("profil").innerHTML =
    '<div class="profil-in">' +
      '<p class="etiquette">Profil</p>' +
      '<h2 id="profil-titre">Bonjour,</h2>' +
      '<div class="profil-texte">' + S.profil.paragraphes.map(function (t) { return "<p>" + md(t) + "</p>"; }).join("") + "</div>" +
      '<a class="btn btn-plein" id="btn-cv" href="#telecharger-cv">Voir mon CV ' + ico("down") + "</a>" +
    "</div>";

  /* ---------- 2B · Profil : la suite (visible en faisant défiler) ---------- */
  $("profil-suite").innerHTML =
    '<div class="conteneur">' +
      '<header class="entete"><h2 id="suite-titre">En bref</h2></header>' +
      '<div class="suite-grille">' +
        '<div class="suite-col">' +
          "<h3>Ce que je vise</h3>" +
          '<ul class="liste-points">' + S.profil.metiers.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>" +
          '<aside class="encadre"><p class="encadre-etiq">' + ico("target") + " " + esc(S.profil.stage.titre) + "</p>" +
            "<p>" + md(S.profil.stage.texte) + "</p>" +
            '<a class="lien-clair" href="#contact">Me contacter ' + ico("arrow") + "</a></aside>" +
        "</div>" +
        '<div class="suite-col">' +
          "<h3>Langues</h3>" +
          '<ul class="liste-fine">' + S.profil.langues.map(function (l) { return "<li><span>" + esc(l.nom) + '</span><span class="niveau">' + esc(l.niveau) + "</span></li>"; }).join("") + "</ul>" +
          "<h3>Savoir-être</h3>" +
          '<ul class="liste-fine">' + S.profil.qualites.map(function (q) { return "<li><span>" + esc(q.nom) + "</span><small>" + esc(q.preuve) + "</small></li>"; }).join("") + "</ul>" +
          "<h3>Centres d'intérêt</h3>" +
          '<p class="interets">' + S.profil.interets.map(esc).join(" · ") + "</p>" +
        "</div>" +
      "</div>" +
    "</div>";

  /* ---------- 2A · CV : aperçu et téléchargement ---------- */
  $("cv").innerHTML =
    '<div class="conteneur conteneur-etroit">' +
      '<header class="entete"><h2 id="cv-titre">Mon CV</h2></header>' +
      '<figure class="cv-feuille"><a href="' + esc(I.cv) + '" target="_blank" rel="noopener"><img src="' + esc(I.cvApercu) + '" alt="Aperçu de mon CV : objectif, formation, compétences techniques, projets, expérience, savoir-être et informations complémentaires" width="1075" height="1521" loading="lazy"></a></figure>' +
      '<div class="cv-actions">' +
        '<a class="btn btn-plein" id="telecharger-cv" href="' + esc(I.cv) + '" download>' + ico("download") + " Télécharger mon CV (PDF)</a>" +
        '<a class="lien" href="' + esc(I.cv) + '" target="_blank" rel="noopener">Ouvrir dans un nouvel onglet ' + ico("ext") + "</a>" +
      "</div>" +
    "</div>";

  /* ---------- 2C · Parcours ---------- */
  var TAGS = { formation: "Formation", experience: "Expérience", certification: "Certification", diplome: "Diplôme" };
  $("parcours").innerHTML =
    '<div class="conteneur"><header class="entete"><h2 id="parcours-titre">Parcours</h2><p class="entete-sous">Formations, diplômes, certifications et expérience, du plus récent au plus ancien.</p></header>' +
    '<ol class="frise">' + S.parcours.map(function (e) {
      return '<li class="frise-item' + (e.enCours ? " frise-actuel" : "") + '">' +
        '<p class="frise-date">' + esc(e.periode) + "</p>" +
        '<div class="frise-carte">' +
          '<p class="frise-tetes"><span class="tag tag-' + esc(e.type) + '">' + esc(e.categorie || TAGS[e.type]) + "</span>" +
          (e.statut ? '<span class="tag tag-statut">' + esc(e.statut) + "</span>" : "") + "</p>" +
          "<h3>" + esc(e.titre) + "</h3>" +
          '<p class="frise-lieu">' + ico("pin") + esc(e.lieu) + "</p>" +
          (e.detail ? "<p>" + md(e.detail) + "</p>" : "") +
        "</div></li>";
    }).join("") + "</ol>" +
    '<h3 class="sous-titre">Mon parcours de professionnalisation</h3>' +
    '<ol class="etapes">' + S.professionnalisation.map(function (e, i) {
      return '<li class="etape"><span class="etape-num">' + (i + 1) + '</span><div><p class="etape-quand">' + esc(e.quand) + "</p><h4>" + esc(e.titre) + "</h4><p>" + esc(e.pourquoi) + "</p></div></li>";
    }).join("") + "</ol></div>";

  /* ---------- 2D · Compétences ---------- */
  $("competences").innerHTML =
    '<div class="conteneur"><header class="entete"><h2 id="competences-titre">Compétences</h2>' +
      '<p class="entete-sous">Les technologies de l\'option SISR que j\'utilise ou que je vais aborder pendant le BTS. Certaines viennent de mes premiers projets, comme Debian, GLPI ou WordPress.</p>' +
      '<span class="badge">En cours d\'acquisition</span></header>' +
    '<div class="categories">' + S.competencesTechniques.map(function (c) {
      return '<section class="categorie"><h3>' + esc(c.categorie) + '</h3><ul class="tuiles">' + c.items.map(P.tuile).join("") + "</ul></section>";
    }).join("") + "</div></div>";

  /* ---------- 2E · Réalisations ---------- */
  var carte = function (p) {
    var avenir = p.statut === "a-venir";
    var url = "projet.html?id=" + encodeURIComponent(p.id);
    var comps = (p.competences || []);
    var L = p.liens || {};
    var actions = avenir ? "" :
      '<p class="projet-actions"><span class="projet-voir">Plus d\'informations ' + ico("arrow") + "</span>" +
      (L.github ? '<a class="lien-ext" href="' + esc(L.github) + '" target="_blank" rel="noopener">Projet sur GitHub ' + ico("ext") + "</a>" : "") + "</p>";
    return '<article class="projet' + (avenir ? " projet-avenir" : "") + '">' +
      P.miniature(p) +
      '<div class="projet-corps">' +
        '<p class="projet-metas"><span class="tag statut-' + esc(p.statut) + '">' + esc(P.STATUTS[p.statut]) + "</span>" +
        (p.periode !== P.STATUTS[p.statut] ? '<span class="projet-date">' + ico("cal") + esc(p.periode) + "</span>" : "") + "</p>" +
        "<h4>" + (avenir ? esc(p.titre) : '<a class="carte-lien" href="' + url + '">' + esc(p.titre) + "</a>") + "</h4>" +
        "<p>" + md(p.resume) + "</p>" +
        (p.technos && p.technos.length ? '<p class="pills">' + p.technos.map(P.pill).join("") + "</p>" : "") +
        (comps.length ? '<p class="projet-nbc">Compétences du bloc 1 : ' + comps.map(esc).join(", ") + "</p>" : "") +
        actions +
      "</div></article>";
  };
  var groupe = function (id, titre, cat, vide) {
    var l = S.projets.filter(function (p) { return p.categorie === cat; });
    return '<section class="groupe" id="' + id + '" aria-labelledby="' + id + '-t"><h3 id="' + id + '-t">' + titre + "</h3>" +
      (l.length ? '<div class="projets">' + l.map(carte).join("") + "</div>" : "<p>" + vide + "</p>") + "</section>";
  };
  $("realisations").innerHTML =
    '<div class="conteneur"><header class="entete"><h2 id="realisations-titre">Réalisations</h2>' +
      '<p class="entete-sous">Deux familles : les projets scolaires et les réalisations professionnelles. Chaque fiche donne le cadre, les technologies et les compétences du bloc 1 concernées. Les vignettes « À venir » se rempliront au fil de l\'année.</p></header>' +
    '<p class="note-ia">' + ico("spark") + "<span>" + esc(S.mentionIA) + "</span></p>" +
    groupe("projets-scolaires", "Projets scolaires", "scolaire", "") +
    groupe("realisations-professionnelles", "Réalisations professionnelles", "professionnel", "Les réalisations professionnelles viendront de l'atelier de professionnalisation et du stage.") +
    "</div>";

  /* ---------- 2F · Contact ---------- */
  var C = S.contact, tel = C.telephone.replace(/\s/g, "");
  var ligneContact = function (icone, titre, valeur, href, ext) {
    var inner = '<span class="cc-icone">' + icone + '</span><span class="cc-txt"><small>' + esc(titre) + "</small><strong>" + esc(valeur) + "</strong></span>";
    return "<li>" + (href ? '<a href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>" : '<div class="cc-ligne">' + inner + "</div>") + "</li>";
  };
  var iconeIn = '<span class="in-glyph" aria-hidden="true">in</span>';
  var iconeGh = P.glyphe({ icone: "github", couleur: "currentColor", nom: "GitHub" });
  $("contact").innerHTML =
    '<div class="conteneur"><header class="entete"><h2 id="contact-titre">Contact</h2><p class="entete-sous">Pour un stage, une question ou simplement pour échanger, écrivez-moi ici ou directement par e-mail.</p></header>' +
    '<div class="contact-grille">' +
      '<form class="formulaire" id="formulaire" novalidate>' +
        "<h3>Envoyer un message</h3>" +
        '<div class="champs-2"><div class="champ"><label for="f-nom">Nom</label><input id="f-nom" name="nom" type="text" autocomplete="name" required maxlength="80"></div>' +
        '<div class="champ"><label for="f-mail">E-mail</label><input id="f-mail" name="email" type="email" autocomplete="email" required maxlength="120"></div></div>' +
        '<div class="champ"><label for="f-objet">Objet</label><input id="f-objet" name="objet" type="text" required maxlength="120"></div>' +
        '<div class="champ"><label for="f-msg">Message</label><textarea id="f-msg" name="message" rows="6" required maxlength="2000"></textarea></div>' +
        '<input class="piege" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<button class="btn btn-plein" type="submit">Envoyer</button>' +
        '<p class="form-etat" id="form-etat" role="status" aria-live="polite"></p>' +
        '<p class="form-rgpd">Les informations saisies servent uniquement à répondre à votre message. Elles ne sont ni conservées sur ce site ni transmises à des tiers.</p>' +
      "</form>" +
      '<div><ul class="contact-liste">' +
        ligneContact(ico("pin"), "Ville", C.ville) +
        ligneContact(ico("phone"), "Téléphone", C.telephone, "tel:" + tel) +
        ligneContact(ico("mail"), "E-mail", C.email, "mailto:" + C.email) +
        ligneContact(iconeIn, "LinkedIn", "Mon profil LinkedIn", C.linkedin, true) +
        (C.github ? ligneContact(iconeGh, "GitHub", "Mon profil GitHub", C.github, true) : "") +
      "</ul>" +
      '<div class="carte-map"><iframe title="Carte : ' + esc(C.ville) + '" loading="lazy" referrerpolicy="no-referrer" src="https://www.openstreetmap.org/export/embed.html?bbox=' +
        (C.carte.lon - 0.05) + "%2C" + (C.carte.lat - 0.03) + "%2C" + (C.carte.lon + 0.05) + "%2C" + (C.carte.lat + 0.03) + "&amp;layer=mapnik&amp;marker=" + C.carte.lat + "%2C" + C.carte.lon + '"></iframe></div></div>' +
    "</div></div>";

  var form = $("formulaire"), etat = $("form-etat");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    etat.className = "form-etat";
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var d = new FormData(form), btn = form.querySelector("button[type=submit]");
    btn.disabled = true; etat.textContent = "Envoi en cours…";
    fetch("https://formsubmit.co/ajax/" + encodeURIComponent(C.email), {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: d.get("nom"), email: d.get("email"), message: d.get("message"),
        _subject: "Portfolio : " + d.get("objet"), _template: "table", _honey: d.get("_honey") || ""
      })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && (j.success === true || j.success === "true")) {
        etat.className = "form-etat ok"; etat.textContent = "Merci, votre message a bien été envoyé. Je vous répondrai rapidement."; form.reset();
      } else { throw new Error((j && j.message) || "échec"); }
    }).catch(function () {
      var corps = "Nom : " + d.get("nom") + "\n\n" + d.get("message");
      var mailto = "mailto:" + C.email + "?subject=" + encodeURIComponent("Portfolio : " + d.get("objet")) + "&body=" + encodeURIComponent(corps);
      etat.className = "form-etat err";
      etat.innerHTML = 'L\'envoi a échoué. Vous pouvez m\'écrire directement : <a href="' + esc(mailto) + '">ouvrir mon application de messagerie</a>.';
    }).then(function () { btn.disabled = false; });
  });

  /* ---------- pied de page ---------- */
  $("pied").innerHTML = "© 2026 " + esc(nomComplet) + " · Portfolio BTS SIO option SISR · CNED de Poitiers";

  /* ---------- « Voir mon CV » : descend jusqu'au bouton de téléchargement (même page) ---------- */
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("btn-cv").addEventListener("click", function (e) {
    var cible = $("telecharger-cv"); if (!cible || !cible.scrollIntoView) return;
    e.preventDefault();
    cible.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "center" });
  });

  /* défilement doux, activé au premier clic sur un lien interne (une arrivée directe sur une ancre ne doit pas faire défiler toute la page) */
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest('a[href^="#"]')) document.documentElement.classList.add("lisse");
  }, true);

  /* ---------- lien actif dans le menu (défilement) ---------- */
  var liens = {};
  document.querySelectorAll(".nav-lien").forEach(function (a) { liens[a.getAttribute("data-section")] = a; });
  var actif = function (nom) {
    Object.keys(liens).forEach(function (k) {
      liens[k].classList.toggle("actif", k === nom);
      if (k === nom) { liens[k].setAttribute("aria-current", "true"); } else { liens[k].removeAttribute("aria-current"); }
    });
  };
  if ("IntersectionObserver" in window) {
    var vus = {};
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) { vus[en.target.id] = { nav: en.target.getAttribute("data-nav"), r: en.isIntersecting ? en.intersectionRatio : 0 }; });
      var meilleur = null, max = 0;
      Object.keys(vus).forEach(function (k) { if (vus[k].r > max) { max = vus[k].r; meilleur = vus[k].nav; } });
      if (meilleur) actif(meilleur);
    }, { rootMargin: "-20% 0px -50% 0px", threshold: [0, 0.05, 0.15, 0.3, 0.6, 1] });
    document.querySelectorAll("main > section[data-nav]").forEach(function (s) { obs.observe(s); });
  }
  actif("accueil");
})();
