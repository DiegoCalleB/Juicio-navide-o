import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { EVENTS } from '@/lib/metrics';
import { savedLinkMail } from '@/lib/mailTemplates';
import { correoValido, plantillaInicio, posicionPaso, siguientePaso, PASOS_FLUJO } from '@/lib/flujo-inicio';
import type { CharacterId } from '@/lib/characters';

// El catálogo se lee como texto (como en frases-apertura.test.ts): importar
// lib/characters en tiempo de ejecución arrastraría media app.
const charactersRaw = readFileSync(fileURLToPath(new URL('../../lib/characters.ts', import.meta.url)), 'utf8');
const CHARACTER_IDS = [...charactersRaw.match(/export const CHARACTER_IDS = \[([^\]]*)\]/)![1]!.matchAll(/'([a-z0-9_]+)'/g)].map((x) => x[1]!) as CharacterId[];

/**
 * El inicio guiado (1-ene-2027): la plantilla que el padre recibe YA ESCRITA en el
 * paso 1 (la primera frase curada del personaje, con su gramática), el orden de
 * pasos (un solo siguiente paso claro) y la validación amable del correo del paso
 * de enlaces — el correo es obligatorio en el flujo y su error se enseña en vivo,
 * no al final. Más el correo de enlaces: desde este cambio lleva los DOS enlaces.
 */
describe('plantillaInicio — la plantilla por personaje', () => {
  it('los tres Reyes juntos hablan en plural y, en fase de Reyes, abren con la de camino', () => {
    const t = plantillaInicio('reyes_magos', 'Emma', 'reyes');
    expect(t).toContain('Somos Melchor, Gaspar y Baltasar');
    expect(t).toContain('Emma');
    expect(t).not.toContain('{nombre}');
  });

  it('cada rey en solitario habla en singular y en su nombre', () => {
    expect(plantillaInicio('melchor', 'Emma', 'reyes')).toContain('Soy el rey Melchor');
    expect(plantillaInicio('gaspar', 'Emma', 'reyes')).toContain('Soy el rey Gaspar');
    expect(plantillaInicio('baltasar', 'Emma', 'reyes')).toContain('Soy el rey Baltasar');
    expect(plantillaInicio('melchor', 'Emma', 'reyes')).not.toContain('Somos');
  });

  it('Papá Noel, el Ratoncito y el elfo tienen su plantilla propia', () => {
    expect(plantillaInicio('papa_noel', 'Emma', 'noel')).toContain('Soy Papá Noel');
    expect(plantillaInicio('raton_perez', 'Emma', 'raton')).toContain('Soy el Ratoncito Pérez');
    expect(plantillaInicio('duende_chispa', 'Emma', 'elf')).toContain('Soy Chispa');
  });

  it('los regionales saludan en su voz (Olentzero abre en euskera)', () => {
    expect(plantillaInicio('olentzero', 'Emma', 'noel')).toContain('Kaixo, Emma');
    expect(plantillaInicio('tio_nadal', 'Emma', 'noel')).toContain('Tió de Nadal');
    expect(plantillaInicio('apalpador', 'Emma', 'noel')).toContain('Soy el Apalpador');
  });

  it('un personaje sin lista propia (la Befana) cae en la plantilla genérica, cálida y sin marcador', () => {
    const t = plantillaInicio('befana', 'Emma', 'reyes');
    expect(t.length).toBeGreaterThan(10);
    expect(t).toContain('Emma');
    expect(t).not.toContain('{nombre}');
  });

  it('sin nombre del peque, la mención se retira y nunca queda el marcador', () => {
    for (const id of CHARACTER_IDS) {
      const t = plantillaInicio(id, null, 'reyes');
      expect(t, `${id} sin nombre`).not.toContain('{nombre}');
      expect(t.trim().length, `${id} sin nombre`).toBeGreaterThan(10);
    }
  });

  it('todo el catálogo tiene plantilla no vacía en cualquier fase', () => {
    for (const id of CHARACTER_IDS) {
      for (const fase of ['reyes', 'noel', 'raton', 'elf'] as const) {
        expect(plantillaInicio(id, 'Emma', fase).length, `${id} en ${fase}`).toBeGreaterThan(10);
      }
    }
  });
});

