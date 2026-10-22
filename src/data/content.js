// Contenido de la landing de Renacer. Editar aquí precios, textos, etc.

export const stats = [
  { value: '+500', label: 'mamás acompañadas' },
  { value: '98%', label: 'satisfacción' },
  { value: '4', label: 'programas especiales' },
]

export const values = [
  {
    id: 'empatia',
    title: 'Empatía real',
    text: 'Hablamos desde la experiencia vivida, con honestidad y sin juicios. Aquí te entendemos.',
    icon: 'heart',
  },
  {
    id: 'acompanamiento',
    title: 'Acompañamiento',
    text: 'No estarás sola. Cada guía y curso está diseñado para que sientas que tienes a alguien a tu lado.',
    icon: 'people',
  },
  {
    id: 'transformacion',
    title: 'Transformación',
    text: 'La maternidad también puede ser un reencuentro contigo misma. Aquí renaces tú también.',
    icon: 'star',
  },
]

export const products = [
  {
    id: 'guia-lactancia',
    tag: 'EBOOK',
    tagIconTitle: 'Guía Completa de Lactancia Materna',
    bannerTitle: 'Guía Completa de Lactancia Materna',
    bannerSub: null,
    banner: 'linear-gradient(148deg, #c97e5a 0%, #8b4513 100%)',
    icon: 'book',
    popular: false,
    title: 'Guía Completa de Lactancia Materna',
    desc: 'Todo lo que necesitas para iniciar, mantener y disfrutar la lactancia con confianza y amor, desde el primer agarre hasta el destete.',
    features: [
      'Técnicas de agarre y posiciones',
      'Problemas comunes y cómo resolverlos',
      'Nutrición y autocuidado de la mamá',
    ],
    price: '$XX',
    ctaLabel: 'Quiero este ebook →',
    ctaHref: '/descargar-ebook',
    ctaStyle: 'primary',
  },
  {
    id: 'curso-ama-maternidad',
    tag: 'CURSO',
    bannerTitle: 'Ama tu Maternidad',
    bannerSub: 'Curso en Video · 6 módulos',
    banner: 'linear-gradient(148deg, #e8a87c 0%, #c97e5a 52%, #8b4513 100%)',
    icon: 'play',
    popular: true,
    title: 'Ama tu Maternidad — Curso en Video',
    desc: 'Un recorrido transformador en 6 módulos para reconectar con tu instinto materno y encontrar alegría en cada etapa del camino.',
    features: [
      'Sueño, crianza y bienestar emocional',
      'Cuidados del recién nacido y postparto',
      'Acceso de por vida + comunidad privada',
    ],
    price: '$XX',
    ctaLabel: 'Empezar el curso →',
    ctaHref: '/carrito',
    ctaStyle: 'dark',
  },
  {
    id: 'lista-regalos',
    tag: 'GUÍA',
    bannerTitle: 'Crea la lista correcta de regalos para tu baby shower',
    bannerSub: null,
    banner: 'linear-gradient(148deg, #e8a87c 0%, #c97e5a 100%)',
    icon: 'gift',
    popular: false,
    title: 'Crea la lista correcta de regalos para tu baby shower',
    desc: 'Descubre exactamente qué pedir (y qué evitar) para que cada regalo sea útil, práctico y lleno de amor desde el primer día.',
    features: [
      'Lista curada de regalos esenciales',
      'Qué evitar y por qué',
      'Cómo organizar tu lista online paso a paso',
    ],
    price: '$XX',
    ctaLabel: 'Quiero esta guía →',
    ctaStyle: 'primary',
  },
  {
    id: 'organiza-baby-shower',
    tag: 'GUÍA',
    bannerTitle: 'Organiza un baby shower hermoso y en tiempo récord',
    bannerSub: null,
    banner: 'linear-gradient(148deg, #c97e5a 0%, #5c2a0a 100%)',
    icon: 'calendar',
    popular: false,
    title: 'Guía completa para organizar un baby shower hermoso y en tiempo récord',
    desc: 'Planifica el baby shower perfecto sin estrés: decoración, menú, juegos y más. Todo lo que necesitas en una sola guía.',
    features: [
      'Checklist de organización paso a paso',
      'Ideas de decoración y temáticas',
      'Juegos y actividades para las invitadas',
    ],
    price: '$XX',
    ctaLabel: 'Organizar mi baby shower →',
    ctaStyle: 'primary',
  },
]

export const topics = [
  '🤱 Lactancia materna',
  '👶 Cuidados del bebé',
  '🌙 Sueño del bebé',
  '💛 Crianza respetuosa',
  '🌸 Salud emocional de mamá',
  '✨ Recuperación postparto',
  '🥗 Nutrición materna',
  '🌟 Estimulación temprana',
]

export const testimonials = [
  {
    id: 't1',
    quote:
      'Gracias a Renacer pude superar mis miedos con la lactancia. La guía es clara, tierna y tan completa. ¡La recomiendo a todas las mamás!',
    initial: 'S',
    name: 'Sofía M.',
    meta: 'Mamá de Lucía, 4 meses',
  },
  {
    id: 't2',
    quote:
      'El curso cambió mi perspectiva completamente. Dejé de sentirme sola y empecé a disfrutar la maternidad como nunca antes imaginé.',
    initial: 'V',
    name: 'Valentina R.',
    meta: 'Mamá de Mateo, 8 meses',
  },
  {
    id: 't3',
    quote:
      'Nunca esperé que un ebook pudiera hacerme llorar de emoción. Renacer me devolvió la confianza en mí misma como mamá.',
    initial: 'C',
    name: 'Camila F.',
    meta: 'Mamá de Isabella, 1 año',
  },
]
