// Sustituto del geoip (base mmdb): los tests unitarios no resuelven países.
export function countryOf(_ip: string): string | null {
  return null;
}
