import { valuationPrice } from './plans'

export type LegalPageKey = 'legalNotice' | 'privacy' | 'cookies' | 'terms'

export type LegalSection = {
  content: string
  title: string
}

export type LegalPageContent = {
  intro: string
  sections: LegalSection[]
  title: string
}

const placeholderMarker = '[COMPLETAR:'
const internalOnlySectionTitles = new Set(['Datos pendientes de confirmación'])

const contactEmail = 'hola@vetkathia.com'

// Solo en las condiciones: la ley de consumidores exige un teléfono (arts. 21.3 y 97.1.c).
// El seguimiento sigue siendo solo por email (Ricardo, 23/12/2026).
const contactPhone = '+34 680 548 718'

const responsible = [
  `Titular de la web y de los servicios: Kathia Sovero Silva Santisteban, veterinaria colegiada n.º 2809556, que presta los servicios a título individual con el nombre comercial VetKathia.`,
  `NIF: 51236112R.`,
  `Dirección de contacto: Calle Isla de Tavira 12, 9.º B, 28035 Madrid, España.`,
  `Email: ${contactEmail}.`,
].join(' ')

const healthLimits =
  'VetKathia ofrece orientación nutricional veterinaria online. No atiende urgencias y no sustituye el diagnóstico, las pruebas, el tratamiento ni el seguimiento presencial de tu veterinario habitual, sobre todo si hay síntomas activos, medicación o una enfermedad compleja.'

const services =
  'Valoración Nutricional (videollamada de 60 minutos), Plan Personalizado, Plan con Acompañamiento (1 mes de seguimiento), planes para animales con patología y revisión puntual. El contenido y el precio de cada uno son los que aparecen en la página de planes en el momento de contratar.'

