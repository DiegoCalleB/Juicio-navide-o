// Frena comandos destructivos o que publican en producción (ver AGENTS.md).
// Bloquea con exit 2; el usuario puede ejecutar esos comandos a mano si de verdad los quiere.
let raw = '';
process.stdin.on('data', (d) => (raw += d));
process.stdin.on('end', () => {
  let cmd = '';
  try {
    cmd = JSON.parse(raw).tool_input?.command || '';
  } catch {
    process.exit(0);
  }
  const reglas = [
    [/git\s+push\b.*(\s--force\b|\s-f\b|--force-with-lease)/, 'Push forzado bloqueado: puede reescribir historial compartido.'],
    [/git\s+push\b[^\n]*\b(main|master|ccr-2a8d97cf-nbzebl)\b/, 'Push a main o a la rama de producción bloqueado: publicar lo decide el usuario (ver AGENTS.md).'],
    [/git\s+reset\s+--hard/, 'git reset --hard bloqueado: descarta cambios sin posibilidad de recuperarlos.'],
    [/rm\s+-[a-zA-Z]*r[a-zA-Z]*f?\s+(\/|~|\$HOME|\.git|\.)(\s|$|\/\*|;)/, 'rm recursivo sobre raíz, home o .git bloqueado.'],
    [/\b(DROP\s+(TABLE|SCHEMA|DATABASE)|TRUNCATE\s+TABLE)\b/i, 'Sentencia destructiva de base de datos bloqueada: necesita confirmación explícita (ver AGENTS.md).'],
  ];
  const hit = reglas.find(([re]) => re.test(cmd));
  if (!hit) process.exit(0);
  process.stderr.write('Bloqueado: ' + hit[1] + '\n');
  process.exit(2);
});
