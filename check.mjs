// Checks tips.json with the site's own rules (worker/tip.js in the site checkout), so a tip that the
// site would drop never gets pushed. Usage: node check.mjs [path to worker/tip.js]
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const site = process.argv[2] || 'C:/Users/marco/Documents/Codex/2026-11-28/w/work/recovered-presets-restart/.sites-checkout/worker/tip.js';
const { parseTips, currentTip } = await import(pathToFileURL(site).href);
const data = JSON.parse(readFileSync(new URL('./tips.json', import.meta.url), 'utf8'));
const kept = parseTips(data);
const ids = data.tips.map(tip => tip.id);
const dropped = ids.filter(id => !kept.some(tip => tip.id === id));
if (new Set(ids).size !== ids.length) throw new Error('tips.json repeats an id');
for (const tip of kept) {
  const missing = ['en', 'de', 'es'].filter(language => !tip.text[language]);
  if (missing.length) throw new Error(`${tip.id} has no valid ${missing.join(', ')} text`);
}
if (dropped.length) throw new Error(`the site would drop: ${dropped.join(', ')}`);
const now = currentTip(kept);
console.log(`ok: ${kept.length} tips; showing now: ${now ? now.id : 'none'}; newest: ${kept.at(-1)?.id}`);