export const legalPages: Record<LegalPageKey, LegalPageContent> = {
  legalNotice: {
    intro:
      'Información legal de VetKathia, conforme a la Ley 34/2002 de servicios de la sociedad de la información (LSSI).',
    sections: [
      {
        content: responsible,
        title: 'Responsable',
      },
      {
        content:
          'Título: Veterinaria por la Universidad Alfonso X el Sabio (España). Colegiada en el Colegio Oficial de Veterinarios de Madrid con el n.º 2809556. Su ejercicio profesional se rige por el Código Deontológico para el Ejercicio de la Profesión Veterinaria del Consejo General de Colegios Veterinarios de España, que puedes consultar en colvet.es.',
        title: 'Datos profesionales',
      },
      {
        content: `Esta web informa sobre servicios online de nutrición veterinaria para perros y gatos y permite contratarlos: ${services}`,
        title: 'Actividad del sitio',
      },
      {
        content:
          'Los contenidos de la web son informativos. No son un diagnóstico ni un tratamiento para un animal concreto y no deben usarse para retrasar una atención veterinaria urgente.',
        title: 'Uso de la información',
      },
      {
        content: healthLimits,
        title: 'Limitación sanitaria',
      },
      {
        content:
          'Si tu perro o gato tiene síntomas graves, empeora rápido, tiene dolor intenso, vómitos repetidos, diarrea intensa, dificultad para respirar, sangrado, convulsiones o está muy decaído, contacta con tu veterinario o con un servicio de urgencias.',
        title: 'No urgencias veterinarias',
      },
      {
        content:
          'Los textos, imágenes, logotipo y diseño de la web son de VetKathia o se usan con permiso. No pueden copiarse ni reutilizarse con fines comerciales sin autorización. Los planes y menús entregados son para uso personal del cliente con su animal.',
        title: 'Propiedad intelectual',
      },
      {
        content:
          'La web se rige por la legislación española. Si eres consumidor, conservas los derechos que te reconozca la ley de tu país de residencia.',
        title: 'Legislación aplicable',
      },
    ],
    title: 'Aviso legal',
  },
  privacy: {
    intro:
      'Cómo trata VetKathia tus datos personales, conforme al Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).',
    sections: [
      {
        content: responsible,
        title: 'Responsable del tratamiento',
      },
      {
        content:
          'Tratamos los datos que nos das al reservar, al rellenar el cuestionario, al hacer el test gratuito, al desistir del contrato en la web o al escribirnos: nombre, email, teléfono, ciudad y país si los indicas, y los datos de tu perro o gato (nombre, especie, raza, sexo, edad, peso, microchip, dónde vive, con qué animales convive, actividad, alimentación, salud, análisis e informes que quieras compartir). No pedimos datos de salud de personas. En el cuestionario, los campos con asterisco son obligatorios: sin ellos no podemos preparar el servicio. El resto son opcionales. Junto al cuestionario recibimos también la página o campaña desde la que llegaste a la web. Los datos de pago los recoge directamente la pasarela de pago de Cal.com; VetKathia no ve ni guarda los datos de tu tarjeta. Si desistes en la web, te pedimos solo tu nombre, tu email, el servicio que contrataste y, si quieres, la fecha.',
        title: 'Qué datos tratamos',
      },
      {
        content:
          'Usamos tus datos para gestionar la reserva y el pago, preparar la valoración y el plan, hacer la videollamada y el seguimiento contratado, responder a tus mensajes, tramitar tu desistimiento y enviarte su acuse de recibo, y atender posibles reclamaciones. Si haces el test gratuito, guardamos tu email, tus respuestas y el resultado para enviarte el resultado por email y para que Kathia pueda escribirte sobre él. Solo si marcas la casilla del test te enviamos por email consejos de alimentación y novedades de VetKathia; cada email incluye un enlace para darte de baja. Tras la videollamada también podemos enviarte una invitación para dejar tu opinión sobre el servicio. No los usamos para enviarte publicidad sin tu permiso y no tomamos decisiones automatizadas.',
        title: 'Para qué los usamos',
      },
      {
        content:
          'La base legal es la ejecución del servicio que contratas o que pides antes de contratar (art. 6.1.b RGPD). Para tramitar tu desistimiento, la base es cumplir una obligación legal (art. 6.1.c). Si nos escribes sin contratar o haces el test gratuito, la base es tu consentimiento (art. 6.1.a), que puedes retirar cuando quieras. Para los consejos y novedades por email, la base es el consentimiento que das al marcar la casilla del test, separado del anterior y opcional (art. 6.1.a RGPD y art. 21 de la Ley 34/2002, LSSI). Para conservar datos ante posibles reclamaciones, para saber por qué vía nos conocen nuestros clientes y para invitarte a opinar sobre el servicio que has recibido, la base es el interés legítimo (art. 6.1.f): defendernos ante una reclamación y mejorar el servicio.',
        title: 'Base jurídica',
      },
      {
        content:
          'La información de salud del animal solo se usa para preparar el servicio. Se recoge en nuestro cuestionario, no en la reserva: no la escribas en las notas de Cal.com. No la enviamos a Cal.com, a la pasarela de pago ni a herramientas de analítica, y no se publica ningún caso sin tu consentimiento expreso.',
        title: 'Datos del animal y salud',
      },
      {
        content:
          `Cuando terminamos el servicio, Kathia puede enviarte un email con copia oculta a Trustpilot (Trustpilot A/S, Dinamarca) para que te mande una invitación a dejar tu opinión. Ese email no incluye datos de tu perro o gato ni de su salud, y Trustpilot, que actúa como encargado del tratamiento, solo usa tu nombre y tu email para enviarte la invitación. Tú decides si escribes y publicas la opinión: si lo haces, Trustpilot la trata según sus propias condiciones y su política de privacidad. Puedes oponerte a recibir estas invitaciones en cualquier momento escribiendo a ${contactEmail} o con el enlace de baja del propio email de Trustpilot.`,
        title: 'Invitaciones a dejar tu opinión',
      },
      {
        content:
          'No vendemos ni cedemos tus datos. Solo acceden a ellos los proveedores que necesitamos para prestar el servicio: Cal.com (agenda y reserva) y la pasarela de pago que integra, Whop (cobro con tarjeta), Google Meet (videollamada), Formspree (envío del cuestionario y, de respaldo, de los datos del test y del desistimiento), Brevo (empresa francesa, guarda los contactos del test, envía el aviso y el acuse de recibo del desistimiento, envía el resultado del test por email y los consejos a quien los ha aceptado), Vercel (alojamiento de la web), Cloudflare (reenvía a nuestro buzón el correo que llega a hola@vetkathia.com), Google (buzón de Gmail donde leemos ese correo y, si lo aceptas, Google Analytics), Cookiebot de Usercentrics (gestión del consentimiento de cookies) y Trustpilot (envío de invitaciones a dejar una opinión tras el servicio, solo con tu nombre y email).',
        title: 'Destinatarios y proveedores',
      },
      {
        content:
          'Algunos de estos proveedores están en Estados Unidos. En esos casos la transferencia se ampara en el Marco de Privacidad de Datos UE-EE. UU., cuando el proveedor está adherido (por ejemplo, Cal.com), o en las cláusulas contractuales tipo aprobadas por la Comisión Europea (por ejemplo, Formspree). Puedes pedirnos más información sobre estas garantías por email. Trustpilot tiene su sede en la UE, pero puede tratar datos fuera del Espacio Económico Europeo con las garantías que declara en su política de privacidad (decisiones de adecuación o cláusulas contractuales tipo).',
        title: 'Transferencias internacionales',
      },
      {
        content:
          'Si contratas un servicio, guardamos tus datos y los del caso durante 5 años desde el último servicio, el plazo para posibles reclamaciones. Si solo nos escribes, rellenas el formulario o haces el test sin contratar, los borramos en un máximo de 12 meses. Si aceptaste recibir consejos por email, conservamos tu email para enviártelos hasta que te des de baja. Puedes pedir que los borremos antes, salvo lo que debamos conservar por ley.',
        title: 'Plazo de conservación',
      },
      {
        content: `Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos, y retirar tu consentimiento cuando quieras sin que afecte a lo tratado antes, escribiendo a ${contactEmail}. Te respondemos en el plazo máximo de un mes. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es) o ante la autoridad de tu país.`,
        title: 'Tus derechos',
      },
      {
        content:
          'Debes ser mayor de 18 años para contratar. Si nos das datos de otra persona, debes contar con su permiso.',
        title: 'Edad y datos de terceros',
      },
      {
        content:
          'Solo usamos cookies de estadística (Google Analytics) si las aceptas en el aviso de cookies. Nos dicen cuántas personas visitan la web y qué páginas ven, sin identificarte ni usar datos del cuestionario. No usamos cookies de publicidad. Tienes el detalle en la política de cookies.',
        title: 'Cookies y analítica',
      },
    ],
    title: 'Privacidad',
  },
  cookies: {
    intro:
      'Qué cookies y almacenamiento usa la web de VetKathia.',
    sections: [
      {
        content: responsible,
        title: 'Responsable',
      },
      {
        content:
          'Al entrar te mostramos un aviso de cookies gestionado por Cookiebot (Usercentrics A/S, Dinamarca). Las cookies necesarias funcionan siempre porque sin ellas la web no puede recordar tu elección. Las de estadística solo se instalan si las aceptas, y puedes rechazarlas con el mismo esfuerzo que aceptarlas. No usamos cookies de publicidad ni de redes sociales.',
        title: 'Cómo pedimos tu permiso',
      },
      {
        content:
          'Necesarias: la cookie CookieConsent de Cookiebot guarda tu elección durante 12 meses. Estadística (solo si las aceptas): Google Analytics 4, de Google Ireland Ltd., usa las cookies _ga y _ga_<ID> durante un máximo de 2 años para contar visitas y ver qué páginas se usan. No enviamos a Google tu nombre, tu email ni nada del cuestionario. Google puede tratar datos en EE. UU. dentro del Marco de Privacidad de Datos UE-EE. UU. Al final de esta página tienes la lista completa y actualizada que genera Cookiebot.',
        title: 'Cookies utilizadas',
      },
      {
        content:
          'Puedes cambiar o retirar tu permiso cuando quieras desde el enlace «Preferencias de cookies» del pie de la web. También puedes borrar las cookies desde la configuración de tu navegador.',
        title: 'Cambiar tu elección',
      },
      {
        content:
          'Solo si aceptas las cookies de estadística, la web guarda en tu navegador (almacenamiento local y de sesión, no cookies) de qué enlace o campaña llegaste, por ejemplo un anuncio o una publicación. Se usa para saber por dónde nos conociste y se envía junto al cuestionario si lo rellenas, a través de Formspree, nuestro proveedor de formularios. También guarda, solo durante la sesión, que has vuelto de reservar, para no contarlo dos veces. Si no aceptas, no se guarda nada en tu navegador: el cuestionario solo incluye la página o campaña desde la que llegaste en esa misma visita. Si retiras el permiso, se borra. También puedes borrarlo desde la configuración de tu navegador.',
        title: 'Almacenamiento en el navegador',
      },
      {
        content:
          'Las tipografías se sirven desde la propia web, sin terceros. Al reservar vas a la web de Cal.com, que aplica su propia política de cookies.',
        title: 'Herramientas y proveedores',
      },
      {
        content:
          'Si añadimos otras cookies, por ejemplo de publicidad, actualizaremos esta política y te pediremos permiso antes de instalarlas.',
        title: 'Cambios',
      },
    ],
    title: 'Cookies',
  },
  terms: {
    intro:
      'Condiciones para contratar los servicios online de VetKathia. Al reservar y pagar, las aceptas.',
    sections: [
      {
        content: `${responsible} Teléfono: ${contactPhone}, para información antes de contratar y reclamaciones. El seguimiento de los planes se hace solo por email.`,
        title: 'Responsable',
      },
      {
        content: `VetKathia ofrece servicios online de nutrición veterinaria para perros y gatos: ${services} Todos los servicios se prestan por videollamada y por escrito; no hay consulta presencial.`,
        title: 'Servicios',
      },
      {
        content:
          'Reservas en Cal.com la Valoración Nutricional o un plan, que la incluye: eliges día y hora y pagas en ese momento. Después rellenas el cuestionario al menos 24 horas antes de la cita. En la videollamada, Kathia revisa el caso y, si hace falta, te recomienda un plan. Contratar ese plan es opcional: si lo haces en los 30 días siguientes a la videollamada, el precio de la valoración se descuenta y solo pagas la diferencia, con el enlace de pago que Kathia te envía por email. En la patología compleja el precio se cierra tras la valoración; si Kathia no acepta el caso, solo pagas la valoración. Si en la videollamada vemos que el plan reservado no corresponde a su caso, te lo explicamos antes de formular el menú: podrás pagar la diferencia, cambiar de plan o solicitar la devolución de la diferencia si el plan adecuado es inferior. Si el caso no encaja o necesita antes atención clínica, solo se cobra la valoración. Puedes revisar y corregir tus datos antes de confirmar la reserva. El contrato se formaliza en español y recibes la confirmación por email.',
        title: 'Proceso de contratación',
      },
      {
        content:
          `Los precios están en euros, son los que aparecen en la web al contratar y son el precio final por animal: no hay cargos adicionales. Cada animal necesita su propia valoración y su plan. El precio de cada plan suma dos partes: la Valoración Nutricional, que se presta primero y por separado y cuesta ${valuationPrice}, y el resto, que corresponde a la elaboración del plan y, si lo incluye, a su seguimiento. El pago se hace con tarjeta a través de la pasarela de pago integrada en Cal.com o con el enlace de pago que Kathia te envía por email. VetKathia no recibe ni guarda los datos de tu tarjeta.`,
        title: 'Precio y pago',
      },
      {
        content:
          'Los menús en PDF se entregan por email en un máximo de 7 días desde la videollamada, o de 10 días en los planes con patología. El seguimiento de 1 mes se hace solo por email, empieza el día que recibes el PDF y dura 30 días naturales. Kathia responde en 1 día laborable, de lunes a viernes de 10:00 a 19:00, e incluye hasta 2 cambios del menú. No es un canal de urgencias.',
        title: 'Plazos de entrega',
      },
      {
        content:
          'Puedes cambiar o cancelar la cita desde el enlace del email de confirmación de Cal.com hasta 2 días laborables antes. Si Kathia tuviera que cancelar, te propondrá otra fecha o te devolverá el importe completo, como prefieras. Esta política se suma a tu derecho legal de desistimiento, que explicamos más abajo y que siempre prevalece.',
        title: 'Política de cancelación y cambios',
      },
      {
        content:
          'Si cancelas con al menos 2 días laborables de antelación, te devolvemos el importe completo a la misma tarjeta. Si cancelas más tarde o no te conectas a la cita, pierdes el importe pagado, también si habías reservado un plan: ese hueco queda reservado solo para ti y Kathia prepara tu caso antes de la videollamada. Hay dos excepciones: que sigas en plazo de desistimiento y lo ejerzas, o que no pudieras avisar ni asistir por una causa de fuerza mayor que puedas justificar. Si algo de lo entregado no se ajusta a lo contratado, dínoslo: lo corregimos o te devolvemos la parte que corresponda. Nada de esto limita los derechos que te da la ley como consumidor.',
        title: 'Política de reembolso',
      },
      {
        content:
          `Como consumidor tienes derecho a desistir del contrato en 14 días naturales desde el día en que reservas y pagas, sin dar motivos y sin penalización. Si más tarde pagas la diferencia de un plan, ese pago tiene su propio plazo de 14 días. Para desistir basta con que nos lo comuniques antes de que acabe el plazo con una declaración clara, por email a ${contactEmail} o por correo postal a la dirección de arriba. Puedes usar el formulario del apartado siguiente, pero no es obligatorio.\n\nTambién puedes ejercer tu derecho de desistimiento en línea en www.vetkathia.com/desistir, con el enlace «Desistir del contrato aquí» que tienes en el pie de todas las páginas de la web. Si utilizas esta función en línea, te enviaremos sin demora indebida un acuse de recibo del desistimiento por email, que incluirá su contenido y la fecha y hora de presentación.\n\nTe devolveremos todo lo pagado en un máximo de 14 días naturales desde que nos lo comuniques, con el mismo medio de pago y sin gastos para ti.\n\nSi quieres que el servicio empiece antes de que acaben los 14 días, debes solicitarlo expresamente al contratar, marcando la casilla correspondiente. Si no lo solicitas, la videollamada se hará cuando acabe ese plazo. El servicio empieza cuando Kathia comienza a preparar tu caso con el cuestionario que nos envías; la videollamada y la elaboración del plan también forman parte de él. Si desistes con el servicio ya empezado, pagas la parte ya prestada hasta ese momento, en proporción al precio total, y te devolvemos el resto. Si desistes antes de que empiece, te devolvemos todo.\n\nLa videollamada es una hora reservada solo para ti. Si has solicitado que el servicio empiece antes, no te conectas y no has desistido antes de la hora de la cita, la Valoración Nutricional se considera prestada, porque esa hora se ha reservado para ti y Kathia ha estado disponible. Por eso, si desistes después, no se devuelve su precio (${valuationPrice}). Si habías pagado un plan, te devolvemos la parte del plan que no se haya elaborado. Esto no se aplica si faltaste por una causa de fuerza mayor que puedas justificar.\n\nCuando el servicio se ha prestado por completo, pierdes el derecho de desistimiento: en la Valoración Nutricional, al terminar la videollamada; en el Plan Personalizado, al recibir el menú en PDF; en los planes con seguimiento, al terminar el mes de seguimiento.`,
        title: 'Derecho de desistimiento',
      },
      {
        content:
          `Lo más rápido es hacerlo en www.vetkathia.com/desistir. Si prefieres escribirnos, copia este texto en un email solo si quieres desistir del contrato:\n\nA la atención de Kathia Sovero Silva Santisteban (VetKathia), Calle Isla de Tavira 12, 9.º B, 28035 Madrid, ${contactPhone}, ${contactEmail}:\nPor la presente le comunico que desisto de mi contrato de prestación del siguiente servicio: (servicio contratado).\nContratado el: (fecha).\nNombre del consumidor: (tu nombre).\nDomicilio del consumidor: (tu dirección).\nFecha: (fecha de hoy).\nFirma: (solo si lo envías en papel).`,
        title: 'Modelo de formulario de desistimiento',
      },
      {
        content:
          'La información de tu animal que nos das en el cuestionario se usa solo para preparar el servicio. Si el caso necesita antes una revisión clínica, pruebas o atención presencial, Kathia te lo dirá antes de cambiar su alimentación.',
        title: 'Cuestionario nutricional',
      },
      {
        content: healthLimits,
        title: 'Limitación sanitaria',
      },
      {
        content:
          'Este servicio no atiende urgencias. Si tu animal tiene síntomas graves o empeora, contacta con un servicio veterinario de urgencias o con tu veterinario habitual.',
        title: 'No urgencias veterinarias',
      },
      {
        content: `Si tienes una queja, escríbenos a ${contactEmail} o a la dirección postal de arriba, o llama al ${contactPhone}. Te confirmaremos por escrito que la hemos recibido y te responderemos en un máximo de 10 días. Estas condiciones se rigen por la legislación española, sin perjuicio de los derechos que te reconozca la ley de tu país de residencia como consumidor.`,
        title: 'Reclamaciones y ley aplicable',
      },
    ],
    title: 'Condiciones',
  },
}

