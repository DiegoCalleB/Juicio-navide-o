// Sustituto de las variables de servidor: solo la sal de huellas, con un valor de prueba.
export function getServerEnv(): { FINGERPRINT_SALT: string } {
  return { FINGERPRINT_SALT: 'sal-de-pruebas-unitarias' };
}
