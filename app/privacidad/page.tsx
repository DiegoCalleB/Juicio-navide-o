import type { Metadata } from 'next';
import { ContactLine, LegalPage, LegalSection } from '@/components/features/LegalPage';
import { regionalize } from '@/lib/i18n';
import { getRequestLocale } from '@/lib/i18n.server';

export const metadata: Metadata = { title: 'Privacidad' };

export default async function PrivacidadPage() {
  const locale = await getRequestLocale();
  const r = (t: string) => regionalize(t, locale);
  return (
    <LegalPage title="Privacidad" intro="Esta app está pensada para que los padres creen una conversación mágica con sus hijos. Te contamos qué guardamos y por qué.">
      <LegalSection title="Quién es el responsable">
        <p>Línea Mágica es un proyecto personal de Diego de la Calle Berzal, su fundador y el responsable de los datos que se guardan en esta web. Para cualquier cosa sobre tus datos, escríbenos a <a className="text-[#f6d77a] underline underline-offset-2" href="mailto:hola@lineamagica.es">hola@lineamagica.es</a>.</p>
      </LegalSection>

      <LegalSection title="Quién usa la app">
        <p>La crean y la gestionan los padres, madres o tutores. El niño solo ve su chat a través de un enlace privado que le da un adulto.</p>
      </LegalSection>

      <LegalSection title="Qué datos guardamos">
        <ul className="list-disc space-y-1 pl-5">
          <li>El nombre de pila del niño (nunca apellidos) y el personaje elegido.</li>
          <li>Los mensajes escritos, los audios del niño, las fotos y las notas de voz del personaje (también el saludo inicial con el nombre del niño).</li>
          <li>Si los padres lo ponen, un apodo de la familia (no hace falta apellido), que solo se ve dentro de su página de familia.</li>
          <li>Si los padres lo indican, si el niño ya lee (para mostrarle el texto en mayúsculas y dar consejos a los padres).</li>
          <li>{r('Para mostrar cuánta gente hay en la web ahora mismo: un número aleatorio que se crea en tu navegador, se guarda solo mientras tienes la pestaña abierta y no sirve para reconocerte. No guardamos la IP ni nada más de tu dispositivo.')}</li>
          <li>{r('Un identificador técnico anónimo (hash) para limitar abusos y el número de pruebas gratis por móvil. No es reversible.')}</li>
          <li>{r('Si compráis el Pase de Navidad: un identificador del pago de Stripe, el importe y la fecha de caducidad del pase. No guardamos vuestro nombre ni tarjeta. El correo que pongáis en el pago solo se usa para enviaros el pase y no lo guardamos.')}</li>
          <li>Si los padres lo piden, su correo (para enviarles el enlace guardado) y, solo si marcan la casilla aparte, el «sí» a recibir novedades y ofertas con su fecha. El correo nunca se une al nombre del niño.</li>
          <li>Si usas el formulario «Cuéntanos qué mejorar»: tu mensaje, el tipo (problema, idea, duda u otra cosa), la página desde la que escribes y, solo si lo dejas, tu correo para contestarte. No pedimos el nombre del niño: te rogamos que no lo escribas. Los comentarios se guardan mientras sirvan para mejorar el servicio y para contestarte, y puedes pedirnos que los borremos.</li>
        </ul>
        <p>No pedimos cuentas, teléfonos, direcciones ni ubicación, y el correo es siempre opcional. Sin consentimiento de novedades, el correo se borra pasada la temporada; con él, hasta que te des de baja (enlace en cada correo) o nos lo pidas, con derecho de acceso, rectificación y supresión. Base legal: tu petición (enlace) y tu consentimiento (novedades), que puedes retirar cuando quieras. Los correos los envía Resend. Además, no usamos publicidad ni cookies de seguimiento. Para saber cómo mejorar, contamos las visitas y guardamos con cada portal etiquetas aproximadas de cómo se abrió (tipo de dispositivo, navegador, idioma y país): el país se calcula con la IP en el momento, con una base de datos local, y la IP no se guarda; se borran con el portal. En el propio navegador guardamos solo lo necesario para que funcione: tus portales, tu pase, la preferencia de mayúsculas, el idioma que elijas y el enlace de tu familia.</p>
        <p>Vídeo de la portada: solo si pulsas «Ver el vídeo» se carga el reproductor de Instagram (Meta), que puede usar sus propias cookies según su política. Si no lo pulsas, no se conecta con Instagram.</p>
        <p>{r('La app no graba vídeo ni usa la cámara del niño. Si los padres graban su reacción con la opción “Con este móvil”, el vídeo se crea en el propio móvil de los padres y nunca pasa por nuestros servidores.')}</p>
        <p>Países por IP: base DB-IP Lite, <a href="https://db-ip.com/">IP Geolocation by DB-IP</a> (licencia CC BY 4.0).</p>
      </LegalSection>

      <LegalSection title="Servicios que intervienen">
        <p>Alojamos los datos en Supabase y el servicio en Railway. El correo lo envía Resend. Los pagos los gestiona Stripe, que trata los datos del pago (correo, tarjeta) como responsable según su propia política; nosotros no los vemos. Para la voz del personaje usamos ElevenLabs, un servicio que convierte texto en audio: le enviamos el texto de los mensajes que los padres eligen mandar con voz y, para el saludo inicial, solo el nombre de pila del niño. No le enviamos ningún otro dato. Los audios se guardan con el resto del portal y se borran con él. También puedes dictar en voz alta en lugar de escribir —en la prueba de voz pública de la portada y en el panel de los padres—: en ese caso enviamos tu audio a ElevenLabs solo para pasarlo a texto, y no guardamos ni el audio ni la transcripción. En la prueba pública, el texto que escribes o dictas tampoco se almacena; en el panel, el texto dictado cae en el compositor y los padres lo revisan antes de enviarlo, como un mensaje escrito más. Si los padres usan «Ayúdame a escribirlo», la idea que escriben se envía a Google (servicio Gemini) para proponer mensajes; nunca le enviamos el nombre del niño ni otros datos del portal.</p>
      </LegalSection>

      <LegalSection title="Quién puede verlo">
        <p>Solo quien tenga el enlace del niño o el enlace de los padres. Los enlaces son largos y aleatorios. El enlace de familia, además, permite reconstruir los de todos los portales de la familia sin que los guardemos: lo guardan los padres y no debe compartirse con los peques; si crees que alguien más tiene el del niño, cámbialo desde el panel (el anterior deja de funcionar). Las fotos y los audios se guardan en un almacén privado y se sirven con enlaces temporales. Los audios del niño solo pueden escucharlos los padres.</p>
      </LegalSection>

      <LegalSection title="Cuánto tiempo lo guardamos">
        <p>Las conversaciones se borran automáticamente a los 45 días de crearse, o pasadas las fiestas (el 10 de enero; el 20 con los Reyes) si eso es más tarde, junto con sus audios y fotos.</p>
      </LegalSection>

      <LegalSection title="Tus derechos">
        <p>Puedes borrar tú mismo un portal cuando quieras, desde el panel de los padres (Ajustes → Borrar el portal): se borran al momento sus mensajes, audios y fotos. También puedes pedir en cualquier momento que borremos una conversación, acceder a lo guardado o resolver dudas sobre tus datos. Indica el enlace del panel de los padres para localizarla.</p>
        <ContactLine />
      </LegalSection>
    </LegalPage>
  );
}
