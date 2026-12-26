import type { Metadata } from 'next';
import { ContactLine, LegalPage, LegalSection } from '@/components/features/LegalPage';
import { annualPassActive, currentPrice, extraPortalsPaid, formatEuros } from '@/lib/billing';
import { regionalize } from '@/lib/i18n';
import { getRequestLocale } from '@/lib/i18n.server';

export const metadata: Metadata = { title: 'Condiciones de uso' };

export default async function TerminosPage() {
  const locale = await getRequestLocale();
  const r = (t: string) => regionalize(t, locale);
  return (
    <LegalPage title="Condiciones de uso" intro="Reglas sencillas para que la magia funcione bien y sea segura para los niños.">
      <LegalSection title="Qué es este servicio">
        <p>{r('Una herramienta de entretenimiento familiar: los padres escriben, desde su móvil, los mensajes que su hijo recibe como si vinieran de Papá Noel, los Reyes Magos, el elfo travieso, el Ratoncito Pérez y los seres de cada tierra, como el Olentzero, el Tió de Nadal o el Apalpador. No soy ni represento a ningún personaje real ni de marca.')}</p>
      </LegalSection>

      <LegalSection title="Quién está detrás">
        <p>Línea Mágica es un proyecto personal de Diego de la Calle Berzal, su fundador. Para cualquier duda sobre estas condiciones, escríbeme a <a className="text-[#f6d77a] underline underline-offset-2" href="mailto:hola@lineamagica.es">hola@lineamagica.es</a>.</p>
      </LegalSection>

      <LegalSection title="Quién puede usarlo">
        <p>Solo personas mayores de edad. El niño usa la web siempre bajo la supervisión de un adulto, que es el responsable de crear el portal y de lo que se escribe en él.</p>
      </LegalSection>

      <LegalSection title="Lo que no se puede hacer">
        <ul className="list-disc space-y-1 pl-5">
          <li>Usar la web para acosar, asustar, engañar con fines dañinos o dirigirse a niños que no sean de tu familia.</li>
          <li>Enviar contenido ilegal, ofensivo o que muestre a menores de forma inapropiada.</li>
          <li>Intentar acceder a portales ajenos, saturar el servicio o saltarse sus límites.</li>
        </ul>
        <p>Puedo limitar o cerrar portales que incumplan estas reglas.</p>
      </LegalSection>

      {annualPassActive() ? (
      <LegalSection id="pase" title="El Pase anual">
        <p>El Pase anual es un <strong>pago único</strong> (no es una suscripción y no se renueva solo), con el IVA incluido en el precio que se muestra antes de pagar. Incluye portales sin límite durante <strong>12 meses desde el día de la compra</strong> con todos los seres mágicos —el Ratoncito Pérez todo el año incluido—, mensajes con la voz del personaje (con un límite diario razonable por sala), para los hermanos de la familia (hasta 10 portales). El pago lo gestiona Stripe; no veo ni guardo los datos de tu tarjeta.</p>
        <p>Como es contenido digital que se activa en el momento, al comprarlo pides expresamente que se active ya y aceptas que pierdes el derecho de desistimiento de 14 días. Si algo no funciona por un fallo mío, escríbeme y lo soluciono o te devuelvo el dinero.</p>
        {extraPortalsPaid() && (annualPassActive() ? (
          <p>Mientras el servicio sea gratis, cada peque puede abrir sin pagar los portales de sus dos primeros seres mágicos (cada Rey Mago cuenta como un ser; el chat con los tres Reyes juntos cuenta como un solo ser), sin límite de peques por familia. El portal del Ratoncito Pérez y cualquier ser más para un mismo peque se abren con el Pase anual, que incluye todos los seres para todos los peques durante 12 meses y ayuda a mantener la web. Los portales que ya estén abiertos siguen funcionando igual, y los Pases de Navidad comprados antes conservan su validez hasta el 20 de enero.</p>
        ) : (
          <p>Mientras el servicio sea gratis, cada peque puede abrir sin pagar los portales de sus dos primeros seres mágicos (cada Rey Mago cuenta como un ser; el chat con los tres Reyes juntos cuenta como un solo ser), sin límite de peques por familia. Para que a un mismo peque le escriba un tercer ser mágico hace falta el Pase de Navidad, que abre todos los seres para todos los peques y ayuda a mantener la web. Los portales que ya estén abiertos siguen funcionando igual.</p>
        ))}
        <p>El pase y sus enlaces son personales: no se pueden revender. Los enlaces de pase son secretos y quien los tenga puede usarlos, así que guárdalos bien.</p>
      </LegalSection>
      ) : (
      <LegalSection id="pase" title="El Pase de Navidad">
        <p>El Pase de Navidad es un <strong>pago único</strong> (no es una suscripción), con el IVA incluido en el precio que se muestra antes de pagar. Incluye portales sin límite de tiempo hasta el 20 de enero con todos los personajes navideños, mensajes con la voz del personaje (con un límite diario razonable por sala), para los hermanos de la familia (hasta 10 portales). El pago lo gestiona Stripe; no veo ni guardo los datos de tu tarjeta.</p>
        <p>Como es contenido digital que se activa en el momento, al comprarlo pides expresamente que se active ya y aceptas que pierdes el derecho de desistimiento de 14 días. Si algo no funciona por un fallo mío, escríbeme y lo soluciono o te devuelvo el dinero.</p>
        {extraPortalsPaid() && (
          <p>Mientras el servicio sea gratis, cada peque puede abrir sin pagar los portales de sus dos primeros seres mágicos (cada Rey Mago cuenta como un ser; el chat con los tres Reyes juntos cuenta como un solo ser), sin límite de peques por familia. Para que a un mismo peque le escriba un tercer ser mágico hace falta el Pase de Navidad, que abre todos los seres para todos los peques y ayuda a mantener la web. Los portales que ya estén abiertos siguen funcionando igual.</p>
        )}
        <p>El pase y sus enlaces son personales: no se pueden revender. Los enlaces de pase son secretos y quien los tenga puede usarlos, así que guárdalos bien.</p>
      </LegalSection>
      )}

      <LegalSection title="Apoyo voluntario">
        <p>Si ofrezco la opción de apoyar el proyecto con una aportación económica, es voluntaria y sirve para ayudar a cubrir los costes (servidores, voces y otras herramientas). No es un pago por el servicio: es una ayuda aparte. Solo una cosa más: si la haces desde el panel de tu familia y es de {formatEuros(currentPrice().cents)} o más, tu {annualPassActive() ? 'Pase anual' : 'Pase de Navidad'} queda activo para tu familia. El pago lo gestiona Stripe; yo no veo ni guardo los datos de tu tarjeta.</p>
      </LegalSection>

      <LegalSection title="Disponibilidad">
        <p>Hago todo lo posible para que funcione, sobre todo en Nochebuena, Navidad y Reyes, pero se ofrece “tal cual”, sin garantía de disponibilidad continua. Las voces de los personajes son voces sintetizadas. Pueden tener límites diarios; si se alcanzan o la voz no está disponible, el mensaje se entrega por escrito y no se pierde.</p>
      </LegalSection>

      <LegalSection title="Tus contenidos">
        <p>Los mensajes, audios y fotos son tuyos. Solo los uso para que la conversación funcione y los borro automáticamente a los 45 días de crearse el portal, o pasadas las fiestas (el 10 de enero; el 20 con los Reyes) si eso es más tarde.</p>
      </LegalSection>

      <LegalSection title="Cambios y contacto">
        <p>Puedo actualizar estos términos; los cambios importantes se avisarán en la propia web.</p>
        <ContactLine />
      </LegalSection>
    </LegalPage>
  );
}
