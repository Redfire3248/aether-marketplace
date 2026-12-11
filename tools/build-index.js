// Builds index.json from the extensions/ folders and checks each one. Run: node tools/build-index.js
// (the check alone: node tools/build-index.js --check, which CI runs on every pull request)
// It also runs each main.js with the tests' fake Aether to see what it adds. Themes and pet skins are only data, so
// they are written into extension.json ("themes", "skins"): the native apps (Aether 2, Game Maker, Aether Lab) use
// them from there without running any script. Anything else needs main.js to run ("scripts": true).
// A skill pack has no main.js: its skills/<name>/SKILL.md folders (the open skill format) are data too, listed in
// extension.json ("skills"), and every app gives them to its AI agent.
const fs = require('fs');
const path = require('path');
const { load } = require('../tests/fake-aether');

const ROOT = path.join(__dirname, '..');
const EXT = path.join(ROOT, 'extensions');
const FILE_OK = /^(?!.*\.\.)[\w-]+(\.[\w-]+)*(\/[\w-]+(\.[\w-]+)*)*\.(js|json|md|css|png|svg|txt|wav|mp3|ogg)$/i;
const ID_OK = /^[a-z0-9][a-z0-9-]{1,40}$/;
const CATEGORIES = ['Themes', 'Pets', 'Skills', 'Code', 'Web', 'Writing', 'Tools'];
// the apps an extension can say it works in
const APPS = ['aether', 'game-maker', 'lab'];
// the pets every app has (skins for other pets need the extension that adds them, which is a script)
const PETS = ['cat', 'dog', 'fox', 'slime', 'ghost', 'chick'];
const WRITE = !process.argv.includes('--check');
const plain = (v) => JSON.parse(JSON.stringify(v));
const problems = [];
const out = [];

const filesOf = (dir, base = '') => fs.readdirSync(path.join(dir, base), { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? filesOf(dir, path.posix.join(base, d.name)) : [path.posix.join(base, d.name)]));

