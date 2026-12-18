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

// ===== MENU =====
//Menu burger
const boutonMenu = document.querySelector(".bouton-menu");
const menuPrincipal = document.querySelector ("#menu-principal");

if(boutonMenu && menuPrincipal) {
    boutonMenu.addEventListener ("click", () => {
        const estOuvert = menuPrincipal.classList.toggle("ouvert");
        boutonMenu.setAttribute('aria-expanded ', String(estOuvert));
        boutonMenu.setAttribute('aria-label',estOuvert ? "Fermer le menu": "Ouvri le menu");
    })
}


// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====

/*CREE UNE PARAGRAPHE*/
function creer(balise, texte, classe) {
    const element = document.createElement(balise);
    element.textContent = texte;

    if (classe) {
        element.className = classe;
    }

    return element;
}

/*RESULTATS DES ANALYSES*/
if (typeof analyseSol !== "undefined") {
    document.querySelectorAll("[data-sol]").forEach((emplacement) => {
        const valeur = analyseSol[emplacement.dataset.sol];

        if (valeur !== undefined && valeur !== null) {
            emplacement.textContent = typeof valeur === "number"
                ? valeur.toLocaleString("fr-FR")
                : valeur;
        }
    });
}

/*LES VARIABLES DE L'OUTIL DE RECOMMANDATION*/
const formulaire = document.querySelector("#formulaire-reco");
const choixCulture = document.querySelector("#choix-culture");
const resultatReco = document.querySelector("#resultat-reco");

function ajouterLigne(liste, texte, ok) {
    liste.appendChild(
        creer("li", (ok ? "Validé : " : "À corriger : ") + texte,
        ok ? "ligne-ok" : "ligne-manque")
    );
}

if (formulaire && choixCulture && resultatReco) {

    besoinsCulture.forEach((culture) => {
        choixCulture.add(new Option(culture.nom, culture.id));
    });

    formulaire.addEventListener("submit", (evenement) => {
        evenement.preventDefault();

        const culture = besoinsCulture.find(
            (c) => c.id === choixCulture.value
        );

        if (!culture) {
            resultatReco.replaceChildren(
                creer("p", "Choisissez d'abord une culture")
            );
            return;
        }

        const liste = document.createElement("ul");
        let verdict = "bon";

        /*POUR LE pH*/
        const phOk = analyseSol.ph >= culture.phMin &&
                     analyseSol.ph <= culture.phMax;

        const textureOk = culture.texture.includes(analyseSol.texture);

        ajouterLigne(
            liste,
            "pH : " + analyseSol.ph,
            phOk
        );

        ajouterLigne(
            liste,
            "Texture : " + analyseSol.texture,
            textureOk
        );

        if (!phOk || !textureOk) {
            verdict = "mauvais";
        }

        /*POUR AZOTE, PHOSPHORE, POTASSIUM*/
        ["azote", "phosphore", "potassium"].forEach((nom) => {

            if (culture[nom] === null) {
                return;
            }

            const manque = culture[nom] - analyseSol[nom];

            if (manque > 0) {
                ajouterLigne(
                    liste,
                    nom + " : apport nécessaire de " + manque + " kg/ha",
                    false
                );

                if (verdict !== "mauvais") {
                    verdict = "moyen";
                }
            } else {
                ajouterLigne(liste, nom + " suffisant", true);
            }
        });

        /*VERDICT*/
        const phrases = {
            bon: "Bien adaptée à votre sol",
            moyen: "Possible, avec des apports",
            mauvais: "Peu adaptée à votre sol"
        };

        resultatReco.replaceChildren(
            creer("h2", culture.nom),
            creer("p", phrases[verdict], "verdict verdict-" + verdict),
            liste
        );
    });
}
