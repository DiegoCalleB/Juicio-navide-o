// Bloquea ediciones a ficheros .env reales (los secretos los pone el usuario, ver AGENTS.md).
// .env.example sí se permite.
let raw = '';
process.stdin.on('data', (d) => (raw += d));
process.stdin.on('end', () => {
  let file = '';
  try {
    file = JSON.parse(raw).tool_input?.file_path || '';
  } catch {
    process.exit(0);
  }
  const esEnvReal = /(^|\/)\.env(\..+)?$/.test(file) && !/\.env\.example$/.test(file);
  if (!esEnvReal) process.exit(0);
  process.stderr.write(
    'Bloqueado: no se editan ficheros .env (los secretos los pone el usuario, ver AGENTS.md). Usa .env.example para documentar variables.\n'
  );
  process.exit(2);
});
