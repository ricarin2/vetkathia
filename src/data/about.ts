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

// Página «Sobre mí»: listas cortas, cada idea una sola vez.
export const aboutApproach = [
  'BARF puede encajar en algunos casos, pero no es el único camino.',
  'A veces tiene más sentido una dieta cocinada, mixta, natural comercial o una transición gradual.',
  'Valoro especie, etapa de vida, salud, alimentación actual y rutina familiar.',
  'La recomendación depende del animal, no de una moda.',
]

// En el mismo orden que los iconos de AboutPage (perro, gato, senior, patología).
export const aboutCaseTypes = [
  'Perros con digestiones sensibles, sobrepeso o dudas con las cantidades.',
  'Gatos que comen poco, son selectivos o beben poca agua.',
  'Perros y gatos senior cuyas necesidades han cambiado con los años.',
  'Casos con patologías, valorando antes si necesitan atención clínica.',
]

export const aboutLimits = [
  'No prometo curas ni resultados garantizados.',
  'No sustituyo urgencias veterinarias ni el seguimiento de tu veterinario habitual.',
  'No uso recetas universales ni planes copiados de internet.',
  'No hago consultas a domicilio: todo es online, por videollamada.',
]
