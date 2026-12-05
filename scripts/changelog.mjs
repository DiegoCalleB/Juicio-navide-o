#!/usr/bin/env node
/**
 * Genera CHANGELOG.md a partir del historial de git: un bloque por día, sin merges.
 *   node scripts/changelog.mjs
 * El historial manda: para que el changelog sea útil, los mensajes de commit se escriben en español, en imperativo y describiendo el efecto.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const out = execFileSync('git', ['log', '--no-merges', '--date=short', '--format=%ad%x09%s'], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const byDay = new Map();
for (const line of out.split('\n')) {
  if (!line.trim()) continue;
  const [day, ...rest] = line.split('\t');
  const subject = rest.join('\t').trim();
  if (!day || !subject) continue;
  if (!byDay.has(day)) byDay.set(day, []);
  byDay.get(day).push(subject);
}

let md = '# Cambios por fecha\n\n';
md += '> Generado con `node scripts/changelog.mjs` a partir del historial de git (sin merges). No editar a mano; **no hace falta leerlo para trabajar**.\n\n';
for (const [day, subjects] of [...byDay.entries()].sort((a, b) => b[0].localeCompare(a[0]))) {
  md += `## ${day}\n\n${subjects.map((s) => `- ${s}`).join('\n')}\n\n`;
}
writeFileSync(new URL('../CHANGELOG.md', import.meta.url), md);
console.log(`CHANGELOG.md: ${byDay.size} días, ${[...byDay.values()].reduce((n, a) => n + a.length, 0)} cambios`);
