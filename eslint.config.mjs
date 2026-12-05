import { FlatCompat } from '@eslint/eslintrc';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

/**
 * Reglas del proyecto. Base: Next (core-web-vitals + TypeScript, que incluye accesibilidad JSX).
 * Añadidos: nada de console suelto (se usa lib/log.ts) y nada de `any`.
 */
const config = [
  { ignores: ['.next/**', '.next-e2e/**', 'node_modules/**', 'e2e/out/**', 'public/**', 'next-env.d.ts', '.shots/**'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    rules: {
      'no-console': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      // Texto en inglés/francés/italiano con apóstrofos y comillas: escaparlos a mano ensucia el contenido y no aporta seguridad.
      'react/no-unescaped-entities': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  {
    // Los scripts y pruebas e2e son CommonJS de Node: la consola es su salida.
    files: ['e2e/**/*.cjs', 'scripts/**/*.mjs', '*.config.*'],
    rules: { 'no-console': 'off', '@typescript-eslint/no-require-imports': 'off' },
  },
];

export default config;
