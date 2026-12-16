export type TestimonialCase = {
  id: string
  petName: string
  species: 'perro' | 'gato'
  ageLabel?: string
  caseType: string
  shortQuote: string
  homeQuote?: string
  quoteMode?: 'literal' | 'summary'
  guardianLabel: string
  context: string
  approach: string
  observedChange: string
  photoSrc?: string
  photoAlt?: string
  hasConsent: boolean
  consentNotes?: string
}

export const testimonialCases: TestimonialCase[] = [
  {
    approach:
      'Se revisó la alimentación de partida y se planteó una alternativa nutricional más tolerable para su caso.',
    caseType: 'Digestión sensible',
    consentNotes:
      'Permiso aportado por la familia para publicar la historia.',
    context:
      'Su familia buscaba una alternativa porque no toleraba bien distintos piensos.',
    guardianLabel: 'Liz J. · Tutora de Tirma',
    hasConsent: true,
    homeQuote:
      'Ahora la noto más activa, hace bien sus caquitas y estoy muy contenta.',
    id: 'tirma',
    observedChange:
      'Su familia indicó más actividad, mejores heces y mayor bienestar percibido.',
    photoAlt: 'Tirma, perra pastor alemán compartida por su familia',
    photoSrc: '/images/cases/tirma.webp',
    petName: 'Tirma',
    quoteMode: 'literal',
    shortQuote:
      'A mi perro, una pastor alemán de 3 años, no le sentaba bien ningún pienso. Siempre terminaba por tener el estómago flojo, daba igual el pienso. Me recomendaron probar con una nutricionista canina y aquí estoy muy contenta. La perra ahora la noto más activa, hace bien sus caquitas y contenta estoy yo.',
    species: 'perro',
    ageLabel: '3 años',
  },
  {
    approach:
      'Se revisó la alimentación previa y se trabajó una dieta cocinada adaptada al caso.',
    caseType: 'Diarreas recurrentes',
    consentNotes:
      'Permiso aportado por la familia. Se publica como resumen porque el texto original menciona otro nombre profesional.',
    context:
      'Caso con problemas digestivos asociados a distintos piensos antes de revisar la alimentación.',
    guardianLabel: 'Alberto A. · Tutor de Thunder',
    hasConsent: true,
    homeQuote:
      'Con la dieta cocinada, su familia notó una mejora clara de las diarreas.',
    id: 'thunder',
    observedChange:
      'Su familia notó una mejora clara de las diarreas tras empezar la dieta cocinada.',
    photoAlt: 'Thunder, perro compartido por su familia',
    photoSrc: '/images/cases/thunder.webp',
    petName: 'Thunder',
    quoteMode: 'summary',
    shortQuote:
      'La familia de Thunder estaba preocupada por diarreas recurrentes asociadas a distintos piensos. Tras revisar la alimentación y aplicar una dieta cocinada, notó una mejora clara.',
    species: 'perro',
  },
  {
    approach:
      'Se ofreció orientación nutricional para que la familia pudiera tomar decisiones con más seguridad.',
    caseType: 'Orientación nutricional',
    consentNotes:
      'Permiso aportado por la familia. Se publica como resumen porque el texto original menciona otro nombre profesional.',
    context:
      'Familia que buscaba orientación profesional para mejorar la alimentación.',
    guardianLabel: 'Francisco R. · Tutor de Kenzo',
    hasConsent: true,
    homeQuote:
      'Confiamos en sus conocimientos de nutrición canina y quedamos muy satisfechos.',
    id: 'kenzo',
    observedChange:
      'Su familia expresó satisfacción con la orientación nutricional recibida.',
    photoAlt: 'Kenzo, perro compartido por su familia',
    photoSrc: '/images/cases/kenzo.webp',
    petName: 'Kenzo',
    quoteMode: 'summary',
    shortQuote:
      'La familia de Kenzo buscaba orientación nutricional y destacó la confianza en los conocimientos de nutrición canina y la satisfacción con el acompañamiento.',
    species: 'perro',
  },
  {
    approach:
      'Se acompañó la aplicación de cambios alimentarios de forma gradual y revisable.',
    caseType: 'Aplicación del cambio',
    consentNotes:
      'Permiso aportado por la familia para publicar la historia.',
    context:
      'Perrita en proceso de aplicar cambios en su alimentación.',
    guardianLabel: 'Sara F. · Tutora de Roma',
    hasConsent: true,
    homeQuote:
      'Estamos poniendo todo en práctica y ha mejorado sus heces; se ve mucho mejor.',
    id: 'roma',
    observedChange:
      'Su familia indicó mejoría de las heces y mejor aspecto general durante la aplicación.',
    photoAlt: 'Roma, perrita compartida por su familia',
    photoSrc: '/images/cases/roma.webp',
    petName: 'Roma',
    quoteMode: 'literal',
    shortQuote:
      'Estamos poniendo todo en práctica y la perrita ha mejorado sus heces y se ve mucho mejor.',
    species: 'perro',
  },
  {
    approach:
      'Se revisó alimentación actual, tolerancia digestiva, rutina y recomendaciones clínicas previas.',
    caseType: 'Digestión sensible / caso pancreático',
    consentNotes:
      'Caso de estructura interna. No publicar hasta contar con permiso explícito de la familia.',
    context:
      'Su familia quería adaptar la alimentación con más seguridad por antecedentes digestivos.',
    guardianLabel: 'Familia de Thor',
    hasConsent: false,
    id: 'thor',
    observedChange:
      'La familia reportó mejor comprensión del plan y una transición más ordenada.',
    petName: 'Thor',
    shortQuote: 'Nos ayudó a entender cómo avanzar sin improvisar.',
    species: 'perro',
    ageLabel: 'Senior',
  },
  {
    approach:
      'Se evaluaron su alimentación, sus necesidades nutricionales y sus hábitos de hidratación. Se planteó una transición gradual a una dieta húmeda completa y equilibrada, ajustada a su edad y condición corporal.',
    caseType: 'Senior · hidratación',
    consentNotes: 'Caso de Kathia. Ricardo confirma permiso de la familia (16/12/2026).',
    context:
      'Gata senior de 12 años que bebía poca agua y había perdido interés por su comida habitual.',
    guardianLabel: 'Resumen de Kathia, con permiso de su familia',
    hasConsent: true,
    homeQuote:
      'Luna volvió a aceptar mejor sus comidas y toma más humedad con la alimentación.',
    id: 'luna',
    observedChange:
      'Su familia observó que aceptaba mejor las comidas y tomaba más humedad a través de la alimentación.',
    petName: 'Luna',
    photoAlt: 'Ilustración de una gata gris y blanca',
    photoSrc: '/images/cases/luna.webp',
    quoteMode: 'summary',
    shortQuote:
      'Luna había perdido interés por su comida y su familia estaba preocupada porque bebía poca agua. Revisamos sus hábitos y adaptamos poco a poco su alimentación para que tomara más humedad, respetando lo que necesita a su edad.',
    species: 'gato',
    ageLabel: '12 años',
  },
  {
    approach:
      'Se calcularon sus necesidades energéticas y una ración diaria individual para bajar de peso de forma progresiva, con horarios de comida fijos y seguimiento de su evolución.',
    caseType: 'Control de peso',
    consentNotes: 'Caso de Kathia. Ricardo confirma permiso de la familia (16/12/2026).',
    context:
      'Gato esterilizado de 6 años con sobrepeso que pedía comida a menudo entre tomas.',
    guardianLabel: 'Resumen de Kathia, con permiso de su familia',
    hasConsent: true,
    homeQuote:
      'Controlar el peso de Leo no fue solo darle menos: fue ajustar raciones y horarios.',
    id: 'leo',
    observedChange:
      'Su familia observó que pedía menos comida entre tomas y que sus hábitos mejoraron. El seguimiento permitió valorar su avance hacia un peso más saludable.',
    petName: 'Leo',
    photoAlt: 'Ilustración de un gato naranja',
    photoSrc: '/images/cases/leo.webp',
    quoteMode: 'summary',
    shortQuote:
      'Leo pedía comida a todas horas y había ganado peso tras la esterilización. Controlar el peso no es solo darle menos: ajustamos sus raciones a lo que gasta y repartimos las tomas para que le fuera más fácil.',
    species: 'gato',
    ageLabel: '6 años',
  },
]

export const publicTestimonialCases = testimonialCases.filter(
  (testimonialCase) => testimonialCase.hasConsent,
)

export const hasPublicTestimonialCases = publicTestimonialCases.length > 0

export const displayTestimonialCases = publicTestimonialCases

export const homeTestimonialCases = displayTestimonialCases.slice(0, 4)