function legalPagesIntro(page: LegalPageKey) {
  return legalPages[page].intro
}

const publishedLegalIntros: Record<LegalPageKey, string> = {
  cookies: legalPagesIntro('cookies'),
  legalNotice: legalPagesIntro('legalNotice'),
  privacy: legalPagesIntro('privacy'),
  terms: legalPagesIntro('terms'),
}

function hasPlaceholder(value: string) {
  return value.includes(placeholderMarker)
}

function findSection(page: LegalPageKey, title: string) {
  return legalPages[page].sections.find((section) => section.title === title)
}

function pageHasPlaceholders(page: LegalPageKey) {
  const content = legalPages[page]

  return (
    hasPlaceholder(content.intro) ||
    content.sections.some((section) => hasPlaceholder(section.content))
  )
}

function sectionIsCompleted(page: LegalPageKey, title: string) {
  const section = findSection(page, title)

  return Boolean(section && !hasPlaceholder(section.content))
}

export function getLegalIntro(
  page: LegalPageKey,
  legalContentReady: boolean,
) {
  return legalContentReady ? publishedLegalIntros[page] : legalPages[page].intro
}

export function getVisibleLegalSections(
  page: LegalPageKey,
  legalContentReady: boolean,
) {
  const sections = legalPages[page].sections

  if (!legalContentReady) return sections

  return sections.filter(
    (section) =>
      !internalOnlySectionTitles.has(section.title) &&
      !hasPlaceholder(section.content),
  )
}