describe('los pasos del flujo — un solo siguiente paso claro', () => {
  it('el orden es mensaje → previa → enlaces → entrega, y después no hay más', () => {
    expect(PASOS_FLUJO).toEqual(['mensaje', 'previa', 'enlaces', 'entrega']);
    expect(siguientePaso('mensaje')).toBe('previa');
    expect(siguientePaso('previa')).toBe('enlaces');
    expect(siguientePaso('enlaces')).toBe('entrega');
    expect(siguientePaso('entrega')).toBeNull();
  });

  it('la posición es 1-based y el total es el número de pasos', () => {
    expect(posicionPaso('mensaje')).toEqual({ numero: 1, total: 4 });
    expect(posicionPaso('entrega')).toEqual({ numero: 4, total: 4 });
  });
});

describe('correoValido — el aviso amable en vivo del paso de enlaces', () => {
  it('acepta correos normales', () => {
    expect(correoValido('nombre@correo.com')).toBe(true);
    expect(correoValido('  ana.maria+peques@gmail.com ')).toBe(true);
  });

  it('rechaza lo que el servidor también rechazaría', () => {
    expect(correoValido('')).toBe(false);
    expect(correoValido('nombre')).toBe(false);
    expect(correoValido('nombre@correo')).toBe(false);
    expect(correoValido('nombre@correo.c')).toBe(false);
    expect(correoValido('nom bre@correo.com')).toBe(false);
    expect(correoValido('nombre@@correo.com')).toBe(false);
  });
});

describe('savedLinkMail — al correo van AMBOS enlaces', () => {
  const links = [
    { label: 'Tu panel de padres', url: 'https://www.lineamagica.es/paje/TOKENPADRES' },
    { label: 'La pantalla de tu peque', url: 'https://www.lineamagica.es/r/TOKENPEQUE' },
  ];

  it('el asunto sigue siendo el de siempre (el que las familias ya conocen)', () => {
    expect(savedLinkMail(links).subject).toBe('Tu enlace de Línea Mágica');
  });

  it('el html y el texto llevan los dos enlaces, con su etiqueta', () => {
    const mail = savedLinkMail(links);
    for (const l of links) {
      expect(mail.html).toContain(l.url);
      expect(mail.text).toContain(l.url);
      expect(mail.text).toContain(l.label);
    }
    expect(mail.html).toContain('Tus enlaces guardados');
  });

  it('con un solo enlace, el correo se lee como antes (botón «Entrar»)', () => {
    const mail = savedLinkMail([links[0]!]);
    expect(mail.html).toContain('Tu enlace guardado');
    expect(mail.html).toContain('>Entrar<');
    expect(mail.text).toContain(links[0]!.url);
  });

  it('sin opt-in no hay baja en el pie; con opt-in, sí (el consentimiento va aparte)', () => {
    expect(savedLinkMail(links).text).toContain('No volveremos a escribirte por este motivo');
    const conBaja = savedLinkMail(links, 'https://www.lineamagica.es/baja?x=1');
    expect(conBaja.text).toContain('Darme de baja');
  });
});

describe('los eventos del flujo están en las tres listas de medición', () => {
  const NUEVOS = [
    'flujo_paso_mensaje', 'flujo_paso_previa', 'flujo_paso_enlaces', 'flujo_paso_entrega',
    'flujo_rescate', 'flujo_mensaje', 'flujo_correo', 'flujo_sin_correo', 'flujo_fin',
  ];

  it('EVENTS los conoce todos (la coherencia fina la vigila eventos.test.ts)', () => {
    for (const ev of NUEVOS) expect(EVENTS).toContain(ev);
  });

  it('el detalle de personaje cumple el formato de metrics_daily', () => {
    for (const id of CHARACTER_IDS) expect(id).toMatch(/^[a-z0-9_]{1,20}$/);
  });
});
