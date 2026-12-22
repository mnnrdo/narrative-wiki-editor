// Exports the wiki scenario and lore entries to clean Markdown.
// Usage: node source/exporter.js [output_dir] [--lang=fr|en] [--include-edits] [--include-revisions]
const fs = require("fs"), path = require("path"), vm = require("vm");
const args = process.argv.slice(2);
let out = __dirname, lang = "fr", includeEdits = false, includeRevs = false;
for (const a of args) {
  if (a.startsWith("--lang=")) lang = a.slice(7).toLowerCase() === "en" ? "en" : "fr";
  else if (a === "--include-edits") includeEdits = true;
  else if (a === "--include-revisions") includeRevs = true;
  else if (!a.startsWith("--")) out = a;
}
const d = __dirname;
const ctx = {}; vm.createContext(ctx);
const fichesFile = lang === "en" ? "fiches_en.js" : "fiches.js";
const scenFile = lang === "en" ? "scenario_en.js" : "scenario.js";
const catVar = lang === "en" ? "CATEGORIES_EN" : "CATEGORIES";
const fichesVar = lang === "en" ? "FICHES_EN" : "FICHES";
const scenVar = lang === "en" ? "SCENARIO_EN" : "SCENARIO";
vm.runInContext(fs.readFileSync(path.join(d, fichesFile), "utf8") + `\n;this.CATEGORIES=${catVar};this.FICHES=${fichesVar};`, ctx);
vm.runInContext(fs.readFileSync(path.join(d, scenFile), "utf8") + `\n;this.SCENARIO=${scenVar};`, ctx);
let { CATEGORIES, FICHES, SCENARIO } = ctx;

if (includeEdits) {
  const editsPath = path.join(d, "local_edits.json");
  if (fs.existsSync(editsPath)) {
    const edits = JSON.parse(fs.readFileSync(editsPath, "utf8"));
    const scenEdits = edits.scenario || {};
    SCENARIO = SCENARIO.map(a => {
      const ov = scenEdits[`${lang}::${a.id}`] || scenEdits[`${lang}:${a.id}`] || (lang === "fr" ? scenEdits[a.id] : null);
      if (ov && Array.isArray(ov.noeuds)) return Object.assign({}, a, { noeuds: ov.noeuds, statut: ov.statut || a.statut });
      return a;
    });
    const ficheEdits = edits.fiches || {};
    for (const [id, x] of Object.entries(ficheEdits)) {
      if (x && !FICHES.some(f => f.id === id)) {
        FICHES.push({ id, nom: x.nom || id, cat: CATEGORIES[x.cat] ? x.cat : Object.keys(CATEGORIES)[0], statut: "perso", alias: x.alias || [], resume: x.resume || "", infos: {}, texte: x.texte || "" });
      }
    }
  }
}

const en = lang === "en";
const ETATS = en
  ? { idee: "Idea", encours: "In progress", relire: "Drafted, to review", valide: "Approved" }
  : { idee: "Idée", encours: "En cours", relire: "Écrit, à relire", valide: "Validé" };
const TYPES = en
  ? { scene: "Scene", choix: "Player choice", fin: "Ending", envers: "◈ Hidden POV" }
  : { scene: "Scène", choix: "Choix du joueur", fin: "Fin", envers: "◈ Envers du vitrail" };
const STATUTS = en
  ? { decide: "Decided", piste: "Draft", proposition: "Proposal", perso: "Added" }
  : { decide: "Décidé", piste: "Piste", proposition: "Proposition", perso: "Ajoutée" };
const date = new Date().toISOString().slice(0, 16).replace("T", " ");
const ordered = ns => {
  const dp = {}; ns.forEach(n => dp[n.id] = 0);
  for (let i = 0; i < ns.length; i++) {
    ns.forEach(n => { if (n.depuis && dp[n.depuis] != null && dp[n.depuis] > dp[n.id]) dp[n.id] = dp[n.depuis]; });
    ns.forEach(n => (n.suivants || []).forEach(s => { if (dp[s] != null && dp[s] < dp[n.id] + 1 && dp[n.id] < ns.length) dp[s] = dp[n.id] + 1; }));
  }
  return ns.map((n, i) => [n, i]).sort((a, b) => dp[a[0].id] - dp[b[0].id] || a[1] - b[1]).map(x => x[0]);
};

