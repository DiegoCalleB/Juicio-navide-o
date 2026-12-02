/**
 * Recuerda en este navegador (nunca el correo, solo un «ya está») si la familia ya guardó su enlace por correo,
 * para no insistir. «Ahora no» silencia el aviso unos días.
 */
const KEY = 'lm_correo';
const SNOOZE_MS = 3 * 86_400_000;

export function hasSavedEmail(): boolean {
  try {
    return localStorage.getItem(KEY) === 'ok';
  } catch {
    return false;
  }
}

export function markEmailSaved(): void {
  try {
    localStorage.setItem(KEY, 'ok');
  } catch {
    /* sin almacenamiento */
  }
}

export function isNudgeSnoozed(): boolean {
  try {
    const v = localStorage.getItem(`${KEY}_snooze`);
    return !!v && Number(v) > Date.now();
  } catch {
    return false;
  }
}

export function snoozeNudge(): void {
  try {
    localStorage.setItem(`${KEY}_snooze`, String(Date.now() + SNOOZE_MS));
  } catch {
    /* sin almacenamiento */
  }
}
