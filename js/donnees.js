// =========================================================
// CartoDrone — donnees.js
// Les données de l'outil de recommandation, séparées de la logique (script.js).
// Chargé uniquement par pages/recommandation.html, AVANT script.js.
//
// Unités : toutes les quantités d'éléments sont en kilogrammes par hectare (kg/ha) :
//   azote exprimé en N, phosphore en P2O5, potassium en K2O.
// Les deux objets utilisent les MÊMES noms de champs et les MÊMES unités :
// votre script peut ainsi comparer, champ par champ, ce que le sol contient
// et ce dont la culture a besoin.
// =========================================================

// ===== VOTRE SOL : résultats de VOS analyses =====
// TODO : remplacez chaque null par vos résultats (fosse, laboratoire, drone).
// Le laboratoire donne souvent des mg/kg ou des % : la conversion en kg/ha
// fait partie du travail (MATH6). Piste : masse de terre d'un hectare (en t)
// = 10 000 m² × profondeur (m) × densité apparente (t/m³).
// Détaillez votre calcul dans docs/rapport-fosse.md.
const analyseSol = {
  parcelle: "Yamoussoukro",          // texte : nom ou lieu de la parcelle
  surfaceHa:  2.5,        // nombre : surface mesurée par drone / GPS, en hectares (ha)
  profondeurCm: 30,      // nombre : épaisseur de sol analysée, en centimètres (cm)
  densiteApparente: 1.35,  // nombre : densité apparente du sol, en t/m³
  ph: 6.2,                // nombre : pH eau
  azote: 45,             // nombre : azote disponible, en kg N/ha
  phosphore: 28,         // nombre : phosphore assimilable, en kg P2O5/ha
  potassium: 120,         // nombre : potassium échangeable, en kg K2O/ha
  matiereOrganique: 2.8,  // nombre : matière organique, en % (environ carbone organique × 1,72)
  texture: "limoneuse"           // texte : une des textures de la liste ci-dessous
};

// Textures possibles : écrivez-les TOUJOURS avec ces mots exacts, dans
// analyseSol comme dans besoinsCultures, sinon la comparaison échouera.
// "sableuse", "sablo-limoneuse", "limoneuse", "limono-argileuse", "argileuse"