let s = en
  ? `# Scenario, step by step\n\nGenerated from the Narrative Wiki Editor (${date} UTC).\n`
  : `# Le scénario, étape par étape\n\nGénéré à partir du wiki (${date} UTC).\n`;
for (const a of SCENARIO) {
  const ns = a.noeuds || [], by = id => ns.find(n => n.id === id);
  s += `\n## ${a.kicker} : ${a.titre}\n\n` + (a.resume ? a.resume + "\n" : "");
  for (const n of ordered(ns)) {
    const kindLbl = n.type === "envers" ? TYPES.envers : (n.depuis ? (en ? "Side quest" : "Quête secondaire") : (TYPES[n.type] || n.type));
    const meta = [kindLbl, (en ? "Status: " : "État : ") + (ETATS[n.etat] || ETATS.idee)];
    if (n.depuis && by(n.depuis)) meta.push((en ? "Optional · Starts from: " : "Facultative · À partir de : ") + by(n.depuis).titre);
    const nx = (n.suivants || []).map(x => (by(x) || {}).titre).filter(Boolean);
    if (nx.length) meta.push((en ? "Leads to: " : "Mène à : ") + nx.join(" ; "));
    if (n.retour && by(n.retour)) meta.push((en ? "Retries at: " : "Recommence à : ") + by(n.retour).titre);
    s += `\n### ${n.titre}\n\n${meta.join(" · ")}\n`;
    if (n.prerequis && n.prerequis.length) s += `\n${en ? "Prerequisites:" : "Prérequis :"}\n` + n.prerequis.map(p => `- ${p}`).join("\n") + "\n";
    if (n.texte) s += `\n${en ? "Summary: " : "Résumé : "}${n.texte}\n`;
    if (n.histoire) s += `\n${n.histoire.trim()}\n`;
    if (includeRevs && n.premium) s += `\n#### ${en ? "Revised Version" : "Version révisée"}\n\n${n.premium.trim()}\n`;
    if (includeRevs && Array.isArray(n.revisions) && n.revisions.length) {
      s += `\n#### ${en ? "Revision Notes" : "Notes de révision"}\n` + n.revisions.map(r => `- (${r.date || ""}) ${r.reason || ""}: \`${r.before || ""}\` → \`${r.after || ""}\``).join("\n") + "\n";
    }
  }
}

let f = en
  ? "# Lore Encyclopedia\n\nGenerated from the Narrative Wiki Editor. Statuses: Decided, Draft, Proposal, Added.\n"
  : "# Les fiches du wiki\n\nGénéré à partir du wiki. Statuts : Décidé, Piste (à écrire), Proposition (à valider), Ajoutée.\n";
for (const c of Object.keys(CATEGORIES)) {
  const l = FICHES.filter(x => x.cat === c); if (!l.length) continue;
  f += `\n## ${CATEGORIES[c]}\n`;
  for (const x of l) {
    f += `\n### ${x.nom} (${STATUTS[x.statut] || x.statut})\n\n` + (x.resume ? x.resume + "\n\n" : "");
    for (const [k, v] of Object.entries(x.infos || {})) f += `- ${k} : ${v}\n`;
    if ((x.alias || []).length) f += `- ${en ? "Also known as: " : "Aussi appelé : "}${x.alias.join(", ")}\n`;
    f += `\n${String(x.texte || "").replace(/^### /gm, "#### ").trim()}\n`;
  }
}

const scenOut = path.join(out, lang === "en" ? "scenario_step_by_step_en.md" : "scenario_etape_par_etape.md");
const fichesOut = path.join(out, lang === "en" ? "lore_entries_en.md" : "fiches.md");
fs.writeFileSync(scenOut, s, "utf8");
fs.writeFileSync(fichesOut, f, "utf8");
console.log("ok", scenOut, fichesOut);
