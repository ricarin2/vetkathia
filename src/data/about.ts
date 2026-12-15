export const aboutCredentials = {
  education: [],
  focus: 'Nutrición natural para perros y gatos',
  licenseNumber: '6552476',
  publicExperience: '',
  role: 'Veterinaria nutricionista',
}


export type KathiaProfile = {
  kathiaPhotoSrc?: string
  kathiaPhotoAlt?: string
  /**
   * Hueco para una segunda foto real de Kathia (por ejemplo, en consulta o
   * con un paciente). Mientras no exista, la home no muestra ninguna imagen
   * en «Soy Kathia» para no repetir la del hero.
   */
  kathiaSecondPhotoSrc?: string
  kathiaSecondPhotoAlt?: string
  collegiateNumber?: string
}

export const kathiaProfile: KathiaProfile = {
  kathiaPhotoSrc: '/images/kathia-vet-900.webp',
  kathiaPhotoAlt: 'Kathia, veterinaria de VetKathia',
  collegiateNumber: aboutCredentials.licenseNumber,
}

export const visibleAboutCredentials = [
  aboutCredentials.role
    ? {
        label: 'Perfil profesional',
        value: aboutCredentials.role,
      }
    : null,
  aboutCredentials.focus
    ? {
        label: 'Área de trabajo',
        value: aboutCredentials.focus,
      }
    : null,
  aboutCredentials.licenseNumber
    ? {
        label: 'Número colegial',
        value: aboutCredentials.licenseNumber,
      }
    : null,
  aboutCredentials.publicExperience
    ? {
        label: 'Experiencia',
        value: aboutCredentials.publicExperience,
      }
    : null,
].filter(Boolean) as Array<{ label: string; value: string }>

export const aboutTrustPillars = [
  {
    text: 'Antes de cambiar nada, reviso su edad, peso, salud, análisis y lo que come hoy.',
    title: 'Criterio veterinario',
  },
  {
    text: 'Sabrás qué cambiar, por qué y en qué orden. Sin dietas de moda.',
    title: 'Te explico cada cambio',
  },
  {
    text: 'Menú con cantidades exactas y cambios poco a poco, adaptado a tu rutina.',
    title: 'Fácil de seguir en casa',
  },
  {
    text: 'No sustituye urgencias ni el seguimiento clínico habitual cuando hay patologías complejas.',
    title: 'Límites del servicio',
  },
]

export const aboutBlocks = [
  {
    items: [
      'Valoro especie, etapa de vida, salud, alimentación actual y rutina familiar.',
      'Busco planes realistas y aplicables en el día a día.',
      'Trabajo sin extremos: natural no significa improvisado.',
    ],
    title: 'Mi enfoque',
  },
  {
    items: [
      'Perros y gatos que necesitan mejorar su alimentación.',
      'Animales senior que requieren revisar necesidades y tolerancias.',
      'Digestiones sensibles, sobrepeso, dudas con cantidades o transiciones a comida real.',
      'Casos con patologías, siempre valorando si necesitan atención clínica previa.',
    ],
    title: 'Qué tipo de casos trabajo',
  },
  {
    items: [
      'No prometo curas ni resultados garantizados.',
      'No sustituyo urgencias veterinarias ni el seguimiento de tu veterinario habitual.',
      'No uso recetas universales ni planes copiados de internet.',
    ],
    title: 'Qué no hago',
  },
  {
    items: [
      'BARF puede encajar en algunos casos, pero no es el único camino.',
      'A veces tiene más sentido una dieta cocinada, mixta, natural comercial o una transición gradual.',
      'La recomendación depende del animal, no de una moda.',
    ],
    title: 'Por qué no sigo una única dieta para todos',
  },
]
