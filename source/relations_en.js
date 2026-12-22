const REL_TYPES_EN = {
  famille:      { label: "Family",          color: "#2e7d4f", dash: "" },
  amitie:       { label: "Friends / Allies",color: "#2b7cb3", dash: "" },
  amour:        { label: "Romance",         color: "#c2416b", dash: "" },
  conflit:      { label: "Conflict",        color: "#c43b3b", dash: "6 4" },
  hierarchie:   { label: "Hierarchy",       color: "#b07414", dash: "" },
  appartenance: { label: "Membership",      color: "#6a3fb0", dash: "" },
  possession:   { label: "Item / Bond",     color: "#1e827d", dash: "4 3" },
  lieu:         { label: "Place / Tie",     color: "#7b6d5a", dash: "2 3" },
  secret:       { label: "Shared Secret",   color: "#9b4dca", dash: "3 3" }
};

const ENTITY_META_EN = {
  iris:     { intro: "",           absent_apres: "" },
  malo:     { intro: "demo-seuil", absent_apres: "" },
  brune:    { intro: "demo-digue", absent_apres: "" },
  guilde:   { intro: "",           absent_apres: "" },
  port:     { intro: "",           absent_apres: "" },
  phare:    { intro: "",           absent_apres: "" },
  boussole: { intro: "",           absent_apres: "" }
};

const RELATIONS_EN = [
  {
    id: "rel-iris-malo",
    from: "iris",
    to: "malo",
    type: "famille",
    label: "Siblings",
    dir: "both",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Malo vanished before the story begins; Iris follows his charts to find him.",
    evolution: [
      { etape: "demo-seuil", type: "secret", label: "Share the secret of the drowned house", statut: "actif" },
      { etape: "demo-plongee", type: "famille", label: "Reunited in the dive", statut: "actif" }
    ]
  },
  {
    id: "rel-brune-guilde",
    from: "brune",
    to: "guilde",
    type: "hierarchie",
    label: "Captain of the Watchers",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Brune leads the harbor patrols and controls the seawall gates.",
    evolution: []
  },
  {
    id: "rel-malo-guilde",
    from: "malo",
    to: "guilde",
    type: "appartenance",
    label: "Detached keeper",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "tendu",
    note: "Malo knows all their signals but isolated himself in the Low Lighthouse.",
    evolution: [
      { etape: "demo-signal", type: "conflit", label: "Rift over the inverted lens", statut: "tendu" }
    ]
  },
  {
    id: "rel-brune-malo",
    from: "brune",
    to: "malo",
    type: "conflit",
    label: "Suspects sabotage",
    dir: "to",
    depuis: "demo-cloche",
    jusqua: "",
    statut: "tendu",
    note: "Since the third bell, Brune fears Malo tampered with the beacon.",
    evolution: [
      { etape: "demo-retour", type: "hierarchie", label: "Truce over the new harbor chart", statut: "actif" }
    ]
  },
  {
    id: "rel-brune-iris",
    from: "brune",
    to: "iris",
    type: "hierarchie",
    label: "Controls the crossing",
    dir: "to",
    depuis: "demo-digue",
    jusqua: "",
    statut: "tendu",
    note: "Brune reluctantly lets Iris pass for seven minutes.",
    evolution: [
      { etape: "demo-retour", type: "amitie", label: "Mutual respect on the quays", statut: "actif" }
    ]
  },
  {
    id: "rel-iris-guilde",
    from: "iris",
    to: "guilde",
    type: "appartenance",
    label: "Recognized cartographer",
    dir: "to",
    depuis: "demo-retour",
    jusqua: "",
    statut: "actif",
    note: "In the Harbor at Dawn ending, Iris charts the official new route.",
    evolution: []
  },
  {
    id: "rel-iris-boussole",
    from: "iris",
    to: "boussole",
    type: "possession",
    label: "Kept in her sleeve",
    dir: "to",
    depuis: "",
    jusqua: "demo-aiguille",
    statut: "actif",
    note: "Found beneath the Saltport jetty; can be returned in the side quest.",
    evolution: []
  },
  {
    id: "rel-malo-boussole",
    from: "malo",
    to: "boussole",
    type: "secret",
    label: "Refuses to touch it",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "secret",
    note: "The needle would expose his lie about the island.",
    evolution: []
  },
  {
    id: "rel-malo-phare",
    from: "malo",
    to: "phare",
    type: "lieu",
    label: "Keeper of the Low Lighthouse",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Holds the key and swaps the lens at every white tide.",
    evolution: []
  },
  {
    id: "rel-iris-port",
    from: "iris",
    to: "port",
    type: "lieu",
    label: "Workshop in Saltport",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "Home port where Iris receives the unstamped letter.",
    evolution: []
  },
  {
    id: "rel-guilde-port",
    from: "guilde",
    to: "port",
    type: "lieu",
    label: "Hall above the map market",
    dir: "to",
    depuis: "",
    jusqua: "",
    statut: "actif",
    note: "The Watchers time the white tide from the harbor bell.",
    evolution: []
  }
];

