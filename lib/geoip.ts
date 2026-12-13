import 'server-only';
import { readFileSync } from 'fs';
import path from 'path';
import { Reader, type CountryResponse } from 'mmdb-lib';

/**
 * País por IP con la base DB-IP Lite (CC BY 4.0, https://db-ip.com), sin llamadas externas.
 * La IP solo se usa en memoria para buscar el país: nunca se guarda, nunca se devuelve ni se registra.
 * Atribución: DB-IP en /privacidad.
 */
type CountryRecord = { country_code?: string; country?: { iso_code?: string } };

let reader: Reader<CountryResponse> | null | undefined;

function getReader(): Reader<CountryResponse> | null {
  if (reader !== undefined) return reader;
  try {
    const file = path.join(process.cwd(), 'node_modules/@ip-location-db/dbip-country-mmdb/dbip-country.mmdb');
    reader = new Reader<CountryResponse>(readFileSync(file));
  } catch (e) {
    console.error('[geoip] no se pudo cargar la base de países', e);
    reader = null;
  }
  return reader;
}

/** Código de país ISO en minúsculas («es»), o undefined si no hay IP, no se encuentra o la base no carga. */
export function countryOf(ip: string): string | undefined {
  if (!ip || ip === 'unknown') return undefined;
  const r = getReader();
  if (!r) return undefined;
  try {
    const rec = r.get(ip) as unknown as CountryRecord | null;
    const code = (rec?.country_code ?? rec?.country?.iso_code ?? '').trim();
    return /^[A-Za-z]{2}$/.test(code) && code.toUpperCase() !== 'XX' ? code.toLowerCase() : undefined;
  } catch {
    return undefined;
  }
}