// ===== BESOINS DES CULTURES : un objet par culture =====
// ⚠ Les valeurs du maïs sont INDICATIVES (un ordre de grandeur, pas une référence).
// Vérifiez-les avec votre formateur d'agronomie, indiquez votre source,
// puis passez aVerifier à false. La validité des informations est évaluée.
const besoinsCultures = [
  {
    id: "mais",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Maïs",                     // texte : nom affiché
    nomScientifique: "Zea mays",     // texte
    rendementVise: 4,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 7.5,                      // nombre : pH maximal toléré
    azote: 100,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 40,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 70,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "À compléter (fiche technique, cours AG4…)" // texte : d'où viennent ces valeurs
  },

  {
    id: "riz",
    nom: "Riz",
    nomScientifique: "Oryza sativa",
    rendementVise: 4,
    phMin: 5.0,
    phMax: 7.0,
    azote: 80,
    phosphore: 30,
    potassium: 50,
    matiereOrganiqueMin: 2,
    textures: ["limoneuse", "limono-argileuse", "argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "tomate",
    nom: "Tomate",
    nomScientifique: "Solanum lycopersicum",
    rendementVise: 30,
    phMin: 6.0,
    phMax: 7.0,
    azote: 120,
    phosphore: 60,
    potassium: 150,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "banane",
    nom: "Banane",
    nomScientifique: "Musa spp.",
    rendementVise: 30,
    phMin: 5.5,
    phMax: 7.0,
    azote: 150,
    phosphore: 40,
    potassium: 300,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "manioc",
    nom: "Manioc",
    nomScientifique: "Manihot esculenta",
    rendementVise: 10.9,             // t/ha racines fraîches : rendement obtenu avec engrais NPK à Yamoussoukro (Séry, 2017, ch. 9.5.4)
    phMin: 4,                        // pH toléré : 4 à 7,5 (Séry, 2017, ch. 1.3, d'après Silvestre et Arraudeau, 1983)
    phMax: 7.5,
    phOptimum: 5.5,                  // pH optimum cité dans la thèse
    azote: 60,                       // ⚠ besoins N-P-K NON donnés dans la thèse : valeurs indicatives, à sourcer
    phosphore: 30,
    potassium: 100,
    matiereOrganiqueMin: 1.5,        // ⚠ non donné dans la thèse : valeur indicative
    textures: ["sableuse", "sablo-limoneuse"], // thèse : « sablo-limoneuse ou argilo-sableuse » ; « argilo-sableuse » n'est pas dans la liste du brief
    pluviometrieMm: [1000, 2000],    // pluviométrie annuelle jugée satisfaisante (Séry, 2017, ch. 1.3)
    aVerifier: true,                 // pH et texture viennent de la thèse ; N-P-K et matière organique restent à sourcer
    source: "Séry Drolet J.-M. (2017), thèse INP-HB, ch. 1.3 (pH, texture, pluviométrie) et ch. 9.5.4 (rendement)"
  },
  {
    id: "piment",
    nom: "Piment",
    nomScientifique: "Capsicum annuum",
    rendementVise: 10,
    phMin: 5.5,
    phMax: 7.0,
    azote: 100,
    phosphore: 50,
    potassium: 100,
    matiereOrganiqueMin: 2.5,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "igname",
    nom: "Igname",
    nomScientifique: "Dioscorea spp.",
    rendementVise: 15,
    phMin: 5.5,
    phMax: 7.0,
    azote: 80,
    phosphore: 30,
    potassium: 100,
    matiereOrganiqueMin: 2.5,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "arachide",
    nom: "Arachide",
    nomScientifique: "Arachis hypogaea",
    rendementVise: 2,
    phMin: 5.5,
    phMax: 7.0,
    azote: 20,
    phosphore: 40,
    potassium: 40,
    matiereOrganiqueMin: 1.5,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "soja",
    nom: "Soja",
    nomScientifique: "Glycine max",
    rendementVise: 2,
    phMin: 5.5,
    phMax: 7.0,
    azote: 20,
    phosphore: 40,
    potassium: 60,
    matiereOrganiqueMin: 2,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "gombo",
    nom: "Gombo",
    nomScientifique: "Abelmoschus esculentus",
    rendementVise: 8,
    phMin: 6.0,
    phMax: 7.0,
    azote: 100,
    phosphore: 50,
    potassium: 80,
    matiereOrganiqueMin: 2.5,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "aubergine",
    nom: "Aubergine",
    nomScientifique: "Solanum melongena",
    rendementVise: 25,
    phMin: 5.5,
    phMax: 6.8,
    azote: 120,
    phosphore: 60,
    potassium: 120,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "patate-douce",
    nom: "Patate douce",
    nomScientifique: "Ipomoea batatas",
    rendementVise: 12,
    phMin: 5.5,
    phMax: 6.5,
    azote: 60,
    phosphore: 30,
    potassium: 120,
    matiereOrganiqueMin: 2,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "ananas",
    nom: "Ananas",
    nomScientifique: "Ananas comosus",
    rendementVise: 40,
    phMin: 4.5,
    phMax: 6.0,
    azote: 200,
    phosphore: 40,
    potassium: 300,
    matiereOrganiqueMin: 2,
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "oignon",
    nom: "Oignon",
    nomScientifique: "Allium cepa",
    rendementVise: 20,
    phMin: 6.0,
    phMax: 7.0,
    azote: 100,
    phosphore: 50,
    potassium: 100,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "concombre",
    nom: "Concombre",
    nomScientifique: "Cucumis sativus",
    rendementVise: 25,
    phMin: 6.0,
    phMax: 7.0,
    azote: 100,
    phosphore: 60,
    potassium: 120,
    matiereOrganiqueMin: 3,
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
    aVerifier: true,
    source: "À compléter (fiche technique, cours AG4…)"
  },
  {
    id: "lippia",
    nom: "Lippia multiflora",
    nomScientifique: "Lippia multiflora",
    rendementVise: null,             // pas de rendement en t/ha publié (voir donneesExperimentales.lippia)
    phMin: 5.6,                      // pH observé sur le site : 5,6 à 6,3 ; l'article dit « moyennement acide ou neutre » (neutre ≈ 7) : bornes déduites
    phMax: 7,
    azote: null,                     // besoins nutritionnels NON étudiés : l'article demande des études complémentaires
    phosphore: null,
    potassium: null,
    matiereOrganiqueMin: null,       // non donné
    textures: ["sableuse", "sablo-limoneuse"], // article : « sableuse ou sablo-argileuse » ; « sablo-argileuse » n'est pas dans la liste du brief
    aVerifier: true,
    source: "Alui et al. (2011), J. Appl. Biosci. 38 : 2592-2601, ferralsols de Yamoussoukro"
  }
];
  // TODO : ajoutez vos cultures ici, avec exactement les mêmes champs et les mêmes unités.
  // N'oubliez pas la virgule entre deux objets du tableau.

