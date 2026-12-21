// Exporte le wiki en Markdown lisible (pour le dépôt ou pour un autre Claude).
// node exporter.js [dossier_sortie]  -> scenario_etape_par_etape.md + fiches.md
// Lit scenario.js et fiches.js à côté de ce script (les sources, après la recopie).
const fs = require("fs"), path = require("path"), vm = require("vm");
const d = __dirname, out = process.argv[2] || d;
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(d, "fiches.js"), "utf8") + "\n;this.CATEGORIES=CATEGORIES;this.FICHES=FICHES;", ctx);
vm.runInContext(fs.readFileSync(path.join(d, "scenario.js"), "utf8") + "\n;this.SCENARIO=SCENARIO;", ctx);
const { CATEGORIES, FICHES, SCENARIO } = ctx;
const ETATS = { idee: "Idée", encours: "En cours", relire: "Écrit, à relire", valide: "Validé" };
const TYPES = { scene: "Scène", choix: "Choix du joueur", fin: "Fin" };
const STATUTS = { decide: "Décidé", piste: "Piste", proposition: "Proposition", perso: "Ajoutée" };
const date = new Date().toISOString().slice(0, 16).replace("T", " ");
const ordered = ns => { const dp = {}; ns.forEach(n => dp[n.id] = 0);
  for (let i = 0; i < ns.length; i++) { ns.forEach(n => { if (n.depuis && dp[n.depuis] != null && dp[n.depuis] > dp[n.id]) dp[n.id] = dp[n.depuis] });
    ns.forEach(n => (n.suivants || []).forEach(s => { if (dp[s] != null && dp[s] < dp[n.id] + 1 && dp[n.id] < ns.length) dp[s] = dp[n.id] + 1 })) }
  return ns.map((n, i) => [n, i]).sort((a, b) => dp[a[0].id] - dp[b[0].id] || a[1] - b[1]).map(x => x[0]) };
let s = "# Le scénario, étape par étape\n\nGénéré à partir du wiki, ne pas modifier à la main. Recopie du " + date + " (UTC).\n";
for (const a of SCENARIO) {
  const ns = a.noeuds || [], by = id => ns.find(n => n.id === id);
  s += "\n## " + a.kicker + " : " + a.titre + "\n\n" + (a.resume ? a.resume + "\n" : "");
  for (const n of ordered(ns)) {
    const meta = [n.depuis ? "Quête secondaire" : (TYPES[n.type] || n.type), "État : " + (ETATS[n.etat] || "Idée")];
    if (n.depuis && by(n.depuis)) meta.push("Facultative · Peut commencer à partir de : " + by(n.depuis).titre);
    const nx = (n.suivants || []).map(x => (by(x) || {}).titre).filter(Boolean); if (nx.length) meta.push("Mène à : " + nx.join(" ; "));
    if (n.retour && by(n.retour)) meta.push("Le joueur recommence à : " + by(n.retour).titre);
    s += "\n### " + n.titre + "\n\n" + meta.join(" · ") + "\n";
    if (n.prerequis && n.prerequis.length) s += "\nPrérequis :\n" + n.prerequis.map(p => "- " + p).join("\n") + "\n";
    if (n.texte) s += "\nRésumé : " + n.texte + "\n";
    if (n.histoire) s += "\n" + n.histoire.trim() + "\n";
  }
}
let f = "# Les fiches du wiki\n\nGénéré à partir du wiki, ne pas modifier à la main. Statuts : Décidé, Piste (à écrire), Proposition (idée du Claude, à valider).\n";
for (const c of Object.keys(CATEGORIES)) {
  const l = FICHES.filter(x => x.cat === c); if (!l.length) continue;
  f += "\n## " + CATEGORIES[c] + "\n";
  for (const x of l) {
    f += "\n### " + x.nom + " (" + (STATUTS[x.statut] || x.statut) + ")\n\n" + (x.resume ? x.resume + "\n\n" : "");
    for (const [k, v] of Object.entries(x.infos || {})) f += "- " + k + " : " + v + "\n";
    if ((x.alias || []).length) f += "- Aussi appelé : " + x.alias.join(", ") + "\n";
    f += "\n" + String(x.texte || "").replace(/^### /gm, "#### ").trim() + "\n";
  }
}
fs.writeFileSync(path.join(out, "scenario_etape_par_etape.md"), s);
fs.writeFileSync(path.join(out, "fiches.md"), f);
console.log("ok", path.join(out, "scenario_etape_par_etape.md"), path.join(out, "fiches.md"));
