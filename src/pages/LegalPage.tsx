import React, { useEffect } from 'react';
import { Car } from 'lucide-react';

const WA_NUMBER = '34619735892';

type LegalType = 'aviso-legal' | 'privacidad' | 'terminos' | 'cookies';

interface Props {
  type: LegalType;
}

const PAGES: Record<LegalType, { title: string; h1: string; content: React.ReactNode }> = {
  'aviso-legal': {
    title: 'Aviso Legal | MaxiTaxi Gran Canaria',
    h1: 'Aviso Legal',
    content: (
      <>
        <h2>Datos del titular</h2>
        <p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSICE), se informa:</p>
        <ul>
          <li><strong>Titular:</strong> Aridany Santana Abdallah</li>
          <li><strong>NIF:</strong> 44319687K</li>
          <li><strong>Nombre comercial:</strong> MaxiTaxi Gran Canaria</li>
          <li><strong>Condición:</strong> Autónomo</li>
          <li><strong>Actividad:</strong> Servicio de transfer y taxi — vehículo de 8 plazas</li>
          <li><strong>Ámbito geográfico:</strong> Gran Canaria, Islas Canarias, España</li>
          <li><strong>Teléfono / WhatsApp:</strong> +34 619 735 892</li>
          <li><strong>Web:</strong> https://www.maxitaxigrancanary.com</li>
        </ul>

        <h2>Objeto y aceptación</h2>
        <p>El presente aviso legal regula el uso del sitio web <strong>www.maxitaxigrancanary.com</strong>. El acceso y uso del sitio implica la aceptación plena de las condiciones aquí recogidas. Si no estás de acuerdo con alguna de ellas, te rogamos que no utilices el sitio.</p>

        <h2>Propiedad intelectual</h2>
        <p>Todos los contenidos del sitio web — textos, imágenes, diseño y código fuente — son propiedad de MaxiTaxi Gran Canaria o de terceros que han autorizado su uso. Queda prohibida su reproducción total o parcial sin autorización expresa por escrito.</p>

        <h2>Responsabilidad</h2>
        <p>MaxiTaxi Gran Canaria no garantiza la ausencia de errores en los contenidos ni la disponibilidad continua del sitio. No se responsabiliza de los daños que pudieran derivarse del uso del sitio o de la imposibilidad de acceder al mismo.</p>

        <h2>Legislación aplicable</h2>
        <p>Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Las Palmas de Gran Canaria.</p>

        <h2>Contacto</h2>
        <p>Para cualquier consulta legal: <strong>+34 619 735 892</strong> (WhatsApp).</p>
      </>
    ),
  },

  'privacidad': {
    title: 'Política de Privacidad | MaxiTaxi Gran Canaria',
    h1: 'Política de Privacidad',
    content: (
      <>
        <p>En MaxiTaxi Gran Canaria respetamos tu privacidad y cumplimos con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).</p>

        <h2>Responsable del tratamiento</h2>
        <ul>
          <li><strong>Nombre:</strong> Aridany Santana Abdallah</li>
          <li><strong>Nombre comercial:</strong> MaxiTaxi Gran Canaria</li>
          <li><strong>Condición:</strong> Autónomo</li>
          <li><strong>Contacto:</strong> +34 619 735 892 (WhatsApp)</li>
        </ul>

        <h2>Datos que recogemos</h2>
        <p>Cuando realizas una reserva a través del formulario o por WhatsApp, podemos recoger:</p>
        <ul>
          <li>Nombre y apellidos</li>
          <li>Número de teléfono / WhatsApp</li>
          <li>Dirección de correo electrónico (si se facilita)</li>
          <li>Número de vuelo y datos del traslado (fecha, origen, destino, número de pasajeros)</li>
        </ul>

        <h2>Finalidad y base legal</h2>
        <ul>
          <li><strong>Gestionar tu reserva</strong> — base legal: ejecución de contrato (art. 6.1.b RGPD)</li>
          <li><strong>Enviarte la confirmación y recordatorio del servicio</strong> — base legal: interés legítimo (art. 6.1.f RGPD)</li>
          <li><strong>Solicitar una reseña 3 horas después del traslado</strong> — base legal: interés legítimo (art. 6.1.f RGPD)</li>
        </ul>

        <h2>Conservación de datos</h2>
        <p>Tus datos se conservan durante el tiempo necesario para prestar el servicio y cumplir con las obligaciones legales aplicables (mínimo 5 años por obligaciones fiscales).</p>

        <h2>Destinatarios</h2>
        <p>No cedemos tus datos a terceros salvo obligación legal. Utilizamos Google Sheets (Google LLC) para el registro interno de reservas, con garantías adecuadas de protección de datos.</p>

        <h2>Tus derechos</h2>
        <p>Puedes ejercer en cualquier momento los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad contactando por WhatsApp al <strong>+34 619 735 892</strong>. Tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).</p>

        <h2>Última actualización</h2>
        <p>Diciembre 2026.</p>
      </>
    ),
  },

  'terminos': {
    title: 'Términos y Condiciones | MaxiTaxi Gran Canaria',
    h1: 'Términos y Condiciones',
    content: (
      <>
        <p>Los presentes términos regulan la contratación del servicio de transfer de MaxiTaxi Gran Canaria. Al realizar una reserva, el cliente acepta estas condiciones.</p>

        <h2>1. El servicio</h2>
        <p>MaxiTaxi Gran Canaria ofrece traslados en vehículo de 8 plazas entre el Aeropuerto de Gran Canaria (LPA) y los destinos de la isla. El precio es fijo, acordado antes del viaje, e incluye hasta 8 pasajeros y su equipaje.</p>

        <h2>2. Reserva</h2>
        <p>Las reservas se realizan a través del formulario web o por WhatsApp (+34 619 735 892). La reserva queda confirmada cuando el cliente recibe la confirmación del conductor.</p>

        <h2>3. Precio y pago</h2>
        <ul>
          <li>El precio se fija en el momento de la reserva y no varía salvo suplemento nocturno (22:00–06:00: +€5).</li>
          <li>No se aplican cargos por equipaje, sillitas de bebé ni retrasos de vuelo.</li>
          <li>El pago se realiza directamente al conductor al finalizar el servicio, salvo acuerdo previo.</li>
        </ul>

        <h2>4. Monitorización de vuelos</h2>
        <p>MaxiTaxi monitoriza el número de vuelo facilitado y ajusta la hora de recogida en caso de retraso. No se cobran esperas por retrasos de vuelo de hasta 90 minutos. Retrasos superiores deberán comunicarse al conductor.</p>

        <h2>5. Cancelaciones</h2>
        <ul>
          <li><strong>Cancelación con más de 24 h de antelación:</strong> sin cargo.</li>
          <li><strong>Cancelación con menos de 24 h:</strong> puede aplicarse un cargo del 50% del precio del servicio.</li>
          <li><strong>No presentación (no-show):</strong> se aplicará el 100% del precio acordado.</li>
        </ul>

        <h2>6. Responsabilidad</h2>
        <p>MaxiTaxi Gran Canaria opera con vehículos en regla y conductores con la habilitación requerida. No se responsabiliza de demoras causadas por circunstancias ajenas a su control (tráfico excepcional, condiciones meteorológicas, cortes de carretera).</p>

        <h2>7. Legislación aplicable</h2>
        <p>Estos términos se rigen por la legislación española. Cualquier controversia se someterá a los juzgados de Las Palmas de Gran Canaria.</p>

        <h2>Contacto</h2>
        <p>WhatsApp: <strong>+34 619 735 892</strong></p>
      </>
    ),
  },

  'cookies': {
    title: 'Política de Cookies | MaxiTaxi Gran Canaria',
    h1: 'Política de Cookies',
    content: (
      <>
        <p>Este sitio web utiliza cookies propias y de terceros. A continuación te informamos de qué cookies usamos y para qué.</p>

        <h2>¿Qué es una cookie?</h2>
        <p>Una cookie es un pequeño fichero de texto que se almacena en tu dispositivo cuando visitas una web. Sirve para recordar tus preferencias o para analizar el uso del sitio.</p>

        <h2>Cookies que utilizamos</h2>

        <h3>Cookies técnicas (necesarias)</h3>
        <p>Son imprescindibles para el funcionamiento del sitio. No requieren consentimiento.</p>
        <table>
          <thead><tr><th>Cookie</th><th>Finalidad</th><th>Duración</th></tr></thead>
          <tbody>
            <tr><td>_session</td><td>Mantener la sesión del usuario</td><td>Sesión</td></tr>
          </tbody>
        </table>

        <h3>Cookies analíticas (Google Analytics 4)</h3>
        <p>Usamos Google Analytics 4 (GA4) para medir el tráfico y la interacción con el sitio. Los datos son anónimos.</p>
        <table>
          <thead><tr><th>Cookie</th><th>Finalidad</th><th>Duración</th></tr></thead>
          <tbody>
            <tr><td>_ga</td><td>Distinguir usuarios únicos</td><td>2 años</td></tr>
            <tr><td>_ga_*</td><td>Sesión de GA4</td><td>2 años</td></tr>
          </tbody>
        </table>
        <p>Puedes consultar la política de privacidad de Google en: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a></p>

        <h2>Cómo desactivar las cookies</h2>
        <p>Puedes configurar tu navegador para rechazar o eliminar cookies:</p>
        <ul>
          <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
          <li><strong>Firefox:</strong> Opciones → Privacidad y seguridad</li>
          <li><strong>Safari:</strong> Preferencias → Privacidad</li>
          <li><strong>Edge:</strong> Configuración → Privacidad, búsqueda y servicios</li>
        </ul>

        <h2>Más información</h2>
        <p>Para cualquier consulta sobre nuestra política de cookies, contacta por WhatsApp: <strong>+34 619 735 892</strong>.</p>

        <h2>Última actualización</h2>
        <p>Diciembre 2026.</p>
      </>
    ),
  },
};

