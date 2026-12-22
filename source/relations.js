const REL_TYPES = {
  famille:      { label: "Familial",       color: "#2e7d4f", dash: "" },
  amitie:       { label: "Amical / Allié", color: "#2b7cb3", dash: "" },
  amour:        { label: "Amoureux",       color: "#c2416b", dash: "" },
  conflit:      { label: "Conflictuel",    color: "#c43b3b", dash: "6 4" },
  hierarchie:   { label: "Hiérarchique",   color: "#b07414", dash: "" },
  appartenance: { label: "Appartenance",   color: "#6a3fb0", dash: "" },
  possession:   { label: "Objet / Lien",   color: "#1e827d", dash: "4 3" },
  lieu:         { label: "Lieu / Attache", color: "#7b6d5a", dash: "2 3" },
  secret:       { label: "Secret partagé", color: "#9b4dca", dash: "3 3" }
};

const ENTITY_META = {
  iris:     { intro: "",           absent_apres: "" },
  malo:     { intro: "demo-seuil", absent_apres: "" },
  brune:    { intro: "demo-digue", absent_apres: "" },
  guilde:   { intro: "",           absent_apres: "" },
  port:     { intro: "",           absent_apres: "" },
  phare:    { intro: "",           absent_apres: "" },
  boussole: { intro: "",           absent_apres: "" }
};

const RELATIONS = [
  {
    id: "rel-iris-malo",
    from: "iris",
    to: "malo",
    type: "famille",
    label: "Frère et sœur",
    dir: "both",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Malo a disparu avant le début du récit ; Iris suit ses relevés pour le retrouver.",
    evolution: [
      { etape: "demo-seuil", type: "secret", label: "Partagent le secret de la maison noyée", statut: "actif" },
      { etape: "demo-plongee", type: "famille", label: "Réunis dans la plongée", statut: "actif" }
    ]
  },
  {
    id: "rel-brune-guilde",
    from: "brune",
    to: "guilde",
    type: "hierarchie",
    label: "Capitaine des Veilleurs",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Brune dirige les rondes et contrôle l’ouverture des digues.",
    evolution: []
  },
  {
    id: "rel-malo-guilde",
    from: "malo",
    to: "guilde",
    type: "appartenance",
    label: "Gardien détaché",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "tendu",
    note: "Malo connaît tous leurs signaux mais s’est isolé au Phare bas.",
    evolution: [
      { etape: "demo-signal", type: "conflit", label: "Rupture sur la lentille inversée", statut: "tendu" }
    ]
  },
  {
    id: "rel-brune-malo",
    from: "brune",
    to: "malo",
    type: "conflit",
    label: "Soupçonne un sabotage",
    dir: "to",
    depuis: "demo-cloche",
    jusqua: "",
    statut: "tendu",
    note: "Depuis le troisième coup, Brune craint que Malo ait déréglé la balise.",
    evolution: [
      { etape: "demo-retour", type: "hierarchie", label: "Trêve autour de la nouvelle carte", statut: "actif" }
    ]
  },
  {
    id: "rel-brune-iris",
    from: "brune",
    to: "iris",
    type: "hierarchie",
    label: "Contrôle le passage",
    dir: "to",
    depuis: "demo-digue",
    jusqua: "",
    statut: "tendu",
    note: "Brune laisse passer Iris à contrecœur pour sept minutes.",
    evolution: [
      { etape: "demo-retour", type: "amitie", label: "Respect mutuel sur les quais", statut: "actif" }
    ]
  },
  {
    id: "rel-iris-guilde",
    from: "iris",
    to: "guilde",
    type: "appartenance",
    label: "Cartographe reconnue",
    dir: "to",
    depuis: "demo-retour",
    jusqua: "",
    statut: "actif",
    note: "Dans la fin du port au matin, Iris trace la nouvelle route officielle.",
    evolution: []
  },
  {
    id: "rel-iris-boussole",
    from: "iris",
    to: "boussole",
    type: "possession",
    label: "Garde dans sa manche",
    dir: "to",
    depuis: "",
    jusqua: "demo-aiguille",
    statut: "actif",
    note: "Trouvée sous le ponton de Port-Sel ; peut être rendue dans la quête secondaire.",
    evolution: []
  },
  {
    id: "rel-malo-boussole",
    from: "malo",
    to: "boussole",
    type: "secret",
    label: "Refuse de la toucher",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "secret",
    note: "L’aiguille trahirait son mensonge sur la nature de l’île.",
    evolution: []
  },
  {
    id: "rel-malo-phare",
    from: "malo",
    to: "phare",
    type: "lieu",
    label: "Gardien du Phare bas",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Détient la clef et entretient la lentille à chaque marée blanche.",
    evolution: []
  },
  {
    id: "rel-iris-port",
    from: "iris",
    to: "port",
    type: "lieu",
    label: "Atelier à Port-Sel",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Port d’attache où Iris reçoit la lettre sans timbre.",
    evolution: []
  },
  {
    id: "rel-guilde-port",
    from: "guilde",
    to: "port",
    type: "lieu",
    label: "Siège au-dessus du marché",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Les Veilleurs mesurent la marée blanche depuis la cloche du port.",
    evolution: []
  }
];

