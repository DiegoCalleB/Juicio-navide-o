import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const root = path.dirname(fileURLToPath(import.meta.url));
const stub = (name: string) => path.join(root, 'tests', 'stubs', name);

/**
 * Suite unitaria de la lógica crítica (directiva de Diego, 27-dic-2026).
 * Solo se sustituye la infraestructura con efectos (cabeceras de Next, Supabase,
 * el almacén de salas, la seguridad con estado y el geoip): las funciones bajo
 * prueba son las reales de producción, importadas tal cual de lib/ y app/.
 */
export default defineConfig({
  resolve: {
    alias: [
      { find: /^server-only$/, replacement: stub('empty.ts') },
      { find: /^next\/headers$/, replacement: stub('next-headers.ts') },
      { find: /^next\/server$/, replacement: stub('next-server.ts') },
      { find: /^@\/lib\/supabase\/admin$/, replacement: stub('supabase-admin.ts') },
      { find: /^@\/lib\/env\.server$/, replacement: stub('env-server.ts') },
      { find: /^@\/services\/room-store$/, replacement: stub('room-store.ts') },
      { find: /^@\/lib\/security$/, replacement: stub('security.ts') },
      { find: /^@\/lib\/geoip$/, replacement: stub('geoip.ts') },
      { find: /^@\/(.*)$/, replacement: path.join(root, '$1') },
    ],
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
});
