/* Fonctions communes aux pages (barre latérale, tuiles, vignettes). */
(function () {
  "use strict";
  var S = window.SITE;

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  /* texte échappé + **gras** */
  var md = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); };

  /* ----- pictogrammes de l'interface (tracés 24 x 24) ----- */
  var ICONES_UI = {
    home: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    doc: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'
  };
  var ico = function (n, cls) {
    return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONES_UI[n] || "") + "</svg>";
  };

  /* pictogrammes génériques utilisés dans les tuiles de technologies */
  var GLYPHES_TECH = {
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    server: '<rect x="4" y="3" width="16" height="7" rx="2"/><rect x="4" y="14" width="16" height="7" rx="2"/><path d="M8 6.5h.01M8 17.5h.01M12 6.5h5M12 17.5h5"/>',
    annuaire: '<circle cx="12" cy="5" r="2.2"/><circle cx="5.5" cy="19" r="2.2"/><circle cx="18.5" cy="19" r="2.2"/><path d="M12 7.2V12M12 12H5.5v4.8M12 12h6.5v4.8"/>',
    imprimante: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
    sauvegarde: '<ellipse cx="9.5" cy="6" rx="6" ry="2.5"/><path d="M3.5 6v9c0 1.4 2.7 2.5 6 2.5M15.5 6v3M3.5 10.5c0 1.4 2.7 2.5 6 2.5"/><path d="M21 15.5a4.5 4.5 0 1 1-1.4-3.2M21 9.5v3h-3"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
    inventaire: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    nuage: '<path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5a4.5 4.5 0 0 1 .5 9.5z"/>',
    planning: '<rect x="3" y="4" width="9" height="3.5" rx="1"/><rect x="8" y="10.2" width="12" height="3.5" rx="1"/><rect x="5" y="16.5" width="8" height="3.5" rx="1"/>'
  };

  /* ----- technologies ----- */
  var glyphe = function (t) {
    if (t.icone && window.ICONES && window.ICONES[t.icone]) {
      return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="' + esc(t.couleur) + '" d="' + window.ICONES[t.icone] + '"/></svg>';
    }
    if (t.ui && GLYPHES_TECH[t.ui]) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="' + esc(t.couleur) + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + GLYPHES_TECH[t.ui] + "</svg>";
    }
    return '<span class="mono" style="background:' + esc(t.couleur) + '">' + esc(t.mono || t.nom.slice(0, 2)) + "</span>";
  };
  var tuile = function (cle) {
    var t = S.technos[cle]; if (!t) return "";
    return '<li class="tuile"><span class="tuile-logo">' + glyphe(t) + '</span><span class="tuile-nom">' + esc(t.nom) + "</span></li>";
  };
  var pill = function (cle) {
    var t = S.technos[cle]; if (!t) return "";
    return '<span class="pill">' + esc(t.court || t.nom.split(" (")[0]) + "</span>";
  };

  /* ----- statuts ----- */
  var STATUTS = { "en-cours": "En cours", "realise": "Réalisé", "a-venir": "À venir" };
  var CATEGORIES = { scolaire: "Projet scolaire", professionnel: "Réalisation professionnelle" };

  /* ----- référentiel : compétences du bloc 1 (utilisées par les fiches) ----- */
  var toutesCompetences = function () {
    var out = [];
    S.bloc1.forEach(function (d) { d.items.forEach(function (c) { out.push({ id: c.id, libelle: c.libelle, domaine: d.domaine }); }); });
    return out;
  };

  /* ----- vignette : image si elle existe, sinon logos des technologies ----- */
  var miniature = function (p) {
    var gen;
    if (p.technos && p.technos.length) {
      gen = '<ul class="thumb-gen">' + p.technos.slice(0, 4).map(function (k) {
        var t = S.technos[k]; return t ? '<li class="thumb-logo">' + glyphe(t) + "</li>" : "";
      }).join("") + "</ul>";
    } else {
      gen = '<p class="thumb-txt">' + esc(p.vignette || p.periode) + "</p>";
    }
    var img = p.miniature ? '<img class="thumb-img" src="' + esc(p.miniature) + '" alt="" loading="lazy" onerror="this.remove()">' : "";
    return '<div class="thumb" style="--c:' + esc(p.couleur || "#16243a") + '">' + gen + img + "</div>";
  };

  /* ----- schéma de principe ----- */
  var schema = function (noeuds) {
    return '<ol class="flow" aria-label="Schéma de principe">' + noeuds.map(function (n) {
      return '<li class="flow-node"><strong>' + esc(n.titre) + "</strong><span>" + esc(n.sous || "") + "</span></li>";
    }).join("") + "</ol>";
  };

  /* ----- liens vers les réseaux et la messagerie ----- */
  var reseaux = function (cls) {
    var C = S.contact, l = [];
    l.push('<li><a href="' + esc(C.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn (nouvel onglet)" title="LinkedIn"><span class="in-glyph" aria-hidden="true">in</span></a></li>');
    if (C.github) l.push('<li><a href="' + esc(C.github) + '" target="_blank" rel="noopener" aria-label="GitHub (nouvel onglet)" title="GitHub">' + glyphe({ icone: "github", couleur: "currentColor", nom: "GitHub" }) + "</a></li>");
    l.push('<li><a href="mailto:' + esc(C.email) + '" aria-label="Écrire un e-mail" title="E-mail">' + ico("mail") + "</a></li>");
    return '<ul class="' + cls + '">' + l.join("") + "</ul>";
  };

  /* ----- barre latérale ----- */
  var renderNav = function (page) {
    var I = S.identite, base = page === "index" ? "" : "index.html";
    var nom = I.prenom + " " + I.nom;
    var items = [["accueil", "Accueil", "home"], ["profil", "Profil", "user"], ["parcours", "Parcours", "cap"], ["competences", "Compétences", "code"], ["realisations", "Réalisations", "folder"], ["contact", "Contact", "mail"]];
    var li = items.map(function (n) {
      var sub = "";
      if (n[0] === "realisations") {
        sub = '<ul class="sous-nav"><li><a href="' + base + '#projets-scolaires">Projets scolaires</a></li>' +
              '<li><a href="' + base + '#realisations-professionnelles">Réalisations professionnelles</a></li></ul>';
      }
      return "<li>" + '<a class="nav-lien' + (page === "projet" && n[0] === "realisations" ? " actif" : "") + '" href="' + base + "#" + n[0] + '" data-section="' + n[0] + '">' + ico(n[2]) + "<span>" + n[1] + "</span></a>" + sub + "</li>";
    }).join("");

    var html =
      '<a class="skip" href="#contenu">Aller au contenu</a>' +
      '<header class="nav" id="nav"><div class="nav-in">' +
        '<div class="nav-barre">' +
          '<a class="marque" href="' + (page === "index" ? "#accueil" : "index.html") + '"><img src="' + esc(I.photo) + '" alt="" width="36" height="36"><span>' + esc(nom) + "</span></a>" +
          '<button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav-corps">' + ico("menu") + "</button>" +
        "</div>" +
        '<div class="nav-corps" id="nav-corps">' +
          '<div class="nav-profil"><img src="' + esc(I.photo) + '" alt="Photo de ' + esc(nom) + '" width="116" height="116">' +
            '<p class="nav-nom">' + esc(nom) + '</p><p class="nav-titre">Étudiant en BTS SIO<br>option SISR</p></div>' +
          '<nav class="nav-liens" aria-label="Sections du portfolio"><ul>' + li + "</ul></nav>" +
          '<div class="nav-pied">' + reseaux("reseaux reseaux-nav") + "<p>CNED de Poitiers</p></div>" +
        "</div>" +
      "</div></header>";
    document.getElementById("shell-nav").innerHTML = html;

    var nav = document.getElementById("nav"), burger = nav.querySelector(".burger");
    var ferme = function () { nav.classList.remove("ouvert"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Ouvrir le menu"); burger.innerHTML = ico("menu"); };
    burger.addEventListener("click", function () {
      var ouvre = !nav.classList.contains("ouvert");
      nav.classList.toggle("ouvert", ouvre);
      burger.setAttribute("aria-expanded", ouvre ? "true" : "false");
      burger.setAttribute("aria-label", ouvre ? "Fermer le menu" : "Ouvrir le menu");
      burger.innerHTML = ico(ouvre ? "close" : "menu");
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") ferme(); });
    nav.addEventListener("click", function (e) { if (e.target.closest(".nav-corps a")) ferme(); });
  };

  window.PF = { S: S, esc: esc, md: md, ico: ico, glyphe: glyphe, tuile: tuile, pill: pill, STATUTS: STATUTS, CATEGORIES: CATEGORIES,
    toutesCompetences: toutesCompetences, miniature: miniature, schema: schema, reseaux: reseaux, renderNav: renderNav };
})();
