# Tip of the day

`tips.json` feeds the "Tip of the day" strip under the gtavihdrsettings.xyz homepage header.
The site reads it from this branch and shows the newest tip whose `start` has passed (for three days at most).

A scheduled Claude task on Marco's PC adds one tip a day before 07:00 London time.
Each tip: `id` (lowercase letters, digits, dashes), `start` (ISO time), `title` and `text` in en/de/es
(plain text, up to 80 and 240 characters), `source` (`label` and an https link on x.com, reddit.com,
youtube.com or gtaforums.com), and `found` (every page used to confirm it). Run `node check.mjs` before pushing.
