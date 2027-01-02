import type { Metadata, Viewport } from 'next';
import { cookies, headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { LocaleProvider } from '@/components/LocaleProvider';
import { PajePanel } from '@/components/features/royal-chat/PajePanel';
import { PanelEn } from '@/components/features/royal-chat/PanelEn';
import { PanelItFr } from '@/components/features/royal-chat/PanelItFr';
import { PinGate } from '@/components/features/royal-chat/PinGate';
import { CHARACTERS, resolveCharacter } from '@/lib/characters';
import { originFromHeaders } from '@/lib/site';
import { deriveChildToken } from '@/lib/tokens';
import { billingInfo, donationsEnabled } from '@/lib/billing';
import { assistantEnabled } from '@/lib/assistant';
import { track } from '@/lib/metrics';
import { avatarSrc, findRoomByToken, scopeHasEmail } from '@/services/rooms';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const { token } = await params;
  return { title: 'Panel de los padres', manifest: `/paje/${token}/manifest.webmanifest`, robots: { index: false, follow: false } };
}
export const viewport: Viewport = { themeColor: '#0a1220' };

export default async function PajePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const found = await findRoomByToken(token, { allowLocked: true });
  if (!found || found.role !== 'parent') notFound();
  // El origen de estos accesos es el idioma del portal (es, es_419, en, it, fr…): así se ve qué idioma usan de verdad.
  await track('paje_vista', { src: found.room.locale.replace('-', '_') });
  // Con PIN: sin desbloquear no se envía NINGÚN dato del portal (ni el nombre del peque).
  if (found.locked) return <PinGate token={token} lang={found.room.locale === 'en' ? 'en' : 'es'} />;
  const childLink = `${originFromHeaders(await headers())}/r/${deriveChildToken(token, found.room.childLinkVersion)}`;
  // La llave de la casa: si la familia no ha guardado ningún correo, el panel avisa de que,
  // si pierde este enlace, no hay forma de devolvérselo (no hay cuentas ni contraseñas).
  const sinCorreo = !(await scopeHasEmail(found.room.familyHash ?? found.room.id));
  const character = { ...resolveCharacter(CHARACTERS[found.room.character], { alias: found.room.characterAlias, gender: found.room.characterGender, locale: found.room.locale }), photoUrl: avatarSrc(found.room, token) };
  // Interruptor de pruebas: PANEL_EN_FULL=1 lleva el inglés al panel completo (el mismo que el español). Sin él, sigue PanelEn.
  if (found.room.locale === 'en' && process.env.PANEL_EN_FULL === '1') {
    return (
      <LocaleProvider locale="en">
        <PajePanel token={token} childLink={childLink} character={character} childName={found.room.childName} characterAlias={found.room.characterAlias} characterGender={found.room.characterGender} readingLevel={found.room.readingLevel} hasPin={found.room.hasPin} billing={billingInfo()} assistant={assistantEnabled()} sinCorreo={sinCorreo} />
      </LocaleProvider>
    );
  }
  if (found.room.locale === 'en') {
    return (
      <LocaleProvider locale="en">
        <PanelEn token={token} childLink={childLink} character={character} childName={found.room.childName} hasPin={found.room.hasPin} characterAlias={found.room.characterAlias} donations={donationsEnabled()} />
      </LocaleProvider>
    );
  }
  if (found.room.locale === 'it' || found.room.locale === 'fr') {
    return (
      <LocaleProvider locale={found.room.locale}>
        <PanelItFr lang={found.room.locale} token={token} childLink={childLink} character={character} childName={found.room.childName} characterAlias={found.room.characterAlias} />
      </LocaleProvider>
    );
  }
  // Reserva de huecos del panel (CLS): si este navegador ya vio un mensaje del personaje,
  // la cookie lo dice y el panel pinta desde el servidor el sitio del aviso de correo y de
  // la tarjeta del Pase, para que al cargar los mensajes nada empuje la conversación.
  const jar = await cookies();
  const reservaCookie = jar.get(`lm-reserva-${token}`)?.value;
  // Tarjeta del Pase descartada (V3): la cookie guarda cuándo se cerró con la ✕; durante
  // 14 días la tarjeta no vuelve y la reserva baja a «solo-correo» (su hueco no se pinta).
  const paseNo = jar.get(`lm-pase-no-${token}`)?.value;
  // Tarjeta de Instagram descartada o pulsada (cookie `lm-insta-no-<token>`): si existe, no vuelve a salir.
  const instaDescartada = !!jar.get(`lm-insta-no-${token}`)?.value;
  const paseDescartado = !!paseNo && Date.now() - Date.parse(paseNo) < 14 * 86_400_000;
  const reservaTrasMensaje = paseDescartado ? 'solo-correo' : reservaCookie === '1' ? 'tarjetas' : reservaCookie === 'pase' ? 'solo-correo' : 'no';
  // El panel de los padres se queda en español aunque el personaje hable en euskera o catalán.
  return (
    <LocaleProvider locale={found.room.locale === 'ca' || found.room.locale === 'eu' ? 'es' : found.room.locale}>
    <PajePanel
      token={token}
      childLink={childLink}
      character={character}
      childName={found.room.childName}
      characterAlias={found.room.characterAlias}
      characterGender={found.room.characterGender}
      readingLevel={found.room.readingLevel}
      hasPin={found.room.hasPin}
      billing={billingInfo()}
      assistant={assistantEnabled()}
      reservaTrasMensaje={reservaTrasMensaje}
      paseDescartado={paseDescartado}
      instaDescartada={instaDescartada}
      sinCorreo={sinCorreo}
    />
    </LocaleProvider>
  );
}