export default function LegalPage({ type }: Props) {
  const page = PAGES[type];

  useEffect(() => {
    document.title = page.title;
  }, [page.title]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-white/5 px-6 py-4">
        <a href="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors">
          <Car className="w-5 h-5 text-amber-400" />
          <span className="font-bold tracking-wide">MaxiTaxi Gran Canaria</span>
        </a>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-white mb-10">{page.h1}</h1>
        <div className="prose prose-invert prose-amber max-w-none
          [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-3
          [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-amber-400 [&_h3]:mt-6 [&_h3]:mb-2
          [&_p]:text-white/70 [&_p]:leading-relaxed [&_p]:mb-4
          [&_ul]:text-white/70 [&_ul]:space-y-1 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5
          [&_li]:leading-relaxed
          [&_strong]:text-white
          [&_a]:text-amber-400 [&_a]:underline [&_a]:underline-offset-2
          [&_table]:w-full [&_table]:text-sm [&_table]:mb-4 [&_table]:border-collapse
          [&_th]:text-left [&_th]:text-white [&_th]:py-2 [&_th]:px-3 [&_th]:border-b [&_th]:border-white/10
          [&_td]:text-white/70 [&_td]:py-2 [&_td]:px-3 [&_td]:border-b [&_td]:border-white/5
        ">
          {page.content}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8 text-center">
        <p className="text-white/40 text-sm mb-4">© {new Date().getFullYear()} MaxiTaxi Gran Canaria</p>
        <div className="flex flex-wrap justify-center gap-6 text-xs text-white/40">
          <a href="/aviso-legal/" className="hover:text-white/70 transition-colors">Aviso Legal</a>
          <a href="/politica-privacidad/" className="hover:text-white/70 transition-colors">Privacidad</a>
          <a href="/terminos/" className="hover:text-white/70 transition-colors">Términos</a>
          <a href="/politica-cookies/" className="hover:text-white/70 transition-colors">Cookies</a>
        </div>
        <a
          href={`https://wa.me/${WA_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 text-sm text-amber-400 hover:text-amber-300 transition-colors"
        >
          WhatsApp: +34 619 735 892
        </a>
      </footer>
    </div>
  );
}
