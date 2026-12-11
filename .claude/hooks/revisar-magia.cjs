// Aviso no bloqueante: si se toca algo que ve el niño o una página pública,
// recuerda pasar la prueba `magia` antes de dar el cambio por terminado.
const fs = require('fs');

let raw = '';
process.stdin.on('data', (d) => (raw += d));
process.stdin.on('end', () => {
  let file = '';
  try {
    file = JSON.parse(raw).tool_input?.file_path || '';
  } catch {
    process.exit(0);
  }
  const sensible = /(^|\/)(lib\/characters\.ts|lib\/seoLandings\.ts|app\/(page\.tsx|diario-de-chispa|r\/)|app\/chat-|app\/manifest|app\/sitemap|app\/robots)/.test(file);
  if (!sensible) process.exit(0);
  const msg =
    'Este cambio toca algo que puede ver un niño o una página pública (AGENTS.md). ' +
    'Antes de darlo por terminado: revisa el texto con la lista de frases prohibidas y ejecuta `npm run test:e2e -- magia`.';
  fs.writeSync(1, JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: msg } }));
  process.exit(0);
});
