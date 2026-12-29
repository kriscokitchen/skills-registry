#!/usr/bin/env node
/**
 * bump.mjs — быстрое обновление версии и changelog навыка в skills.json.
 *
 * Примеры:
 *   node scripts/bump.mjs taste-me 2.3.1 "Новое правило контраста" "Ускорен линтер"
 *   node scripts/bump.mjs son-of-orchestrator 3.3.0 --breaking "Новый формат дашборда"
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const registryPath = path.resolve(__dirname, '..', 'skills.json');

const rawArgs = process.argv.slice(2);
const breaking = rawArgs.includes('--breaking');
const args = rawArgs.filter((a) => a !== '--breaking');

if (args.length < 2) {
  console.error('Использование: node scripts/bump.mjs <skill-name> <version> [--breaking] ["изменение 1" ...]');
  process.exit(1);
}

const [skillName, rawVersion, ...highlights] = args;
const version = rawVersion.replace(/^v/i, '').trim();

if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`Некорректный формат semver: "${rawVersion}". Ожидается X.Y.Z (например, 2.3.1).`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
if (!data.skills || !data.skills[skillName]) {
  console.error(`Навык "${skillName}" не найден в skills.json. Доступные: ${Object.keys(data.skills || {}).join(', ')}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const entry = data.skills[skillName];
const prevVersion = entry.version;

entry.version = version;
entry.released = today;
entry.breaking = breaking;
if (highlights.length > 0) {
  entry.highlights = highlights.slice(0, 4);
}
data.updated_at = today;

fs.writeFileSync(registryPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log(`Обновлён ${skillName}: ${prevVersion} -> ${version} (${today})`);
if (highlights.length > 0) {
  for (const item of entry.highlights) {
    console.log(`  - ${item}`);
  }
}
console.log('\nДальше: git add skills.json && git commit -m "release(' + skillName + '): v' + version + '" && git push');
