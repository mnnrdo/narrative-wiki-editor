const SCENARIO_EN = [
  {
    "id": "prologue",
    "kicker": "Prologue",
    "titre": "A Soaked Map",
    "resume": "Malo’s parcel arrives in Saltport.",
    "statut": "decide",
    "noeuds": [
      {
        "id": "demo-lettre",
        "titre": "The Unstamped Letter",
        "texte": "Iris finds an envelope filled with salt.",
        "suivants": [
          "demo-encre"
        ],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris finds an envelope filled with salt."
      },
      {
        "id": "demo-encre",
        "titre": "Invisible Ink",
        "texte": "A map emerges in the beam of the Low Lighthouse.",
        "suivants": [],
        "type": "fin",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "A map emerges in the beam of the Low Lighthouse."
      }
    ]
  },
  {
    "id": "acte-1",
    "kicker": "Act I",
    "titre": "The Seven Minutes",
    "resume": "Iris must find Malo before the white tide covers the path to the Low Lighthouse.",
    "statut": "decide",
    "noeuds": [
      {
        "id": "demo-cloche",
        "titre": "The Harbor Bell",
        "texte": "At Saltport, Iris hears the third bell.",
        "suivants": [
          "demo-route"
        ],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "valide",
        "histoire": "Iris folds the map. The Saltport bell has only rung twice since Malo disappeared.\n\nAt the third bell, the sea pulls back in a single sheet. On the steps of the Low Lighthouse, someone has left a lit lamp.",
        "premium": "The bell rings. A third time. Iris drops her pen. At the foot of the Low Lighthouse, a lamp burns beneath the water.",
        "brouillon": "Iris hears Malo’s signal.",
        "notes": "Fictional example of a staging and direction note.",
        "traduction": "La cloche sonne une troisième fois.",
        "revisions": [
          {
            "id": "rev-demo",
            "date": "2026-12-20",
            "reason": "Clarify the exact position of the lamp.",
            "before": "a lamp shines",
            "after": "a lamp burns beneath the water",
            "prefix": "At the foot of the Low Lighthouse, ",
            "suffix": "."
          }
        ]
      },
      {
        "id": "demo-route",
        "titre": "Choose the Crossing",
        "texte": "Follow the quays or cross at low tide.",
        "suivants": [
          "demo-digue",
          "demo-sable"
        ],
        "type": "choix",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "The Watchers unroll a rope above the jetty. Across the sand, a line of footprints is already vanishing.\n\nIris grips the Mother-of-Pearl Compass. The needle wavers between the two paths.",
        "premium": "The rope is safe. The footprints are fresh. Six minutes left."
      },
      {
        "id": "demo-digue",
        "titre": "The Old Seawall",
        "texte": "Brune and the Watchers open the barrier.",
        "suivants": [
          "demo-seuil"
        ],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris",
          "brune"
        ],
        "etat": "relire",
        "histoire": "Brune reluctantly unlocks the old seawall gate. “Seven minutes, not one more, Iris. If Malo tampered with the lens, he answers to the Watchers.”"
      },
      {
        "id": "demo-sable",
        "titre": "Steps Beneath the Sea",
        "texte": "Iris must sound the sandbar to reach the tower.",
        "suivants": [
          "demo-seuil"
        ],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "encours",
        "histoire": "Iris must sound the sandbar to reach the tower."
      },
      {
        "id": "demo-seuil",
        "titre": "Beneath the Lens",
        "texte": "Malo waits for Iris at the Low Lighthouse.",
        "suivants": [
          "demo-fin"
        ],
        "type": "scene",
        "lieu": "phare",
        "personnages": [
          "iris",
          "malo"
        ],
        "etat": "relire",
        "histoire": "Malo stares out at the sea through a cracked glass pane.\n\n“It isn’t an island, Iris. It’s the roof of our house.”"
      },
      {
        "id": "demo-fin",
        "titre": "The Inverted Light",
        "texte": "Iris turns the lens toward Saltport.",
        "suivants": [],
        "type": "fin",
        "lieu": "phare",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris turns the lens toward Saltport."
      },
      {
        "id": "demo-aiguille",
        "titre": "The Lost Mother-of-Pearl",
        "texte": "Return the Mother-of-Pearl Compass to Brune and the Watchers.",
        "suivants": [],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris",
          "brune"
        ],
        "etat": "idee",
        "histoire": "Draft: Iris hands the Mother-of-Pearl Compass to Brune on the quay and mentions the drowned house beneath the lighthouse.",
        "depuis": "demo-route",
        "prerequis": [
          "Heard the third bell",
          "Carrying the Mother-of-Pearl Compass"
        ]
      },
      {
        "id": "demo-signal",
        "titre": "Malo’s Secret",
        "texte": "Spot the signal from the gallery of the Low Lighthouse.",
        "suivants": [],
        "type": "envers",
        "lieu": "phare",
        "personnages": [
          "malo"
        ],
        "etat": "relire",
        "histoire": "Spot the signal from the gallery of the Low Lighthouse.",
        "depuis": "demo-seuil",
        "prerequis": [
          "Found Malo"
        ]
      }
    ]
  },
  {
    "id": "acte-2",
    "kicker": "Act II",
    "titre": "The Drowned House",
    "resume": "The seabed becomes a map.",
    "statut": "decide",
    "noeuds": [
      {
        "id": "demo-toit",
        "titre": "The Copper Roof",
        "texte": "Iris spots a chimney beneath the surface.",
        "suivants": [
          "demo-plongee"
        ],
        "type": "scene",
        "lieu": "phare",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris spots a chimney beneath the surface."
      },
      {
        "id": "demo-plongee",
        "titre": "The Final Minute",
        "texte": "Malo and Iris dive together.",
        "suivants": [],
        "type": "fin",
        "lieu": "port",
        "personnages": [
          "iris",
          "malo"
        ],
        "etat": "relire",
        "histoire": "Malo and Iris dive together."
      }
    ]
  },
  {
    "id": "epilogue",
    "kicker": "Epilogue",
    "titre": "The Eighth Minute",
    "resume": "A new route for the Watchers.",
    "statut": "decide",
    "noeuds": [
      {
        "id": "demo-choix",
        "titre": "The Morning Map",
        "texte": "Iris must decide what becomes of her map.",
        "suivants": [
          "demo-retour",
          "demo-secret"
        ],
        "type": "choix",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris must decide what becomes of her map."
      },
      {
        "id": "demo-retour",
        "titre": "The Harbor at Dawn",
        "texte": "In Saltport, Iris finally draws her island on the Watchers’ chart under Brune’s gaze.",
        "suivants": [],
        "type": "fin",
        "lieu": "port",
        "personnages": [
          "iris",
          "brune"
        ],
        "etat": "relire",
        "histoire": "In Saltport, Iris finally draws her island on the Watchers’ chart. Brune sets her dividers beside the still-wet ink and nods."
      },
      {
        "id": "demo-secret",
        "titre": "The Secret Fold",
        "texte": "Iris entrusts her drawing to Malo and folds the map away.",
        "suivants": [],
        "type": "fin",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris entrusts her drawing to Malo and folds the map away."
      }
    ]
  }
];
