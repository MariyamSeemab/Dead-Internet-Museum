#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

function readJson(p) {
  const raw = fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '');
  return JSON.parse(raw);
}

function exists(p) {
  try { fs.accessSync(p); return true; } catch { return false; }
}

const metadataPath = path.join(root, 'public', 'metadata.json');
const mainPath = path.join(root, 'src', 'main.ts');
const exhibitsDir = path.join(root, 'public', 'exhibits');

if (!exists(metadataPath)) errors.push(`Missing ${path.relative(root, metadataPath)}`);
if (!exists(mainPath)) errors.push(`Missing ${path.relative(root, mainPath)}`);
if (!exists(exhibitsDir)) errors.push(`Missing ${path.relative(root, exhibitsDir)}`);

const main = exists(mainPath) ? fs.readFileSync(mainPath, 'utf8') : '';
const metadata = exists(metadataPath) ? readJson(metadataPath) : [];

// Parse customExhibitFolders mapping from main.ts (simple regex, best-effort)
const folderMap = new Map();
const mapBlockMatch = main.match(/const customExhibitFolders:\s*Record<string,\s*string>\s*=\s*\{([\s\S]*?)\};/);
if (mapBlockMatch) {
  const re = /'([^']+)'\s*:\s*'([^']+)'/g;
  let m;
  while ((m = re.exec(mapBlockMatch[1]))) folderMap.set(m[1], m[2]);
} else {
  warnings.push('Could not parse customExhibitFolders from src/main.ts; mapping checks limited.');
}

function legacyKey(file) {
  const match = String(file).match(/^0*(\d+)/i);
  if (!match) return null;
  const n = parseInt(match[1], 10);
  if (Number.isNaN(n)) return null;
  const padded = String(n).padStart(2, '0');
  for (const k of [`${padded}.jpg`, `${padded}.jpeg`, `${n}.jpg`, `${n}.jpeg`]) {
    if (folderMap.has(k)) return k;
  }
  return null;
}

function humanize(file) {
  return String(file)
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[_-]?/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
    .trim();
}

const referencedFolders = new Set();
for (const art of metadata) {
  const file = art?.file;
  if (!file) { errors.push('metadata entry missing file'); continue; }
  const lk = legacyKey(file);
  const folder = folderMap.get(file) ?? (lk ? folderMap.get(lk) : undefined);
  if (!folder) {
    // auto-exhibit fallback is allowed by design, but warn
    warnings.push(`No explicit folder mapping for ${file} (will use auto-exhibit fallback)`);
    continue;
  }
  referencedFolders.add(folder);
  const entry = path.join(exhibitsDir, folder, 'entry.html');
  if (!exists(entry)) errors.push(`Missing exhibit entry: public/exhibits/${folder}/entry.html (for ${file})`);
}

// Check exhibit dirs for entry.html
if (exists(exhibitsDir)) {
  for (const dir of fs.readdirSync(exhibitsDir, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const entry = path.join(exhibitsDir, dir.name, 'entry.html');
    const ignored = ['template', 'flash-games'];
    if (!exists(entry) && !ignored.includes(dir.name)) warnings.push(`Exhibit folder missing entry.html: public/exhibits/${dir.name}/`);
    if (!referencedFolders.has(dir.name) && !ignored.includes(dir.name)) {
      warnings.push(`Unreferenced exhibit folder: public/exhibits/${dir.name}/`);
    }
  }
}

// Basic placeholder scan in manifests
for (const dir of exists(exhibitsDir) ? fs.readdirSync(exhibitsDir, { withFileTypes: true }) : []) {
  if (!dir.isDirectory()) continue;
  const manifest = path.join(exhibitsDir, dir.name, 'manifest.json');
  if (!exists(manifest)) continue;
  try {
    const m = readJson(manifest);
    for (const [k, v] of Object.entries(m)) {
      if (typeof v === 'string' && /coming soon|tbd|lorem ipsum/i.test(v)) {
        errors.push(`Placeholder text in public/exhibits/${dir.name}/manifest.json field "${k}"`);
      }
    }
    if (Array.isArray(m.yearsActive)) {
      const [a, b] = m.yearsActive;
      if (!(Number.isInteger(a) && Number.isInteger(b) && a <= b && b <= 2026)) {
        errors.push(`Invalid yearsActive in public/exhibits/${dir.name}/manifest.json`);
      }
    }
  } catch (e) {
    errors.push(`Invalid JSON: public/exhibits/${dir.name}/manifest.json`);
  }
}

// Scan source-defined manifests in src/main.ts (techExhibitMap / exhibitMap)
function scanSourceManifestBlock(blockName) {
  const blockMatch = main.match(new RegExp(`const\\s+${blockName}\\s*(?::[^=]+)?=\\s*\\{([\\s\\S]*?)\\n\\};`));
  if (!blockMatch) return;
  const block = blockMatch[1];
  const placeholderRe = /(['"`])([^'"`]*?(?:coming soon|tbd|lorem ipsum)[^'"`]*?)\1/gi;
  let m;
  while ((m = placeholderRe.exec(block))) {
    errors.push(`Placeholder text in src/main.ts ${blockName}: ${m[2].slice(0, 80)}`);
  }
  const yearsRe = /yearsActive\s*:\s*\[\s*(-?\d+)\s*,\s*(-?\d+)\s*\]/g;
  while ((m = yearsRe.exec(block))) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    if (!(Number.isInteger(a) && Number.isInteger(b) && a <= b && b <= 2026)) {
      errors.push(`Invalid yearsActive in src/main.ts ${blockName}: [${a}, ${b}]`);
    }
  }
}
scanSourceManifestBlock('techExhibitMap');
scanSourceManifestBlock('exhibitMap');

console.log(`Exhibit validation: ${errors.length} error(s), ${warnings.length} warning(s)`);
for (const w of warnings) console.log(`WARN: ${w}`);
for (const e of errors) console.log(`ERROR: ${e}`);
process.exit(errors.length ? 1 : 0);