for (const id of fs.readdirSync(EXT).sort()) {
  const dir = path.join(EXT, id);
  if (!fs.statSync(dir).isDirectory()) continue;
  const bad = (m) => problems.push(`${id}: ${m}`);
  if (!ID_OK.test(id)) bad('the folder name must be lower-case letters, numbers and dashes');
  let man;
  try { man = JSON.parse(fs.readFileSync(path.join(dir, 'extension.json'), 'utf8')); } catch (e) { bad('extension.json is missing or not JSON: ' + e.message); continue; }
  if (man.id !== id) bad(`extension.json "id" must be "${id}"`);
  for (const k of ['name', 'version', 'description', 'author']) if (!man[k] || typeof man[k] !== 'string') bad(`extension.json needs "${k}"`);
  if (man.version && !/^\d+\.\d+\.\d+$/.test(man.version)) bad('"version" is like 1.0.0');
  if (!CATEGORIES.includes(man.category)) bad('"category" is one of: ' + CATEGORIES.join(', '));
  const all = filesOf(dir).sort();
  // screenshots (screenshots/*.png or .webp) are shown on its page; Aether does not download them when it installs
  const SHOT = /^screenshots\/[\w-]+\.(png|webp)$/;
  const screenshots = all.filter((f) => SHOT.test(f)), files = all.filter((f) => !SHOT.test(f));
  if (screenshots.length > 6) bad('more than 6 screenshots');
  for (const f of files) if (!FILE_OK.test(f)) bad(`${f}: only .js .json .md .css .png .svg .txt .wav .mp3 .ogg files`);
  // a skill pack: skills/<name>/SKILL.md, each with a name and a description, and no main.js
  const skillNames = [...new Set(files.filter((f) => /^skills\/[\w-]+\/SKILL\.md$/.test(f)).map((f) => f.split('/')[1]))];
  const isSkills = skillNames.length > 0 && !files.includes(man.main || 'main.js');
  for (const n of isSkills ? skillNames : []) {
    const head = /^---\r?\n([\s\S]*?)\r?\n---/.exec(fs.readFileSync(path.join(dir, 'skills', n, 'SKILL.md'), 'utf8'));
    if (!head || !/^name:\s*\S/m.test(head[1]) || !/^description:\s*\S/m.test(head[1])) bad(`skills/${n}/SKILL.md needs a name and a description at the top`);
  }
  if (isSkills && files.some((f) => f.endsWith('.js'))) bad('a skill pack has no .js files (only its skills\' .md and .txt files)');
  if (!isSkills && !files.includes(man.main || 'main.js')) bad(`its main file (${man.main || 'main.js'}) is missing`);
  if (!files.includes('README.md')) bad('README.md is missing');
  if (files.length > 40) bad('more than 40 files');
  const size = files.reduce((s, f) => s + fs.statSync(path.join(dir, f)).size, 0);
  if (size > 5 * 1024 * 1024) bad('bigger than 5 MB');
  for (const f of files.filter((x) => x.endsWith('.js'))) {
    const code = fs.readFileSync(path.join(dir, f), 'utf8');
    try { new Function(code); } catch (e) { bad(`${f}: ${e.message}`); }
    if (/\beval\s*\(|new Function\s*\(|require\s*\(\s*['"]child_process/.test(code)) bad(`${f}: eval, new Function and child_process are not allowed (use aether.shell.exec)`);
  }
  // what it adds: themes and skins (data), or anything else (scripts)
  let did = null;
  if (!isSkills) try { did = load(id).did; } catch { /* it needs more than the fake Aether has (a page, say): a script */ }
  const themes = did ? plain(did.themes) : [];
  const skins = {};
  if (did) for (const { kind, skins: list } of plain(did.skins)) (skins[kind] = skins[kind] || []).push(...list);
  const onlyData = did && (themes.length || Object.keys(skins).length) && !did.pets.length && !did.status.length && !Object.keys(did.views).length && !Object.keys(did.listeners).length && !did.execs.length;
  const gen = isSkills ? { scripts: false, skills: skillNames } : { scripts: !onlyData, themes: themes.length ? themes : undefined, skins: Object.keys(skins).length ? skins : undefined };
  if (!Array.isArray(man.apps) || !man.apps.length || man.apps.some((a) => !APPS.includes(a))) bad('"apps" lists the apps it works in, from: ' + APPS.join(', '));
  else if (gen.scripts && man.apps.some((a) => a !== 'aether')) bad('it runs a script, which only Aether runs: "apps" is ["aether"]');
  else if (Object.keys(skins).some((k) => !PETS.includes(k)) && man.apps.some((a) => a !== 'aether')) bad('it has skins for a pet from another extension, which only Aether has: "apps" is ["aether"]');
  // the data goes into extension.json (kept in step with main.js)
  const want = { ...man, scripts: gen.scripts, themes: gen.themes, skins: gen.skins, skills: gen.skills };
  if (JSON.stringify(plain(want)) !== JSON.stringify(man)) {
    if (WRITE) fs.writeFileSync(path.join(dir, 'extension.json'), JSON.stringify(plain(want), null, 2) + '\n');
    else bad('extension.json is out of step with main.js: run node tools/build-index.js and commit it');
  }
  const fileList = WRITE ? filesOf(dir).sort().filter((f) => !SHOT.test(f)) : files;
  const total = fileList.reduce((s2, f) => s2 + fs.statSync(path.join(dir, f)).size, 0);
  // a picture for its icon (icon.png or icon.svg), shown on its page
  const image = ['icon.png', 'icon.svg'].find((f) => files.includes(f));
  out.push({ id, name: man.name, version: man.version, author: man.author, description: man.description, icon: man.icon || 'puzzle', image, screenshots: screenshots.length ? screenshots : undefined, tags: man.tags || [], category: man.category, apps: man.apps, scripts: gen.scripts, preview: man.preview || undefined, themes: gen.themes, skins: gen.skins, skills: gen.skills, aether: man.aether || '', files: fileList, size: total });
}

if (problems.length) { console.error('Problems:\n- ' + problems.join('\n- ')); process.exit(1); }
const index = JSON.stringify({ version: 1, extensions: out }, null, 2) + '\n';
const file = path.join(ROOT, 'index.json');
if (process.argv.includes('--check')) {
  const now = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  if (now !== index) { console.error('index.json is out of date: run node tools/build-index.js and commit it'); process.exit(1); }
  console.log(`All ${out.length} extensions are fine.`);
} else { fs.writeFileSync(file, index); console.log(`index.json: ${out.length} extensions`); }