export function hasLegalPlaceholders() {
  return (Object.keys(legalPages) as LegalPageKey[]).some(pageHasPlaceholders)
}

export function getLegalReadinessStatus(contactEmail = '') {
  const contactConfigured = Boolean(contactEmail.trim())
  const responsibleConfigured =
    sectionIsCompleted('legalNotice', 'Responsable') &&
    sectionIsCompleted('privacy', 'Responsable del tratamiento') &&
    sectionIsCompleted('terms', 'Responsable')
  const privacyConfigured = !pageHasPlaceholders('privacy')
  const cancellationRefundConfigured =
    sectionIsCompleted('terms', 'Política de cancelación y cambios') &&
    sectionIsCompleted('terms', 'Política de reembolso')
  const legalPlaceholdersResolved = !hasLegalPlaceholders()
  const ready =
    contactConfigured &&
    responsibleConfigured &&
    privacyConfigured &&
    cancellationRefundConfigured &&
    legalPlaceholdersResolved
  const missingItems = [
    !contactConfigured ? 'contacto legal' : '',
    !responsibleConfigured ? 'responsable' : '',
    !privacyConfigured ? 'privacidad' : '',
    !cancellationRefundConfigured ? 'cancelación y reembolso' : '',
    !legalPlaceholdersResolved ? 'marcadores legales pendientes' : '',
  ].filter(Boolean)

  return {
    cancellationRefundConfigured,
    contactConfigured,
    legalPlaceholdersResolved,
    missingItems,
    privacyConfigured,
    ready,
    responsibleConfigured,
  }
}