const KNOWLEDGE = [
  {
    id: "know-cloche",
    titre: "Le troisième coup ouvre sept minutes de passage",
    resume: "La marée blanche découvre brièvement les marches du Phare bas au troisième coup de cloche.",
    categorie: "fait",
    detenteurs: [
      { perso: "__player__", depuis: "demo-cloche", certitude: "sait", source: "Entend la cloche avec Iris" },
      { perso: "malo",  depuis: "",            certitude: "sait", source: "Routine de gardien des Veilleurs" },
      { perso: "brune", depuis: "",            certitude: "sait", source: "Protocole officiel des digues" },
      { perso: "iris",  depuis: "demo-cloche", certitude: "sait", source: "Entend la cloche et voit la mer se retirer" }
    ],
    requis_dans: ["demo-route", "demo-digue", "demo-sable"],
    note: "Savoir partagé dès le début de l’Acte I."
  },
  {
    id: "know-boussole",
    titre: "La Boussole de nacre indique le dernier mensonge",
    resume: "L’aiguille de la boussole ne pointe pas le nord mais l’endroit où son porteur a menti.",
    categorie: "indice",
    detenteurs: [
      { perso: "__player__", depuis: "",              certitude: "sait",      source: "Connu via la fiche et le point de vue d’Iris" },
      { perso: "iris",  depuis: "",              certitude: "sait",      source: "L’a trouvée sous le ponton" },
      { perso: "malo",  depuis: "",              certitude: "sait",      source: "Refuse de la toucher pour ne pas se trahir" },
      { perso: "brune", depuis: "demo-aiguille", certitude: "soupconne", source: "Si Iris lui rapporte l’objet" }
    ],
    requis_dans: ["demo-route"],
    note: "Crée une tension autour du silence de Malo."
  },
  {
    id: "know-maison",
    titre: "L’île de la carte est le toit de la maison noyée",
    resume: "Ce que Malo a dessiné n’est pas une île inconnue, mais l’ancienne maison familiale engloutie.",
    categorie: "secret",
    detenteurs: [
      { perso: "__player__", depuis: "demo-seuil",  certitude: "sait",      source: "Révélé lors des retrouvailles au Phare bas" },
      { perso: "malo",       depuis: "",            certitude: "sait",      source: "L’observe depuis le Phare bas" },
      { perso: "iris",       depuis: "demo-seuil",  certitude: "sait",      source: "Malo lui révèle la vérité sous la lentille" },
      { perso: "brune",      depuis: "demo-retour", certitude: "soupconne", source: "Comprend l’enjeu en voyant le tracé final d’Iris" }
    ],
    propagation: [
      { de: "malo", vers: "iris", type: "cache",  depuis: "",           jusqua: "demo-seuil", label: "Ne dit rien dans sa lettre" },
      { de: "malo", vers: "iris", type: "confie", depuis: "demo-seuil", label: "Lui avoue sous la lentille" }
    ],
    requis_dans: ["demo-aiguille", "demo-toit", "demo-plongee"],
    note: "Exemple d’ironie dramatique : Malo sait avant le début, Iris à demo-seuil (l’ébauche demo-aiguille l’évoque trop tôt !)."
  },
  {
    id: "know-lentille",
    titre: "La lentille du Phare bas éclaire le fond marin",
    resume: "En inversant la lentille vers Port-Sel, le faisceau révèle la cheminée et la chaussée sous-marine.",
    categorie: "secret",
    detenteurs: [
      { perso: "__player__", depuis: "demo-signal", certitude: "sait",      source: "◈ Envers du vitrail : vu depuis la galerie" },
      { perso: "malo",       depuis: "",            certitude: "sait",      source: "A modifié le mécanisme à chaque marée blanche" },
      { perso: "brune",      depuis: "demo-digue",  certitude: "faux",      source: "Croit à un simple sabotage dangereux pour les bateaux" },
      { perso: "iris",       depuis: "demo-fin",    certitude: "sait",      source: "Tourne elle-même la lentille vers Port-Sel" },
      { perso: "brune",      depuis: "demo-signal", certitude: "soupconne", source: "Observe le signal depuis la galerie" }
    ],
    propagation: [
      { de: "malo", vers: "brune", type: "cache",         depuis: "",           label: "Modifie la lentille en secret" },
      { de: "malo", vers: "brune", type: "sait_que_sait", depuis: "demo-digue", label: "Sait que Brune le soupçonne" }
    ],
    requis_dans: ["demo-toit"],
    note: "Illustre l’écart entre croyance fausse (sabotage), point de vue caché (Joueur) et vérité."
  },
  {
    id: "know-passage-sable",
    titre: "Le banc de sable peut être sondé à pied",
    resume: "En empruntant les hauts-fonds plutôt que la digue, on évite le contrôle des Veilleurs.",
    categorie: "indice",
    detenteurs: [
      { perso: "__player__", depuis: "demo-sable", certitude: "sait", source: "Découvert en choisissant « Les pas sous la mer »" },
      { perso: "iris", depuis: "demo-sable", certitude: "sait", source: "Teste le fond à la perche" },
      { perso: "malo", depuis: "",           certitude: "sait", source: "Y a laissé ses empreintes" }
    ],
    requis_dans: [],
    note: "Savoir dépendant de la branche choisie à demo-route."
  }
];
