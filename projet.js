/* Page de détail d'une réalisation : projet.html?id=... */
(function () {
  "use strict";
  var P = window.PF, S = P.S, esc = P.esc, md = P.md, ico = P.ico;
  P.renderNav("projet");

  var id = new URLSearchParams(window.location.search).get("id");
  var p = S.projets.filter(function (x) { return x.id === id && x.statut !== "a-venir"; })[0];
  var zone = document.getElementById("projet-contenu");
  var nomComplet = S.identite.prenom + " " + S.identite.nom;
  document.getElementById("pied").innerHTML = "© 2026 " + esc(nomComplet) + " · Portfolio BTS SIO option SISR · CNED de Poitiers";

  if (!p) {
    document.title = "Réalisation introuvable | Portfolio de " + nomComplet;
    zone.innerHTML = '<div class="carte vide"><h1>Réalisation introuvable</h1><p>Cette fiche n\'existe pas ou n\'est pas encore disponible.</p>' +
      '<a class="btn btn-plein" href="index.html#realisations">' + ico("back") + " Retour aux réalisations</a></div>";
    return;
  }

  document.title = p.titre + " | Portfolio de " + nomComplet;
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", p.resume.replace(/\*\*/g, ""));

  /* compétences du bloc 1 couvertes, regroupées par domaine */
  var tous = P.toutesCompetences();
  var parDomaine = {};
  (p.competences || []).forEach(function (cid) {
    var c = tous.filter(function (x) { return x.id === cid; })[0]; if (!c) return;
    (parDomaine[c.domaine] = parDomaine[c.domaine] || []).push(c);
  });
  var blocComp = Object.keys(parDomaine).map(function (d) {
    return '<div class="domaine"><h3>' + esc(d) + '</h3><ul class="comp-liste">' + parDomaine[d].map(function (c) {
      return '<li class="comp"><span class="comp-etat">' + ico("check") + '<span class="sr">Couverte</span></span><span class="comp-txt"><b>' + esc(c.id) + "</b> " + esc(c.libelle) + "</span></li>";
    }).join("") + "</ul></div>";
  }).join("");

  var L = p.liens || {};
  var liens = [];
  if (L.github) liens.push('<a class="btn btn-contour" href="' + esc(L.github) + '" target="_blank" rel="noopener">Projet sur GitHub ' + ico("ext") + "</a>");
  if (L.production) liens.push('<a class="btn btn-contour" href="' + esc(L.production) + '" target="_blank" rel="noopener">Voir la production ' + ico("ext") + "</a>");
  if (L.documentation) liens.push('<a class="btn btn-plein" href="' + esc(L.documentation) + '" target="_blank" rel="noopener">' + ico("download") + " Documentation détaillée (PDF)</a>");

  var autres = S.projets.filter(function (x) { return x.id !== p.id && x.statut !== "a-venir"; });

  zone.innerHTML =
    '<a class="retour" href="index.html#realisations">' + ico("back") + " Retour aux réalisations</a>" +
    '<header class="projet-entete">' +
      '<p class="projet-metas"><span class="tag statut-' + esc(p.statut) + '">' + esc(P.STATUTS[p.statut]) + '</span><span class="tag tag-formation">' + esc(P.CATEGORIES[p.categorie]) + '</span><span class="projet-date">' + ico("cal") + esc(p.periode) + "</span></p>" +
      "<h1>" + esc(p.titre) + '</h1><p class="projet-resume">' + md(p.resume) + "</p>" +
      '<p class="note-ia">' + ico("spark") + "<span>" + esc(S.mentionIA) + "</span></p>" +
    "</header>" +
    '<div class="detail-grille">' +
      '<div class="detail-main">' +
        '<section class="carte"><h2>Cadre de la réalisation</h2><p>' + md(p.cadre) + "</p></section>" +
        '<section class="carte"><h2>Objectifs</h2><ul class="puces">' + p.objectifs.map(function (o) { return "<li>" + md(o) + "</li>"; }).join("") + "</ul></section>" +
        '<section class="carte"><h2>Déroulement</h2><ol class="demarche">' + p.demarche.map(function (d) { return "<li>" + md(d) + "</li>"; }).join("") + "</ol></section>" +
        '<section class="carte"><h2>Schéma de principe</h2>' + P.schema(p.schema) + "</section>" +
        '<section class="carte"><h2>Documentation et production</h2>' +
          (liens.length ? '<div class="boutons">' + liens.join("") + "</div>"
            : "<p>Les captures d'écran, la procédure détaillée et le lien vers la production seront ajoutés ici au fur et à mesure de l'avancement du projet.</p>") +
        "</section>" +
      "</div>" +
      '<aside class="detail-cote">' +
        '<section class="carte"><h2>Technologies</h2><ul class="tuiles tuiles-cote">' + p.technos.map(P.tuile).join("") + "</ul></section>" +
        '<section class="carte"><h2>Compétences du bloc 1 mobilisées</h2>' + (blocComp || "<p>Aucune compétence associée pour le moment.</p>") + "</section>" +
      "</aside>" +
    "</div>" +
    (autres.length ? '<section class="autres"><h2>Autres réalisations</h2><ul class="autres-liste">' + autres.map(function (x) {
      return '<li><a class="carte autre" href="projet.html?id=' + encodeURIComponent(x.id) + '"><strong>' + esc(x.titre) + "</strong><span>" + ico("arrow") + "</span></a></li>";
    }).join("") + "</ul></section>" : "");
})();