const KNOWLEDGE_EN = [
  {
    id: "know-cloche",
    titre: "The third bell opens a seven-minute crossing",
    resume: "The white tide briefly uncovers the steps of the Low Lighthouse at the third bell.",
    categorie: "fait",
    detenteurs: [
      { perso: "__player__", depuis: "demo-cloche", certitude: "sait", source: "Hears the bell alongside Iris" },
      { perso: "malo",  depuis: "",            certitude: "sait", source: "Watchers keeper routine" },
      { perso: "brune", depuis: "",            certitude: "sait", source: "Official seawall protocol" },
      { perso: "iris",  depuis: "demo-cloche", certitude: "sait", source: "Hears the bell and sees the sea pull back" }
    ],
    requis_dans: ["demo-route", "demo-digue", "demo-sable"],
    note: "Shared knowledge from the start of Act I."
  },
  {
    id: "know-boussole",
    titre: "The Mother-of-Pearl Compass points to the last lie",
    resume: "Its needle never points north—it points to the last place its owner lied.",
    categorie: "indice",
    detenteurs: [
      { perso: "__player__", depuis: "",              certitude: "sait",      source: "Known from Iris’s perspective" },
      { perso: "iris",  depuis: "",              certitude: "sait",      source: "Found it beneath the jetty" },
      { perso: "malo",  depuis: "",              certitude: "sait",      source: "Refuses to touch it lest it betray him" },
      { perso: "brune", depuis: "demo-aiguille", certitude: "soupconne", source: "If Iris returns the compass" }
    ],
    requis_dans: ["demo-route"],
    note: "Creates dramatic tension around Malo’s silence."
  },
  {
    id: "know-maison",
    titre: "The charted island is the roof of the drowned house",
    resume: "What Malo drew is not an uncharted island, but their sunken family home.",
    categorie: "secret",
    detenteurs: [
      { perso: "__player__", depuis: "demo-seuil",  certitude: "sait",      source: "Revealed when they reunite at the Low Lighthouse" },
      { perso: "malo",       depuis: "",            certitude: "sait",      source: "Watches it from the Low Lighthouse" },
      { perso: "iris",       depuis: "demo-seuil",  certitude: "sait",      source: "Malo reveals the truth beneath the lens" },
      { perso: "brune",      depuis: "demo-retour", certitude: "soupconne", source: "Understands the stakes upon seeing Iris’s final chart" }
    ],
    propagation: [
      { de: "malo", vers: "iris", type: "cache",  depuis: "",           jusqua: "demo-seuil", label: "Leaves it out of his letter" },
      { de: "malo", vers: "iris", type: "confie", depuis: "demo-seuil", label: "Confides beneath the lens" }
    ],
    requis_dans: ["demo-aiguille", "demo-toit", "demo-plongee"],
    note: "Dramatic irony demo: Malo knows from the start, Iris only at demo-seuil (the draft demo-aiguille mentions it too early!)."
  },
  {
    id: "know-lentille",
    titre: "The Low Lighthouse lens illuminates the seabed",
    resume: "Aiming the lens toward Saltport reveals the chimney and sunken causeway beneath the waves.",
    categorie: "secret",
    detenteurs: [
      { perso: "__player__", depuis: "demo-signal", certitude: "sait",      source: "◈ Hidden POV: spotted from the gallery" },
      { perso: "malo",       depuis: "",            certitude: "sait",      source: "Altered the mechanism at each white tide" },
      { perso: "brune",      depuis: "demo-digue",  certitude: "faux",      source: "Believes it is reckless sabotage endangering ships" },
      { perso: "iris",       depuis: "demo-fin",    certitude: "sait",      source: "Turns the lens toward Saltport herself" },
      { perso: "brune",      depuis: "demo-signal", certitude: "soupconne", source: "Spots the signal from the gallery" }
    ],
    propagation: [
      { de: "malo", vers: "brune", type: "cache",         depuis: "",           label: "Alters the lens in secret" },
      { de: "malo", vers: "brune", type: "sait_que_sait", depuis: "demo-digue", label: "Knows Brune suspects him" }
    ],
    requis_dans: ["demo-toit"],
    note: "Highlights the gap between a false belief (sabotage), hidden POV (Player), and truth."
  },
  {
    id: "know-passage-sable",
    titre: "The sandbar can be sounded on foot",
    resume: "Crossing the shoals with a sounding pole avoids the Watchers’ seawall checkpoint.",
    categorie: "indice",
    detenteurs: [
      { perso: "__player__", depuis: "demo-sable", certitude: "sait", source: "Discovered by choosing “Steps Beneath the Sea”" },
      { perso: "iris", depuis: "demo-sable", certitude: "sait", source: "Sounds the seabed with a pole" },
      { perso: "malo", depuis: "",           certitude: "sait", source: "Left his footprints across the sand" }
    ],
    requis_dans: [],
    note: "Branch-dependent knowledge from the choice at demo-route."
  }
];
