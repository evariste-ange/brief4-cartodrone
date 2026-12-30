// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

const recherche = document.querySelector("#recherche");
if (recherche) {
  recherche.addEventListener("input", () => {
    const mot = recherche.value.toLowerCase();
    let visibles = 0;
    document.querySelectorAll(".lexique > div").forEach((fiche) => {
      fiche.hidden = !fiche.textContent.toLowerCase().includes(mot);
      if (!fiche.hidden) visibles += 1;
    });
    document.querySelector("#aucun").textContent = visibles
      ? ""
      : "Aucun mot trouvé.";
  });
}
// ===== MENU =====

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====

// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
