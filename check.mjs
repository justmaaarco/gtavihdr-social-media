// Checks tips.json with the site's own rules (worker/tip.js in the site checkout), so a tip that the
// site would drop never gets pushed. Usage: node check.mjs [path to worker/tip.js]
import { existsSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// The site checkout's copy once the banner is merged there, else the branch it was built on.
const work = 'C:/Users/marco/Documents/Codex/2026-11-28/w/work/recovered-presets-restart';
const site = process.argv[2] || [`${work}/.sites-checkout/worker/tip.js`, `${work}/tip-20261205/worker/tip.js`].find(path => existsSync(path));
if (!site) throw new Error('worker/tip.js not found; pass its path');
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
