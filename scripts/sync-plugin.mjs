#!/usr/bin/env node
/**
 * sync-plugin.mjs. This repo is the GitHub copy of the PaidSync plugin that paidsync.ai serves at
 * https://paidsync.ai/.claude-plugin/marketplace.json. The plugin is BUILT in the paidsync-ai repo
 * (scripts/gen-connect-install.mjs), from the same skill files paidsync.ai publishes at
 * /.well-known/skills. Nothing here is typed twice: this script reads that build at a git ref,
 * refuses it unless its bytes match the sha256 its own marketplace.json publishes, and writes it.
 *
 * Owned by this script, never edit by hand:
 *   skills/**                                          byte-identical to the build
 *   .claude-plugin/plugin.json                         the build's manifest, description replaced (below)
 *   .claude-plugin/marketplace.json                    the same entry, with source "./"
 *   README.md between the GEN:plugin-readme markers    the skill list, read from each SKILL.md
 * A skill folder the build no longer carries is removed, so skills/ is always exactly the build.
 *
 * ONE DELIBERATE DIFFERENCE (Ahmed approved, 2026-09-24, Claude reach plan move 6). This copy has
 * NO .mcp.json. Claude Code ranks a plugin's server above a claude.ai connector with the same URL
 * and hides the connector (https://code.claude.com/docs/en/mcp), which would move users off the
 * connector that Claude's directory counts. So this plugin carries the skills only and the user
 * connects PaidSync.ai from Claude's connector directory. A .mcp.json here is drift.
 *
 * 13 Dec 2026 (plugin 1.0.7, paidsync-ai #2107): the manifest now declares the connector in
 * plugin.json mcpServers, like PaidSync/paidsync-ads-skills, so a claude.ai install brings it. Still
 * no .mcp.json. GITHUB_ONLY skills (the start-here skill) live only in this copy and are kept.
 *
 * Run:  node scripts/sync-plugin.mjs <paidsync-ai checkout> [git ref, default HEAD]
 *       node scripts/sync-plugin.mjs --check <paidsync-ai checkout> [ref]   exit 1 on any drift
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const CHECK = args[0] === '--check';
if (CHECK) args.shift();
const [SRC, REF = 'HEAD'] = args;
if (!SRC) { console.error('usage: node scripts/sync-plugin.mjs [--check] <paidsync-ai checkout> [git ref]'); process.exit(2); }
const PLUGIN = 'paidsync';
const START = '<!-- GEN:plugin-readme:start. Written by scripts/sync-plugin.mjs, do not edit by hand. -->';
const END = '<!-- GEN:plugin-readme:end -->';
if (REF.startsWith('-')) throw new Error(`refusing ref "${REF}": a ref may not start with -`);
const gitShowAt = (rel) => execFileSync('git', ['-C', SRC, 'show', '--end-of-options', `${REF}:${rel}`], { maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] });
// Since the 15 Nov 2026 page-source move, paidsync-ai keeps served files under web/pages/ (its web/source-map.json maps
// .claude-plugin/* there). Read the old root path first, then the new one.
const gitShow = (rel) => { try { return gitShowAt(rel); } catch { return gitShowAt(`web/pages/${rel}`); } };
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

// 1. The build, checked against the digest paidsync.ai publishes for it.
const served = JSON.parse(gitShow('.claude-plugin/marketplace.json').toString('utf8'));
const entry = served.plugins.find((p) => p.name === PLUGIN);
if (!entry || entry.source?.source !== 'archive') throw new Error(`no archive entry named "${PLUGIN}" in ${REF}:.claude-plugin/marketplace.json`);
const zipRel = `.claude-plugin/${path.basename(new URL(entry.source.url).pathname)}`;
const zip = gitShow(zipRel);
if (sha256(zip) !== entry.source.sha256) throw new Error(`${REF}:${zipRel} is sha256 ${sha256(zip)}, but marketplace.json publishes ${entry.source.sha256}`);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'paidsync-plugin-'));
fs.writeFileSync(path.join(tmp, 'plugin.zip'), zip);
execFileSync('unzip', ['-q', path.join(tmp, 'plugin.zip'), '-d', path.join(tmp, 'x')]);
const built = {};
(function walk(dir, rel = '') {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) walk(path.join(dir, e.name), r); else if (e.isFile()) built[r] = fs.readFileSync(path.join(dir, e.name)); else throw new Error(`the build has a link or special file: ${r}`);
  }
})(path.join(tmp, 'x'));
const SKILL_PATH = /^skills\/[a-z0-9][a-z0-9-]*(\/[A-Za-z0-9][A-Za-z0-9._-]*)+$/;
for (const r of Object.keys(built)) if (r.startsWith('skills/') && !SKILL_PATH.test(r)) throw new Error(`the build carries ${r}, which is not a plain skill file path`);
fs.rmSync(tmp, { recursive: true, force: true });
for (const need of ['.claude-plugin/plugin.json', 'README.md']) if (!built[need]) throw new Error(`the build has no ${need}`);
const DESCRIPTION = 'Connects Claude to your own Google Ads, Meta, LinkedIn, TikTok, Microsoft Advertising and other ad accounts, plus GA4, Tag Manager, Search Console and Merchant Center, through the PaidSync connector it brings. Eleven skills: a start-here guide, search terms cleanup, Meta audit, creative fatigue, campaign check, tracking health, waste across channels, what needs attention, results recap, budget pacing and competitor ads. Claude is instructed to change an account only after your yes.';
const GITHUB_ONLY = ['skills/paidsync/SKILL.md'];
const MANIFEST_EXTRA = { homepage: 'https://paidsync.ai/connect', repository: 'https://github.com/PaidSync/paidsync-skill', license: 'MIT', privacyPolicyUrl: 'https://paidsync.ai/privacy', termsOfServiceUrl: 'https://paidsync.ai/terms', skills: './skills', mcpServers: { paidsync: { type: 'http', url: 'https://mcp.paidsync.ai/mcp' } }, supportUrl: 'https://github.com/PaidSync/paidsync-skill/issues' };

// 2. What this repo must hold.
const want = {};
for (const [rel, data] of Object.entries(built)) if (rel.startsWith('skills/')) want[rel] = data;
want['.claude-plugin/plugin.json'] = Buffer.from(JSON.stringify({ ...JSON.parse(built['.claude-plugin/plugin.json'].toString('utf8')), description: DESCRIPTION, ...MANIFEST_EXTRA }, null, 2) + '\n');
for (const r of GITHUB_ONLY) if (fs.existsSync(path.join(ROOT, r))) want[r] = fs.readFileSync(path.join(ROOT, r));
const { source: _served, ...plugin } = entry;
want['.claude-plugin/marketplace.json'] = Buffer.from(JSON.stringify({
  name: served.name, owner: served.owner,
  description: 'PaidSync\'s plugin marketplace for Claude Code, from the PaidSync/paidsync-skill GitHub repo.',
  plugins: [{ ...plugin, description: DESCRIPTION, homepage: MANIFEST_EXTRA.homepage, source: './' }],
}, null, 2) + '\n');
const skillLines = Object.keys(want).filter((r) => /^skills\/[^/]+\/SKILL\.md$/.test(r)).sort().map((r) => {
  const fm = want[r].toString('utf8').match(/^---\n([\s\S]*?)\n---/);
  const f = (k) => (fm && (fm[1].match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm')) || [])[1] || '').trim().replace(/^["']|["']$/g, '');
  if (!f('name') || !f('description')) throw new Error(`${r} has no name or description in its frontmatter`);
  return `- \`/${PLUGIN}:${f('name')}\`. ${f('description')}`;
});
const body = `## The skills\n\n${skillLines.join('\n')}`;
const stamp = `The ten task skills are byte-identical to the ones in ${entry.source.url} (version ${entry.version}, sha256 \`${entry.source.sha256}\`). The \`paidsync\` start-here skill exists only in this copy. This copy declares the PaidSync connector in \`.claude-plugin/plugin.json\` instead of a \`.mcp.json\` file.`;
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const [a, b] = [readme.indexOf(START), readme.indexOf(END)];
if (a < 0 || b < a) throw new Error('README.md is missing the GEN:plugin-readme markers');
want['README.md'] = Buffer.from(`${readme.slice(0, a)}${START}\n${body}\n\n${stamp}\n${readme.slice(b)}`);

// 3. Compare, then write or report.
const drift = [];
for (const [rel, data] of Object.entries(want)) {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p) || !fs.readFileSync(p).equals(data)) drift.push(`${fs.existsSync(p) ? 'differs' : 'missing'}  ${rel}`);
}
const stale = [];
(function walk(dir, rel) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(path.join(dir, e.name), r); else if (!want[r]) stale.push(r);
  }
})(path.join(ROOT, 'skills'), 'skills');
for (const r of stale) drift.push(`not in the build  ${r}`);
if (fs.existsSync(path.join(ROOT, '.mcp.json'))) drift.push('must not exist  .mcp.json (this copy uses the claude.ai connector)');
if (CHECK) {
  if (drift.length) { console.error(`plugin drift against ${SRC} @ ${REF}:\n  ${drift.join('\n  ')}`); process.exit(1); }
  console.log(`in sync with ${SRC} @ ${REF} (sha256 ${entry.source.sha256.slice(0, 12)})`);
  process.exit(0);
}
for (const [rel, data] of Object.entries(want)) { fs.mkdirSync(path.dirname(path.join(ROOT, rel)), { recursive: true }); fs.writeFileSync(path.join(ROOT, rel), data); }
for (const r of stale) fs.rmSync(path.join(ROOT, r));
fs.rmSync(path.join(ROOT, '.mcp.json'), { force: true });
console.log(drift.length ? `wrote ${drift.length} change(s):\n  ${drift.join('\n  ')}` : 'already in sync');
