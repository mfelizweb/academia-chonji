export type Course = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: string;
  color: "red" | "yellow" | "green" | "blue";
  ageRange: string;
  benefits: string[];
  image: string;
  ctaHref: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
  color: string;
};

export type Stat = {
  value: string;
  label: string;
  emoji: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Clases", href: "/offerings" },
  { label: "Nosotros", href: "/about" },
  { label: "Contacto", href: "/contact" },
];

export const COURSES: Course[] = [
  {
    id: "taekwondo",
    slug: "taekwondo",
    title: "Taekwondo",
    tagline: "¡Fuerza, disciplina y confianza! 🥋",
    description:
      "Más que patadas y puños: formamos campeones de vida. Los niños desarrollan disciplina, respeto y autoconfianza mientras se divierten.",
    longDescription:
      "El taekwondo en Academia Chonji no solo enseña técnicas de defensa personal, sino que también fomenta la disciplina y el respeto entre los niños. Nuestros instructores certificados guían a cada alumno a su propio ritmo, construyendo confianza y fortaleza tanto física como mental. ¡Los niños adoran los uniformes y los cinturones de colores!",
    icon: "🥋",
    color: "red",
    ageRange: "5 – 17 años",
    benefits: [
      "Disciplina y autocontrol",
      "Coordinación y agilidad",
      "Defensa personal",
      "¡Confianza que se nota!",
    ],
    image:
      "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&q=80&auto=format&fit=crop",
    ctaHref: "https://wa.me/18292794006",
  },
  {
    id: "danza",
    slug: "danza",
    title: "Danza",
    tagline: "¡A moverse y brillar! 💃",
    description:
      "Las clases de danza hacen que los niños se expresen con alegría, mejoren su coordinación y ganen confianza a través del movimiento y la música.",
    longDescription:
      "Nuestras clases de danza abarcan estilos modernos y folclóricos adaptados a cada edad. Los niños aprenden a escuchar su cuerpo, a moverse con confianza y a trabajar en equipo sobre el escenario. Las presentaciones de fin de año son ¡el evento más emocionante del año!",
    icon: "💃",
    color: "yellow",
    ageRange: "4 – 16 años",
    benefits: [
      "Expresión corporal libre",
      "Coordinación y ritmo",
      "Trabajo en equipo",
      "Autoestima y amor propio",
    ],
    image:
      "https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?w=600&q=80&auto=format&fit=crop",
    ctaHref: "https://wa.me/18292794006",
  },
  {
    id: "teatro",
    slug: "teatro",
    title: "Teatro",
    tagline: "¡El escenario te espera! 🎭",
    description:
      "El teatro desarrolla la comunicación, la imaginación y el trabajo en equipo. Los niños tímidos se convierten en grandes comunicadores.",
    longDescription:
      "A través del teatro, nuestros alumnos aprenden a comunicarse con claridad, a escuchar a sus compañeros y a perder el miedo al escenario. Realizamos montajes y presentaciones regulares para que cada niño brille. ¡Ver a tu hijo actuar por primera vez es emocionante para toda la familia!",
    icon: "🎭",
    color: "green",
    ageRange: "6 – 17 años",
    benefits: [
      "Comunicación efectiva",
      "Creatividad e imaginación",
      "Memoria y concentración",
      "¡Adiós miedo escénico!",
    ],
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80&auto=format&fit=crop",
    ctaHref: "https://wa.me/18292794006",
  },
  {
    id: "musica",
    slug: "musica",
    title: "Música",
    tagline: "¡El ritmo está en ti! 🎵",
    description:
      "Clases de música que despiertan el talento musical innato de los niños, desarrollando habilidades auditivas y amor por el arte.",
    longDescription:
      "Nuestro programa musical introduce a los niños en el solfeo, el ritmo y el manejo de instrumentos de forma progresiva y súper divertida. Formamos músicos sensibles y creativos desde temprana edad. ¡La música es el mejor regalo que puedes darle a tu hijo!",
    icon: "🎵",
    color: "blue",
    ageRange: "5 – 18 años",
    benefits: [
      "Lectura musical (solfeo)",
      "Oído musical desarrollado",
      "Creatividad y sensibilidad",
      "Disciplina y paciencia",
    ],
    image:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80&auto=format&fit=crop",
    ctaHref: "https://wa.me/18292794006",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Academia Chonji ha transformado la vida de mi hijo. Su confianza creció muchísimo y lo veo feliz cada vez que va a clases. ¡Mejor decisión que tomamos!",
    author: "Luis Pérez",
    role: "Papá de alumno de Taekwondo",
    initials: "LP",
    color: "bg-primary/10 text-primary",
  },
  {
    id: "2",
    quote:
      "Mi hija nunca había bailado y ahora no puede parar. Los instructores son increíbles — pacientes, cariñosos y muy profesionales. ¡Las recomiendo 100%!",
    author: "María González",
    role: "Mamá de alumna de Danza",
    initials: "MG",
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    id: "3",
    quote:
      "El teatro le enseñó a mi hijo a hablar en público sin miedo. Ahora es el más participativo en su escuela. ¡Gracias Academia Chonji, los amamos!",
    author: "Carlos Ramírez",
    role: "Papá de alumno de Teatro",
    initials: "CR",
    color: "bg-green-100 text-green-700",
  },
];

export const STATS: Stat[] = [
  { value: "4", label: "Disciplinas", emoji: "🎯" },
  { value: "500+", label: "Estudiantes felices", emoji: "😊" },
  { value: "10+", label: "Años formando talentos", emoji: "🏆" },
  { value: "100%", label: "Ambiente seguro", emoji: "🛡️" },
];

export const CONTACT = {
  phone: "829-279-4006",
  whatsapp: "https://wa.me/18292794006",
  email: "info@academiachonji.net",
  address: "Gurabo, Santiago, República Dominicana 5100",
  instagram: "https://www.instagram.com/academiachonjird",
  instagramHandle: "@academiachonjird",
};
