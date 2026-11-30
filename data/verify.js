// Recomputes every figure quoted in the visual story from ddf_network.json.
// Run: node data/verify.js   (writes data/verified_figures.json)
const fs = require("fs");
const path = require("path");
const D = JSON.parse(fs.readFileSync(path.join(__dirname, "ddf_network.json"), "utf8"));

const partners = new Map();
for (const p of D.programs) {
  const seen = new Set();
  for (const name of p.partners) {
    if (seen.has(name)) throw new Error(`Duplicate partner ${name} in ${p.id}`);
    seen.add(name);
    if (!partners.has(name)) partners.set(name, { name, programs: [], areas: new Set(), first: Infinity });
    const r = partners.get(name);
    r.programs.push(p.id); r.areas.add(p.area); r.first = Math.min(r.first, p.year);
  }
}
const list = [...partners.values()];
const byArea = {};
for (const a of D.areas) {
  const progs = D.programs.filter(p => p.area === a.id);
  byArea[a.id] = {
    programs: progs.length,
    partners: list.filter(r => r.areas.has(a.id)).length,
    stated_total: progs.reduce((s, p) => s + (p.program_total || 0), 0),
    programs_with_total: progs.filter(p => p.program_total).length
  };
}
const totals = D.programs.filter(p => p.program_total);
const sumTotals = totals.reduce((s, p) => s + p.program_total, 0);
const hai = D.programs.find(p => p.id === "humanityai");
const others = totals.filter(p => p.id !== "humanityai");
const othersSum = others.reduce((s, p) => s + p.program_total, 0);
const repeat = list.filter(r => r.programs.length > 1).sort((a, b) => b.programs.length - a.programs.length);
const multi = list.filter(r => r.areas.size > 1);
const yearsCum = {};
for (let y = 2008; y <= 2026; y++) {
  yearsCum[y] = {
    programs: D.programs.filter(p => p.year <= y).length,
    partners: list.filter(r => r.first <= y).length
  };
}
const perProgram = D.programs.map(p => ({
  id: p.id, year: p.year, area: p.area, partners: p.partners.length,
  total: p.program_total, per_funder: p.program_total ? Math.round(p.program_total / (p.partners.length + 1)) : null
}));

const out = {
  programs: D.programs.length,
  partners: list.length,
  partner_links: D.programs.reduce((s, p) => s + p.partners.length, 0),
  with_endowment: list.filter(r => D.endowments[r.name]).length,
  endowment_keys_unmatched: Object.keys(D.endowments).filter(k => !partners.has(k)),
  by_area: byArea,
  arts_share_of_partners: +(byArea.arts.partners / list.length * 100).toFixed(1),
  programs_with_stated_total: totals.length,
  sum_stated_totals: sumTotals,
  humanity_ai_share_of_stated: +(hai.program_total / sumTotals * 100).toFixed(1),
  humanity_ai_vs_all_others: +(hai.program_total / othersSum).toFixed(1),
  others_sum: othersSum,
  per_program: perProgram,
  repeat_partners: repeat.map(r => ({ name: r.name, programs: r.programs, areas: [...r.areas] })),
  multi_area_partners: multi.map(r => ({ name: r.name, areas: [...r.areas] })),
  cumulative_by_year: yearsCum
};
fs.writeFileSync(path.join(__dirname, "verified_figures.json"), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ ...out, per_program: undefined, cumulative_by_year: undefined }, null, 1));
console.table(perProgram);
