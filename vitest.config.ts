import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@': root,
      'server-only': `${root}tests/stubs/server-only.ts`,
    },
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
    // Variables mínimas para que carguen los módulos de servidor; nunca valores reales.
    env: {
      NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: 'unit-test-anon-key-unit-test-anon-key',
      FINGERPRINT_SALT: 'unit-test-salt-unit-test-salt',
      ROOMS_STORE: 'memory',
    },
    // Las pruebas son rápidas y sin red: si una se cuelga, es un fallo.
    testTimeout: 5000,
    coverage: { provider: 'v8', include: ['lib/**/*.ts', 'services/**/*.ts'], reporter: ['text-summary', 'json-summary'],
      // Trinquete: la cobertura medida (2026-12-06: 27 % de líneas) no puede bajar. Al subirla, sube también este suelo.
      thresholds: { lines: 25, statements: 23, functions: 21, branches: 17 } },
  },
});
