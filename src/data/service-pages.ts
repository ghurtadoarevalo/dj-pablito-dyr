import type { ServicePlanId } from "./services";

export interface ServicePageFaq {
  question: string;
  answer: string;
}

export interface ServiceReel {
  /** Instagram reel code. Real footage only: every page shows an event we played. */
  code: string;
  title: string;
  caption: string;
}

export interface ServicePage {
  slug: string;
  navLabel: string;
  breadcrumbName: string;
  /** Complete document title, brand included. */
  title: string;
  h1: string;
  description: string;
  intro: readonly string[];
  includes: readonly string[];
  recommendedPlanIds: readonly ServicePlanId[];
  reel?: ServiceReel;
  testimonialHandles: readonly string[];
  faqs: readonly ServicePageFaq[];
  whatsappMessage: string;
}

// Every claim here is already backed by the site: the five packs and their
// prices in src/data/services.ts, the reservation and transfer terms in the
// FAQ, the "más de 4 años" line, the music styles in the hero and the real
// reels in the events section. Nothing is invented per page.
export const SERVICE_PAGES: readonly ServicePage[] = [
  {
    slug: "matrimonios",
    navLabel: "Matrimonios",
    breadcrumbName: "Matrimonios",
    title: "DJ para Matrimonios en Santiago | DJ Pablito Dyr",
    h1: "DJ para matrimonios en Santiago",
    description:
      "DJ para matrimonios en Santiago y Maipú: música para la ceremonia, el cóctel y la fiesta, sonido JBL, iluminación LED y coordinación directa por WhatsApp.",
    intro: [
      "Un matrimonio tiene tres momentos con energías distintas: la llegada y la ceremonia, el cóctel donde la gente conversa, y la fiesta donde todo se suelta. Cubrimos los tres con una sola productora, así no tienes que coordinar un DJ para la fiesta y otro proveedor para el sonido de la ceremonia.",
      "La playlist se arma contigo antes del evento. Partimos de los estilos que ya trabajamos —cumbia, reggaetón, pop de los 90, latina, electrónica, rock, K-pop— y la ajustamos a lo que tú y tu pareja quieren bailar. También nos dices qué temas no quieres escuchar: esa lista se respeta igual que la otra.",
      "Llegamos con anticipación a montar, probamos el sonido en el lugar y dejamos todo listo antes de que lleguen los invitados. El traslado dentro de Santiago está incluido, en sectores rurales de Santiago son $20.000 y fuera de Santiago se cotiza según la distancia. La reserva es el 20% del total y el resto se paga el día de la instalación.",
    ],
    includes: [
      "DJ y playlist personalizada para ceremonia, cóctel y fiesta",
      "Amplificación profesional con 2 parlantes JBL",
      "Iluminación LED según el pack, con atriles o arco",
      "2 pantallas LED con el nombre de los novios",
      "Micrófonos inalámbricos en los packs con karaoke",
      "Montaje anticipado y prueba de sonido antes del evento",
    ],
    recommendedPlanIds: ["gold-karaoke", "premium-infinity"],
    reel: {
      code: "DezQqZBRO4N",
      title: "Bodas de oro con DJ y animación",
      caption:
        "Una boda de oro que cubrimos en Santiago: la misma fiesta de tres momentos, con sonido, luces y animación.",
    },
    testimonialHandles: ["@ceciliamolinalillo", "@sjesito"],
    faqs: [
      {
        question: "¿También cubren el sonido de la ceremonia?",
        answer:
          "Sí. Montamos el sonido para la ceremonia y el cóctel, y después movemos el equipo a la fiesta. Los packs con karaoke incluyen 2 micrófonos inalámbricos, que sirven para la ceremonia, los discursos y el brindis.",
      },
      {
        question: "¿Cuántas horas necesitamos para un matrimonio?",
        answer:
          "Los packs van de 4 a 8 horas. Un matrimonio con ceremonia, cóctel y fiesta suele pedir 7 u 8 horas; si la ceremonia y la fiesta son en lugares distintos, conviene reservar el pack más largo. La hora extra se cobra según el pack elegido.",
      },
      {
        question: "¿Podemos elegir la música y evitar la que no nos gusta?",
        answer:
          "Sí. La playlist se arma contigo antes del evento y se ajusta con lo que pase en la pista. Nos entregas los temas que no quieres escuchar y esa lista se respeta durante toda la fiesta.",
      },
      {
        question: "¿Qué pasa si el lugar ya tiene sonido?",
        answer:
          "Lo revisamos antes. Si el sonido del recinto alcanza para el número de invitados, lo usamos y llevamos solo la música y las luces; si no alcanza, montamos el nuestro. Esa decisión se toma en la visita o con las fotos y medidas del lugar.",
      },
    ],
    whatsappMessage:
      "Hola, quiero cotizar un DJ para mi matrimonio en Santiago.",
  },
  {
    slug: "cumpleanos",
    navLabel: "Cumpleaños",
    breadcrumbName: "Cumpleaños",
    title: "DJ para Cumpleaños en Santiago | DJ Pablito Dyr",
    h1: "DJ para cumpleaños en Santiago",
    description:
      "DJ para cumpleaños en Santiago y Maipú: música, sonido JBL, iluminación LED, animación y pantallas con el nombre del festejado. Packs desde $150.000.",
    intro: [
      "Un cumpleaños se juega en dos cosas: que la gente baile y que nada se caiga. La música tiene que acompañar la llegada, la comida, el brindis y la torta, y después subir para quedarse arriba hasta el final. Ese cambio de ritmo es lo que separa una fiesta que fluye de una donde todos miran el teléfono.",
      "Trabajamos con playlist personalizada: nos dices qué le gusta al festejado y qué época quiere escuchar, y armamos la selección con esa base. Si hay un tema que tiene que sonar en un momento exacto —la entrada de la torta, el brindis, una sorpresa— lo dejamos coordinado antes, no improvisado en la pista.",
      "El montaje se hace antes de que lleguen los invitados y alcanza un living grande, un salón o un patio techado. Si la fiesta es en casa, los parlantes se ubican lejos de las mesas y las luces apuntan a la pista, no a los invitados; si es en un salón, coordinamos con el administrador el horario de acceso para montar sin apuro. El traslado dentro de Santiago está incluido, en sectores rurales de Santiago son $20.000 y fuera de Santiago se cotiza. La reserva es el 20% y el resto se paga el día de la instalación.",
    ],
    includes: [
      "DJ y playlist personalizada para el cumpleaños",
      "Amplificación profesional con 2 parlantes JBL",
      "Iluminación LED desde 2 Spider RGB y 2 luces RGB 18",
      "2 pantallas LED con el nombre del festejado",
      "Animación desde el pack Full Dancing",
      "Máquina de humo desde el pack Full Dancing",
    ],
    recommendedPlanIds: ["celebration", "full-dancing"],
    reel: {
      code: "DT80j5IEZOl",
      title: "Cumpleaños en Calera de Tango",
      caption:
        "Un cumpleaños en Calera de Tango: entrada, torta y pista llena, con sonido e iluminación nuestros.",
    },
    testimonialHandles: ["@tamaritaandrea", "@moniquita36molina"],
    faqs: [
      {
        question: "¿Cuántas horas contrato para un cumpleaños?",
        answer:
          "El pack Celebration cubre 4 horas, que alcanzan para una celebración íntima. Si la fiesta se estira hasta la madrugada, el Full Dancing suma 5 horas y animación. Cada hora extra tiene su precio según el pack.",
      },
      {
        question: "¿La animación está incluida?",
        answer:
          "Depende del pack. El Celebration es DJ, sonido e iluminación básica; desde el Full Dancing se suma animación y máquina de humo. Los packs con karaoke agregan micrófonos, videos y más luces.",
      },
      {
        question: "¿Se puede proyectar un video o fotos?",
        answer:
          "Sí, con los packs que incluyen proyector y telón: Gold Karaoke y Premium Infinity. Si quieres pasar un video preparado, avísanos antes para probarlo durante el montaje y que no falle en el momento.",
      },
      {
        question: "¿Qué necesitan del lugar?",
        answer:
          "Un punto de energía y espacio para los parlantes y las luces. Si es un departamento, un patio o un salón, revisamos el acceso y el espacio antes del evento para que el montaje no dependa de la suerte.",
      },
    ],
    whatsappMessage:
      "Hola, quiero cotizar un DJ para un cumpleaños en Santiago.",
  },
  {
    slug: "karaoke",
    navLabel: "Karaoke",
    breadcrumbName: "Karaoke",
    title: "Karaoke para Eventos en Santiago | DJ Pablito Dyr",
    h1: "Karaoke para eventos en Santiago",
    description:
      "Karaoke para eventos en Santiago: 2 micrófonos, videos musicales, pantalla o proyector y animación, combinado con DJ para que la fiesta no se caiga.",
    intro: [
      "El karaoke funciona cuando alguien conduce la lista. Si nadie lo hace, los primeros dos se animan, el resto mira y a la media hora la pista queda vacía. Nosotros armamos el orden, presentamos a cada cantante y vamos mezclando karaoke con baile para que la energía no baje entre tema y tema.",
      "El equipo base son 2 micrófonos, videos musicales y las pantallas LED con el nombre del festejado. Con el pack Gold Karaoke se suma proyector y telón, que es lo que necesitas cuando el karaoke es el centro de la noche y no un intermedio.",
      "Si el evento es solo karaoke, el pack Karaoke Dancing cubre 6 horas con 2 micrófonos y luces avanzadas. Si además hay baile y quieres pantalla grande para las letras, el Gold Karaoke suma una hora, proyector y telón, y más luces sobre la pista.",
      "La selección se revisa contigo antes: si hay un tema que no puede faltar, lo coordinamos con tiempo. También definimos cuánto karaoke quieres y cuánto baile, porque un evento puede ser mitad y mitad o karaoke solo en un bloque. El montaje incluye las pantallas, los micrófonos y los videos, y se prueba antes de abrir la pista para que la primera canción no se corte. La reserva es el 20% y el traslado dentro de Santiago está incluido.",
    ],
    includes: [
      "Karaoke con 2 micrófonos y videos musicales",
      "Animación que conduce la lista y presenta a cada cantante",
      "DJ y playlist para alternar karaoke con baile",
      "Pantallas LED con el nombre del festejado",
      "Proyector y telón en el pack Gold Karaoke",
      "Iluminación avanzada desde 4 luces RGB 18 y 2 láser",
    ],
    recommendedPlanIds: ["karaoke-dancing", "gold-karaoke"],
    reel: {
      code: "DX69tN_xYuq",
      title: "Fiesta privada con sonido e iluminación",
      caption:
        "Una fiesta privada con nuestro sonido e iluminación: el mismo montaje que usamos cuando el karaoke es el centro.",
    },
    testimonialHandles: ["@moniquita36molina", "@jeca_mora"],
    faqs: [
      {
        question: "¿Cuántos micrófonos incluye?",
        answer:
          "Dos micrófonos inalámbricos en los packs Karaoke Dancing, Gold Karaoke y Premium Infinity. Dos micrófonos alcanzan para dúos y para que la fila avance sin que el equipo se pase de mano en mano.",
      },
      {
        question: "¿Se puede combinar karaoke y baile?",
        answer:
          "Sí, y es lo que recomendamos. Armamos bloques: un rato de karaoke, un rato de pista, y así. Si el evento es solo karaoke, también se puede; lo definimos contigo antes.",
      },
      {
        question: "¿Cómo se eligen las canciones?",
        answer:
          "Trabajamos con videos musicales y revisamos la selección contigo antes del evento. Si hay un tema que no puede faltar, se coordina con tiempo para tenerlo listo el día de la fiesta.",
      },
      {
        question: "¿Necesito pantalla para el karaoke?",
        answer:
          "Con pantalla se sigue la letra y funciona mucho mejor. Todos los packs incluyen 2 pantallas LED personalizadas; el Gold Karaoke y el Premium Infinity suman proyector y telón para pantallas grandes.",
      },
    ],
    whatsappMessage:
      "Hola, quiero cotizar karaoke para un evento en Santiago.",
  },
  {
    slug: "eventos-corporativos",
    navLabel: "Eventos corporativos",
    breadcrumbName: "Eventos corporativos",
    title: "DJ para Eventos Corporativos en Santiago | Pablito Dyr",
    h1: "DJ y sonido para eventos corporativos en Santiago",
    description:
      "DJ y sonido para eventos corporativos en Santiago: música en volumen de conversación durante la cena, microfonía para discursos e iluminación para el cierre.",
    intro: [
      "Un evento de empresa no se comporta como una fiesta. Durante la cena la música tiene que quedar de fondo, en un volumen que permita conversar; después del brindis o de los discursos, sube y la gente se suelta. Si el DJ no distingue esos dos momentos, la primera hora se vuelve incómoda y la última no despega.",
      "Por eso el evento se arma por bloques: llegada, cena, palabras, cierre bailable. Nos pasas el programa y ajustamos la música a cada tramo. Si hay discursos o premiaciones, los packs con karaoke incluyen 2 micrófonos inalámbricos y las pantallas LED llevan el nombre del evento o de la empresa.",
      "El montaje se hace antes de que lleguen los invitados y se prueba en el lugar. El programa manda: si la cena se atrasa, la música espera; si el discurso se adelanta, bajamos el volumen sin cortar el tema. Esa flexibilidad es la que evita que el DJ pelee con el animador del evento o con el sonido del recinto. El traslado dentro de Santiago está incluido, en sectores rurales son $20.000 y fuera de Santiago se cotiza. La reserva es el 20% del total y el resto se paga el día de la instalación.",
    ],
    includes: [
      "DJ y música por bloques: llegada, cena, discursos y cierre",
      "Volumen de conversación durante la comida y subida después",
      "2 micrófonos inalámbricos para discursos en los packs con karaoke",
      "Amplificación profesional con 2 parlantes JBL",
      "Iluminación LED según el pack",
      "Pantallas LED con el nombre del evento",
    ],
    recommendedPlanIds: ["premium-infinity", "full-dancing"],
    reel: {
      code: "DX69tN_xYuq",
      title: "Fiesta privada con sonido e iluminación",
      caption:
        "Así se ve nuestro montaje de sonido e iluminación en un evento privado: el mismo equipo que llevamos a una fiesta de empresa.",
    },
    testimonialHandles: [],
    faqs: [
      {
        question: "¿Pueden ambientar la cena y subir el volumen después?",
        answer:
          "Sí, es la forma en que trabajamos los eventos con comida. Definimos con el organizador en qué momento sube la música y lo coordinamos con el programa del evento, no a ojo.",
      },
      {
        question: "¿Hay microfonía para discursos?",
        answer:
          "Los packs con karaoke incluyen 2 micrófonos inalámbricos, que cubren discursos, premiaciones y brindis. Si el evento necesita más de dos, se cotiza aparte antes del día.",
      },
      {
        question: "¿Pueden llevar el nombre o el logo de la empresa en las pantallas?",
        answer:
          "Las pantallas LED se personalizan con el nombre que elijas: el de la empresa, el del evento o el de la persona homenajeada. Se define al reservar para tenerlo montado desde el inicio.",
      },
      {
        question: "¿Cómo se reserva una fecha?",
        answer:
          "Con el 20% del total, que bloquea la fecha. El resto se paga el día de la instalación. Para eventos de empresa conviene definir fecha y programa antes de cerrar el pack, porque el horario cambia la cantidad de horas.",
      },
    ],
    whatsappMessage:
      "Hola, quiero cotizar DJ y sonido para un evento corporativo en Santiago.",
  },
  {
    slug: "eventos-municipales",
    navLabel: "Eventos municipales",
    breadcrumbName: "Eventos municipales",
    title: "DJ para Eventos Municipales en Santiago | DJ Pablito Dyr",
    h1: "DJ para eventos municipales en Santiago",
    description:
      "DJ, sonido e iluminación para eventos municipales en Santiago: montaje en teatros, plazas y espacios comunales, con horarios y coordinación del organizador.",
    intro: [
      "Un evento municipal tiene una condición que no tienen otros: el horario manda. La actividad parte a la hora que dice el programa y no antes, y el montaje tiene que estar resuelto cuando llega el público. Trabajamos con el equipo organizador para entrar, montar y probar sin correr al final.",
      "El montaje cambia según el espacio. En un teatro o un salón cerrado el sonido se ajusta a la sala y las luces se cuelgan con el arco o los atriles; en una plaza o un patio abierto el mismo equipo se proyecta distinto y hay que prever el viento y la distancia entre parlantes. Esa diferencia se define antes, no el mismo día.",
      "Hemos tocado en espacios como el Teatro Oriente. La música se arma según el público de la actividad —familiar, juvenil, adulto mayor— y se ajusta durante el evento. Cuando hay presentaciones o autoridades en el escenario, el sonido se prueba con los micrófonos reales y no con música, para que el volumen quede calibrado para la voz antes de que suba la primera persona. La reserva es el 20% del total y el resto se paga el día de la instalación; el traslado dentro de Santiago está incluido.",
    ],
    includes: [
      "DJ y playlist ajustada al público de la actividad",
      "Amplificación profesional con 2 parlantes JBL",
      "Iluminación LED con atriles o arco según el espacio",
      "2 pantallas LED con el nombre del evento",
      "Sonido para presentaciones y avisos del organizador",
      "Montaje anticipado con prueba en el lugar",
    ],
    recommendedPlanIds: ["full-dancing", "premium-infinity"],
    reel: {
      code: "DbybB_sRG1z",
      title: "Evento municipal en Teatro Oriente",
      caption:
        "Un evento municipal en el Teatro Oriente: montaje en sala, sonido y luces para una actividad con público.",
    },
    testimonialHandles: [],
    faqs: [
      {
        question: "¿Trabajan en espacios abiertos?",
        answer:
          "Sí. En plazas y patios el montaje se arma distinto: los parlantes se separan y las luces se orientan al público. Revisamos el espacio antes para definir la ubicación del equipo y evitar sorpresas el día del evento.",
      },
      {
        question: "¿Pueden ajustarse a un horario fijo?",
        answer:
          "Sí, es la norma en eventos municipales. Llegamos con anticipación para montar y probar, y la música parte a la hora del programa, no antes. El montaje se coordina con el organizador.",
      },
      {
        question: "¿Qué necesitan del recinto?",
        answer:
          "Un punto de energía y espacio para los parlantes, las luces y las pantallas. Si el lugar tiene restricciones de acceso o de horario, se resuelven al coordinar la reserva.",
      },
      {
        question: "¿Cómo se coordina la reserva?",
        answer:
          "Directo por WhatsApp con nosotros: se define fecha, horario, lugar y el pack según la duración. La reserva es el 20% del total y el resto se paga el día de la instalación.",
      },
    ],
    whatsappMessage:
      "Hola, quiero cotizar DJ y sonido para un evento municipal en Santiago.",
  },
];

export const SERVICE_PAGE_SLUGS = SERVICE_PAGES.map((page) => page.slug);

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
