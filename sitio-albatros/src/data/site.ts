// ============================================================================
// FUENTE ÚNICA DE VERDAD — contenido del sitio (bilingüe ES/EN)
// Editar aquí cambia el contenido en todas las páginas.
// ============================================================================

export type Bi = { es: string; en: string };
export const t = (b: Bi, lang: 'es' | 'en' = 'es') => b[lang];

// ---------------------------------------------------------------- Identidad
export const site = {
  name: 'Grupo Cultural Albatros',
  shortName: 'GCA',
  domain: 'grupoculturalalbatros.com',
  tagline: { es: 'Excelencia Educativa', en: 'Educational Excellence' } as Bi,
  // Mensaje central solicitado por el cliente:
  promise: {
    es: 'Donde la historia de tu hijo se convierte en parte de su desarrollo profesional.',
    en: "Where your child's story becomes part of their professional future.",
  } as Bi,
  motto: {
    es: 'No solo educamos mentes, también preparamos corazones.',
    en: "We don't just educate minds — we also prepare hearts.",
  } as Bi,
  years: 18,
  city: { es: 'Zumpango, Estado de México', en: 'Zumpango, State of Mexico' } as Bi,
  range: { es: 'De Preescolar a Secundaria', en: 'From Preschool to Secondary' } as Bi,
  admin: 'Miss Sandy',
};

// ---------------------------------------------------------------- Navegación
export type NavItem = { label: Bi; href: string; sub?: { label: Bi; href: string }[] };
export const nav: NavItem[] = [
  { label: { es: 'Inicio', en: 'Home' }, href: '/' },
  {
    label: { es: 'Nosotros', en: 'About' },
    href: '/nosotros',
    sub: [
      { label: { es: 'Misión y Visión', en: 'Mission & Vision' }, href: '/nosotros#mision' },
      { label: { es: 'Política de Calidad', en: 'Quality Policy' }, href: '/nosotros#calidad' },
      { label: { es: 'Logros', en: 'Achievements' }, href: '/nosotros#logros' },
      { label: { es: 'Certificaciones', en: 'Certifications' }, href: '/nosotros#certificaciones' },
    ],
  },
  {
    label: { es: 'Oferta', en: 'Programs' },
    href: '/oferta',
    sub: [
      { label: { es: 'Programas y actividades', en: 'Programs & activities' }, href: '/oferta' },
      { label: { es: 'Panel de Materias', en: 'Subjects Panel' }, href: '/materias' },
      { label: { es: 'Albatros Robótico', en: 'Robotic Albatross' }, href: '/albatros-robot' },
    ],
  },
  {
    label: { es: 'Niveles', en: 'Levels' },
    href: '/niveles',
    sub: [
      { label: { es: 'Preescolar', en: 'Preschool' }, href: '/niveles#preescolar' },
      { label: { es: 'Primaria', en: 'Primary' }, href: '/niveles#primaria' },
      { label: { es: 'Secundaria', en: 'Secondary' }, href: '/niveles#secundaria' },
    ],
  },
  {
    label: { es: 'Planteles', en: 'Campuses' },
    href: '/planteles',
    sub: [
      { label: { es: 'Colegio Tecno', en: 'Tecno Campus' }, href: '/planteles#tecno' },
      { label: { es: 'Colegio Albatros', en: 'Albatros Campus' }, href: '/planteles#albatros' },
    ],
  },
  { label: { es: 'Noticias', en: 'News' }, href: '/noticias' },
  { label: { es: 'Galería', en: 'Gallery' }, href: '/galeria' },
  { label: { es: 'Admisiones', en: 'Admissions' }, href: '/admisiones' },
  { label: { es: 'Contacto', en: 'Contact' }, href: '/contacto' },
];

// ---------------------------------------------------------------- Nosotros
export const about = {
  mision: {
    es: 'Formar líderes íntegros y competentes a través de un modelo educativo de vanguardia, fomentando el desarrollo de habilidades académicas, humanas y tecnológicas en un ambiente seguro y estimulante.',
    en: 'To form upright, capable leaders through a cutting-edge educational model, nurturing academic, human and technological skills in a safe and stimulating environment.',
  } as Bi,
  vision: {
    es: 'Ser la institución educativa líder en la región, reconocida por nuestra excelencia académica, innovación constante y por preparar generaciones de jóvenes que impacten positivamente en la sociedad.',
    en: 'To be the leading educational institution in the region, recognized for academic excellence, constant innovation and for preparing generations of young people who positively impact society.',
  } as Bi,
  calidad: {
    es: 'Compromiso con la mejora continua en todos nuestros procesos educativos, garantizando un servicio que excede las expectativas de nuestros alumnos y padres de familia.',
    en: 'A commitment to continuous improvement across all our educational processes, guaranteeing a service that exceeds the expectations of our students and families.',
  } as Bi,
};

// ---------------------------------------------------------------- Oferta educativa
export type Offer = { icon: string; title: Bi; desc: Bi };
export const oferta: Offer[] = [
  {
    icon: 'globe',
    title: { es: 'Inglés Cambridge & Oxford', en: 'Cambridge & Oxford English' },
    desc: {
      es: 'Programa de inglés con certificaciones internacionales Cambridge y Oxford reconocidas en todo el mundo.',
      en: 'English program with internationally recognized Cambridge and Oxford certifications.',
    },
  },
  {
    icon: 'cpu',
    title: { es: 'Tecnología y Robótica', en: 'Technology & Robotics' },
    desc: {
      es: 'Pensamiento computacional, programación y robótica para resolver problemas del mundo real.',
      en: 'Computational thinking, coding and robotics to solve real-world problems.',
    },
  },
  {
    icon: 'wave',
    title: { es: 'Natación', en: 'Swimming' },
    desc: {
      es: 'Alberca climatizada propia y entrenamiento por niveles, de la iniciación a la competencia.',
      en: 'On-site heated pool and level-based training, from beginners to competition.',
    },
  },
  {
    icon: 'palette',
    title: { es: 'Danza y Dibujo', en: 'Dance & Drawing' },
    desc: {
      es: 'Expresión artística que potencia la creatividad, la disciplina y la confianza.',
      en: 'Artistic expression that boosts creativity, discipline and confidence.',
    },
  },
  {
    icon: 'ball',
    title: { es: 'Deportes', en: 'Sports' },
    desc: {
      es: 'Basquetbol, handball y fútbol: trabajo en equipo, salud y espíritu competitivo.',
      en: 'Basketball, handball and football: teamwork, health and competitive spirit.',
    },
  },
  {
    icon: 'monitor',
    title: { es: 'Computación', en: 'Computing' },
    desc: {
      es: 'Dominio de herramientas digitales y ciudadanía tecnológica desde edades tempranas.',
      en: 'Mastery of digital tools and tech citizenship from an early age.',
    },
  },
];

// ---------------------------------------------------------------- Niveles
export type Nivel = { id: string; name: Bi; age: Bi; color: string; desc: Bi; campus: Bi; features: Bi[] };
export const niveles: Nivel[] = [
  {
    id: 'preescolar',
    name: { es: 'Preescolar', en: 'Preschool' },
    age: { es: '3 a 5 años', en: 'Ages 3 to 5' },
    color: '#2f6fe0',
    campus: { es: 'Tecno y Albatros', en: 'Tecno & Albatros' },
    desc: {
      es: 'Los primeros pasos en un entorno cálido y seguro donde el juego, el inglés y la curiosidad despiertan el amor por aprender.',
      en: 'First steps in a warm, safe environment where play, English and curiosity awaken a love of learning.',
    },
    features: [
      { es: 'Estimulación temprana e inglés diario', en: 'Early stimulation and daily English' },
      { es: 'Psicomotricidad y natación', en: 'Motor skills and swimming' },
      { es: 'Acompañamiento socioemocional', en: 'Social-emotional support' },
    ],
  },
  {
    id: 'primaria',
    name: { es: 'Primaria', en: 'Primary' },
    age: { es: '6 a 12 años', en: 'Ages 6 to 12' },
    color: '#e11d2a',
    campus: { es: 'Tecno y Albatros', en: 'Tecno & Albatros' },
    desc: {
      es: 'Bases académicas sólidas con inglés Cambridge, robótica y deporte, formando estudiantes seguros, críticos y solidarios.',
      en: 'Solid academic foundations with Cambridge English, robotics and sport, shaping confident, critical and caring students.',
    },
    features: [
      { es: 'Certificaciones Cambridge & Oxford', en: 'Cambridge & Oxford certifications' },
      { es: 'Robótica y olimpiadas de matemáticas', en: 'Robotics and math olympiads' },
      { es: 'Arte, danza y deportes', en: 'Art, dance and sports' },
    ],
  },
  {
    id: 'secundaria',
    name: { es: 'Secundaria', en: 'Secondary' },
    age: { es: '12 a 15 años', en: 'Ages 12 to 15' },
    color: '#e8b54a',
    campus: { es: 'Colegio Tecno', en: 'Tecno Campus' },
    desc: {
      es: 'Preparación integral con visión profesional: tecnología, idiomas y liderazgo para enfrentar con éxito el bachillerato y la vida.',
      en: 'Well-rounded preparation with a professional outlook: technology, languages and leadership for high school and beyond.',
    },
    features: [
      { es: 'Orientación vocacional y liderazgo', en: 'Vocational guidance and leadership' },
      { es: 'Proyectos de ciencia e innovación', en: 'Science and innovation projects' },
      { es: 'Competencias nacionales e internacionales', en: 'National and international competitions' },
    ],
  },
];

// ---------------------------------------------------------------- Logros
export type Logro = { icon: string; title: Bi; desc: Bi; year?: string };
export const logros: Logro[] = [
  {
    icon: 'medal',
    year: '2025',
    title: { es: 'Medalla de Bronce Internacional', en: 'International Bronze Medal' },
    desc: { es: 'SIMOC 2025 — Singapur. Reconocimiento mundial en matemáticas.', en: 'SIMOC 2025 — Singapore. Global recognition in mathematics.' },
  },
  {
    icon: 'trophy',
    year: '2025',
    title: { es: 'Primer lugar — Olimpiada del Conocimiento', en: 'First Place — Knowledge Olympiad' },
    desc: { es: 'Nuestros alumnos en la cima del desempeño académico estatal.', en: 'Our students at the top of state academic performance.' },
  },
  {
    icon: 'star',
    title: { es: 'Múltiples medallas en matemáticas', en: 'Multiple math medals' },
    desc: { es: 'Premios nacionales y estatales año tras año.', en: 'National and state awards year after year.' },
  },
  {
    icon: 'badge',
    title: { es: 'Institución "Quality" Cambridge', en: 'Cambridge "Quality" Institution' },
    desc: { es: 'Distinción otorgada por Cambridge English.', en: 'Distinction granted by Cambridge English.' },
  },
];

// ---------------------------------------------------------------- Planteles
export type Plantel = {
  id: string;
  name: string;
  badge: Bi;
  desc: Bi;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  coords: [number, number];
  maps: string;
  image: string;
  gallery: string[];
};
export const planteles: Plantel[] = [
  {
    id: 'tecno',
    name: 'Colegio Tecno',
    badge: { es: 'Sede de vanguardia', en: 'State-of-the-art campus' },
    desc: {
      es: 'Nuestra sede más moderna: instalaciones de vanguardia, alberca climatizada y amplios espacios para la formación tecnológica y deportiva de primer nivel. Ofrece Preescolar, Primaria y Secundaria.',
      en: 'Our most modern campus: cutting-edge facilities, a heated pool and ample spaces for top-level technological and sports training. Offers Preschool, Primary and Secondary.',
    },
    address: 'Segunda Cerrada de Chamizal N° 17, San Lorenzo, C.P. 55604, Zumpango, Estado de México',
    phone: '55 9277 4670',
    whatsapp: '5215561155122',
    email: 'gca.colegio.tecno@gmail.com',
    coords: [19.7965307, -99.0862558],
    maps: 'https://www.google.com/maps/place/Colegio+Tecnoalbatros/@19.7965307,-99.0888307,17z/',
    image: '/img/tecno_arq_1.jpg',
    gallery: ['/img/plantel_tecno_1.jpg', '/img/plantel_tecno_5.jpg', '/img/tecno_arq_8.jpg', '/img/plantel_tecno_12.jpg'],
  },
  {
    id: 'albatros',
    name: 'Colegio Albatros',
    badge: { es: 'Sede histórica', en: 'Founding campus' },
    desc: {
      es: 'Con 18 años de historia, es el pilar de nuestra tradición en excelencia educativa. Actualmente en proceso de modernización. Ofrece Preescolar y Primaria.',
      en: 'With 18 years of history, it is the pillar of our tradition of educational excellence. Currently being modernized. Offers Preschool and Primary.',
    },
    address: 'Federico Gómez 32, Santiago 2.ª Sección, C.P. 55600, Zumpango, Estado de México',
    phone: '59 1917 0999',
    whatsapp: '5215645489321',
    email: 'gca.colegio.albatros@gmail.com',
    coords: [19.7989862, -99.097763],
    maps: 'https://www.google.com/maps/place/Colegio+Albatros/@19.7989862,-99.097763,17z/',
    image: '/img/plantel_albatros_1.jpg',
    gallery: ['/img/plantel_albatros_3.jpg', '/img/plantel_albatros_7.jpg', '/img/plantel_albatros_11.jpg', '/img/plantel_albatros_15.jpg'],
  },
];

// ---------------------------------------------------------------- Directoras
export type Persona = { img: string; name: Bi; role: Bi };
export const directoras: Persona[] = [
  { img: '/img/Directora_Preescolar_Albatros.jpg', name: { es: 'Dirección de Preescolar', en: 'Preschool Director' }, role: { es: 'Colegio Albatros', en: 'Albatros Campus' } },
  { img: '/img/Diractoria_Primaria_Albatros.jpg', name: { es: 'Dirección de Primaria', en: 'Primary Director' }, role: { es: 'Colegio Albatros', en: 'Albatros Campus' } },
  { img: '/img/Directora_Prescolar_Tecno.jpg', name: { es: 'Dirección de Preescolar', en: 'Preschool Director' }, role: { es: 'Colegio Tecno', en: 'Tecno Campus' } },
  { img: '/img/Directoria_Primaria_Tecno.jpg', name: { es: 'Dirección de Primaria', en: 'Primary Director' }, role: { es: 'Colegio Tecno', en: 'Tecno Campus' } },
  { img: '/img/Directoria_secundaria.jpg', name: { es: 'Dirección de Secundaria', en: 'Secondary Director' }, role: { es: 'Colegio Tecno', en: 'Tecno Campus' } },
];

// ---------------------------------------------------------------- Testimonios
export type Testimonio = { img: string; quote: Bi; by: Bi; role: Bi };
export const testimonios: Testimonio[] = [
  {
    img: '/img/orgullo-yasmara.jpg',
    quote: {
      es: 'Aquí mi hija no solo aprendió inglés y matemáticas: aprendió a creer en ella misma y a soñar en grande.',
      en: 'Here my daughter learned more than English and math — she learned to believe in herself and dream big.',
    },
    by: { es: 'Familia de Yasmara', en: "Yasmara's family" },
    role: { es: 'Orgullo Albatros', en: 'Albatros Pride' },
  },
  {
    img: '/img/orgullo-liam.jpg',
    quote: {
      es: 'El acompañamiento de los maestros y la tecnología del colegio marcaron la diferencia en el desarrollo de Liam.',
      en: "The teachers' guidance and the school's technology made all the difference in Liam's growth.",
    },
    by: { es: 'Familia de Liam', en: "Liam's family" },
    role: { es: 'Orgullo Albatros', en: 'Albatros Pride' },
  },
];

// ---------------------------------------------------------------- Certificadores
export const certificadores = [
  { name: 'Cambridge English', url: 'https://www.cambridgeenglish.org/' },
  { name: 'Oxford Test of English', url: 'https://www.oup.es/es/oxfordtestofenglish/' },
];

// ---------------------------------------------------------------- TOUR VIRTUAL
// Recorrido guiado tipo presentación. Imágenes desde /public/img.
export type TourSlide = { img: string; chapter: Bi; title: Bi; text: Bi; cta?: boolean };
export const tour: TourSlide[] = [
  {
    img: '/img/familia_012.jpg',
    chapter: { es: 'Bienvenida', en: 'Welcome' },
    title: site.promise,
    text: {
      es: 'En el Grupo Cultural Albatros cada niño escribe una historia. Nosotros la acompañamos hasta convertirla en futuro.',
      en: 'At Grupo Cultural Albatros every child writes a story. We walk beside it until it becomes their future.',
    },
  },
  {
    img: '/img/plantel_tecno_5.jpg',
    chapter: { es: 'Quiénes somos', en: 'Who we are' },
    title: { es: '+18 años formando líderes', en: '+18 years shaping leaders' },
    text: site.motto,
  },
  {
    img: '/img/natacion_06.jpg',
    chapter: { es: 'Un mundo de oportunidades', en: 'A world of opportunity' },
    title: { es: 'Inglés, robótica, arte y deporte', en: 'English, robotics, art and sport' },
    text: {
      es: 'Inglés Cambridge y Oxford, tecnología, alberca climatizada y disciplinas que revelan el talento de cada alumno.',
      en: 'Cambridge & Oxford English, technology, a heated pool and disciplines that reveal each student’s talent.',
    },
  },
  {
    img: '/img/conocimiento_001.jpg',
    chapter: { es: 'Excelencia comprobada', en: 'Proven excellence' },
    title: { es: 'Del aula a Singapur', en: 'From the classroom to Singapore' },
    text: {
      es: 'Medalla internacional SIMOC 2025 y primer lugar en la Olimpiada del Conocimiento: logro tras logro.',
      en: 'SIMOC 2025 international medal and first place in the Knowledge Olympiad: achievement after achievement.',
    },
  },
  {
    img: '/img/tecno_arq_3.jpg',
    chapter: { es: 'Nuestros planteles', en: 'Our campuses' },
    title: { es: 'Tecno y Albatros', en: 'Tecno and Albatros' },
    text: {
      es: 'Dos sedes en Zumpango: la vanguardia de Tecno y la tradición de Albatros, con la misma pasión por enseñar.',
      en: 'Two campuses in Zumpango: the innovation of Tecno and the tradition of Albatros, with the same passion for teaching.',
    },
  },
  {
    img: '/img/familia_020.jpg',
    chapter: { es: 'Comienza su historia', en: 'Begin their story' },
    title: { es: 'Su futuro empieza aquí', en: 'Their future starts here' },
    text: {
      es: 'Agenda una visita y descubre por qué somos la mejor decisión para el desarrollo de tus hijos.',
      en: 'Book a visit and discover why we are the best decision for your children’s growth.',
    },
    cta: true,
  },
];

// ---------------------------------------------------------------- UI i18n (strings de interfaz)
export const ui = {
  enroll: { es: 'Inscríbete', en: 'Enroll' },
  startTour: { es: 'Inicia el recorrido', en: 'Start the tour' },
  tour: { es: 'Recorrido', en: 'Tour' },
  knowMore: { es: 'Conócenos', en: 'Discover us' },
  viewCampuses: { es: 'Ver planteles', en: 'View campuses' },
  scheduleVisit: { es: 'Agenda una visita', en: 'Book a visit' },
  whatsapp: { es: 'Escríbenos por WhatsApp', en: 'Message us on WhatsApp' },
  scroll: { es: 'Desplázate para explorar', en: 'Scroll to explore' },
  callUs: { es: 'Llámanos', en: 'Call us' },
  emailUs: { es: 'Escríbenos', en: 'Email us' },
  howToGet: { es: 'Cómo llegar', en: 'Get directions' },
  all: { es: 'Todo', en: 'All' },
  next: { es: 'Siguiente', en: 'Next' },
  prev: { es: 'Anterior', en: 'Previous' },
  close: { es: 'Cerrar', en: 'Close' },
  subjects: { es: 'Materias', en: 'Subjects' },
  revolverHint: { es: 'Desplázate para girar · clic en una materia', en: 'Scroll to spin · click a subject' },
} as const;

// ============================================================================
// PANEL REVÓLVER — items radiales (materias y dirección)
// ============================================================================
export type RevItem = {
  key: string;
  bg: string;
  thumb?: string;
  accent: string;
  title: Bi;
  message: Bi;
  topics?: Bi[];
  sub?: Bi;
};

// --- Materias (10) — escenas cinematográficas en /img/panel/subj-N.webp ---
export const materias: RevItem[] = [
  { key: 'esp', accent: '#cf6a52', bg: '/img/panel/subj-0.webp', title: { es: 'Español', en: 'Spanish' },
    message: { es: 'Las palabras construyen mundos; aquí aprendes a crearlos.', en: 'Words build worlds; here you learn to create them.' },
    topics: [{ es: 'Lengua', en: 'Language' }, { es: 'Literatura', en: 'Literature' }, { es: 'Expresión', en: 'Expression' }],
    sub: { es: 'Lengua · Cultura · Expresión', en: 'Language · Culture · Expression' } },
  { key: 'his', accent: '#d2a35f', bg: '/img/panel/subj-1.webp', title: { es: 'Historia', en: 'History' },
    message: { es: 'Comprender el ayer es el poder de diseñar el mañana.', en: 'Understanding yesterday is the power to design tomorrow.' },
    topics: [{ es: 'Civilizaciones', en: 'Civilizations' }, { es: 'Memoria', en: 'Memory' }, { es: 'Análisis', en: 'Analysis' }],
    sub: { es: 'El relato de la humanidad', en: 'The story of humankind' } },
  { key: 'eti', accent: '#7cc089', bg: '/img/panel/subj-2.webp', title: { es: 'Ética y Valores', en: 'Ethics & Values' },
    message: { es: 'Formamos personas íntegras, no solo estudiantes.', en: 'We shape people of integrity, not just students.' },
    topics: [{ es: 'Justicia', en: 'Justice' }, { es: 'Empatía', en: 'Empathy' }, { es: 'Comunidad', en: 'Community' }],
    sub: { es: 'Decisiones que construyen el mundo', en: 'Decisions that build the world' } },
  { key: 'geo', accent: '#6db6da', bg: '/img/panel/subj-3.webp', title: { es: 'Geografía', en: 'Geography' },
    message: { es: 'Explorar, comprender y conservar nuestro planeta.', en: 'Explore, understand and protect our planet.' },
    topics: [{ es: 'Relieve', en: 'Terrain' }, { es: 'Clima', en: 'Climate' }, { es: 'Sociedad', en: 'Society' }],
    sub: { es: 'El estudio de nuestro planeta', en: 'The study of our planet' } },
  { key: 'mat', accent: '#8aa0e0', bg: '/img/panel/subj-4.webp', title: { es: 'Matemáticas', en: 'Mathematics' },
    message: { es: 'La lógica que ordena el universo, ahora a tu alcance.', en: 'The logic that orders the universe, now within reach.' },
    topics: [{ es: 'Lógica', en: 'Logic' }, { es: 'Álgebra', en: 'Algebra' }, { es: 'Cálculo', en: 'Calculus' }],
    sub: { es: 'El lenguaje de todo lo que existe', en: 'The language of all that exists' } },
  { key: 'cie', accent: '#74c78d', bg: '/img/panel/subj-5.webp', title: { es: 'Ciencias Naturales', en: 'Natural Sciences' },
    message: { es: 'La curiosidad es el origen de todo gran descubrimiento.', en: 'Curiosity is the origin of every great discovery.' },
    topics: [{ es: 'Biología', en: 'Biology' }, { es: 'Ecología', en: 'Ecology' }, { es: 'Vida', en: 'Life' }],
    sub: { es: 'Observa · Pregunta · Descubre', en: 'Observe · Question · Discover' } },
  { key: 'fis', accent: '#92a6ec', bg: '/img/panel/subj-6.webp', title: { es: 'Física', en: 'Physics' },
    message: { es: 'Entender las leyes que rigen el universo y nuestro lugar en él.', en: 'Understand the laws that govern the universe and our place in it.' },
    topics: [{ es: 'Energía', en: 'Energy' }, { es: 'Movimiento', en: 'Motion' }, { es: 'Cosmos', en: 'Cosmos' }],
    sub: { es: 'Las reglas del universo', en: 'The rules of the universe' } },
  { key: 'qui', accent: '#62c2c9', bg: '/img/panel/subj-7.webp', title: { es: 'Química', en: 'Chemistry' },
    message: { es: 'Transformar la materia para transformar el mundo.', en: 'Transform matter to transform the world.' },
    topics: [{ es: 'Materia', en: 'Matter' }, { es: 'Reacciones', en: 'Reactions' }, { es: 'Energía', en: 'Energy' }],
    sub: { es: 'El arte de la transformación', en: 'The art of transformation' } },
  { key: 'art', accent: '#8fb0e2', bg: '/img/panel/subj-8.webp', title: { es: 'Arte', en: 'Art' },
    message: { es: 'Donde la imaginación toma forma y la emoción se vuelve obra.', en: 'Where imagination takes shape and emotion becomes a work of art.' },
    topics: [{ es: 'Color', en: 'Color' }, { es: 'Forma', en: 'Form' }, { es: 'Creación', en: 'Creation' }],
    sub: { es: 'La imaginación hecha obra', en: 'Imagination made real' } },
  { key: 'tec', accent: '#6fb6d8', bg: '/img/panel/subj-9.webp', title: { es: 'Tecnología', en: 'Technology' },
    message: { es: 'Innovar con conciencia para construir un futuro sostenible.', en: 'Innovate with purpose to build a sustainable future.' },
    topics: [{ es: 'Innovación', en: 'Innovation' }, { es: 'Diseño', en: 'Design' }, { es: 'Futuro', en: 'Future' }],
    sub: { es: 'Tecnología con propósito', en: 'Technology with purpose' } },
  { key: 'ing', accent: '#d2a35f', bg: '/img/panel/subj-ingles.webp', title: { es: 'Inglés', en: 'English' },
    message: { es: 'Una lengua que abre mundos: Cambridge y Oxford desde preescolar.', en: 'A language that opens worlds: Cambridge and Oxford from preschool.' },
    topics: [{ es: 'Cambridge', en: 'Cambridge' }, { es: 'Oxford', en: 'Oxford' }, { es: 'Conversación', en: 'Conversation' }],
    sub: { es: 'Lengua que abre mundos', en: 'A language that opens worlds' } },
  { key: 'nat', accent: '#6db6da', bg: '/img/panel/subj-natacion.webp', title: { es: 'Natación', en: 'Swimming' },
    message: { es: 'Disciplina, técnica y resistencia: fluir para superarse.', en: 'Discipline, technique and endurance: flow to surpass yourself.' },
    topics: [{ es: 'Técnica', en: 'Technique' }, { es: 'Resistencia', en: 'Endurance' }, { es: 'Alberca', en: 'Pool' }],
    sub: { es: 'Cuerpo y mente en movimiento', en: 'Body and mind in motion' } },
  { key: 'dep', accent: '#74c78d', bg: '/img/panel/subj-deportes.webp', title: { es: 'Deportes', en: 'Sports' },
    message: { es: 'Disciplina, pasión y trabajo en equipo para superar cada reto.', en: 'Discipline, passion and teamwork to overcome every challenge.' },
    topics: [{ es: 'Basquetbol', en: 'Basketball' }, { es: 'Handball', en: 'Handball' }, { es: 'Fútbol', en: 'Football' }],
    sub: { es: 'Cuerpo, mente y corazón en movimiento', en: 'Body, mind and heart in motion' } },
  { key: 'dan', accent: '#cf6a52', bg: '/img/panel/subj-danza.webp', title: { es: 'Danza', en: 'Dance' },
    message: { es: 'La danza es el lenguaje oculto del alma.', en: 'Dance is the hidden language of the soul.' },
    topics: [{ es: 'Ritmo', en: 'Rhythm' }, { es: 'Expresión', en: 'Expression' }, { es: 'Escenario', en: 'Stage' }],
    sub: { es: 'El cuerpo hecho arte', en: 'The body as art' } },
  { key: 'tar', accent: '#8aa0e0', bg: '/img/panel/subj-tareas.webp', title: { es: 'Tareas', en: 'Homework' },
    message: { es: 'Dedicación hoy, logros mañana: el hábito que construye el futuro.', en: 'Dedication today, achievements tomorrow: the habit that builds the future.' },
    topics: [{ es: 'Organización', en: 'Organization' }, { es: 'Responsabilidad', en: 'Responsibility' }, { es: 'Disciplina', en: 'Discipline' }],
    sub: { es: 'Hábitos que forman carácter', en: 'Habits that build character' } },
];

// --- Dirección (5 directoras) — misma visualización revólver ---
export const direccion: RevItem[] = [
  { key: 'pre-alb', accent: '#6db6da', bg: '/img/plantel_albatros_3.jpg', thumb: '/img/Directora_Preescolar_Albatros.jpg',
    title: { es: 'Preescolar Albatros', en: 'Preschool Albatros' },
    message: { es: 'Los primeros pasos merecen las manos más cálidas y experimentadas.', en: 'First steps deserve the warmest, most experienced hands.' },
    topics: [{ es: 'Preescolar', en: 'Preschool' }, { es: 'Colegio Albatros', en: 'Albatros Campus' }],
    sub: { es: 'Dirección de Preescolar', en: 'Preschool Direction' } },
  { key: 'pri-alb', accent: '#cf6a52', bg: '/img/plantel_albatros_11.jpg', thumb: '/img/Diractoria_Primaria_Albatros.jpg',
    title: { es: 'Primaria Albatros', en: 'Primary Albatros' },
    message: { es: 'Bases académicas firmes y valores que acompañan toda la vida.', en: 'Firm academic foundations and values that last a lifetime.' },
    topics: [{ es: 'Primaria', en: 'Primary' }, { es: 'Colegio Albatros', en: 'Albatros Campus' }],
    sub: { es: 'Dirección de Primaria', en: 'Primary Direction' } },
  { key: 'pre-tec', accent: '#74c78d', bg: '/img/tecno_arq_5.jpg', thumb: '/img/Directoria_secundaria.jpg',
    title: { es: 'Preescolar Tecno', en: 'Preschool Tecno' },
    message: { es: 'Estimulación temprana e inglés en la sede más moderna.', en: 'Early stimulation and English at our most modern campus.' },
    topics: [{ es: 'Preescolar', en: 'Preschool' }, { es: 'Colegio Tecno', en: 'Tecno Campus' }],
    sub: { es: 'Dirección de Preescolar', en: 'Preschool Direction' } },
  { key: 'pri-tec', accent: '#8aa0e0', bg: '/img/tecno_arq_8.jpg', thumb: '/img/Directoria_Primaria_Tecno.jpg',
    title: { es: 'Primaria Tecno', en: 'Primary Tecno' },
    message: { es: 'Robótica, Cambridge y deporte: aprender haciendo, todos los días.', en: 'Robotics, Cambridge and sport: learning by doing, every day.' },
    topics: [{ es: 'Primaria', en: 'Primary' }, { es: 'Colegio Tecno', en: 'Tecno Campus' }],
    sub: { es: 'Dirección de Primaria', en: 'Primary Direction' } },
  { key: 'sec-tec', accent: '#e8b54a', bg: '/img/tecno_arq_3.jpg', thumb: '/img/Directora_Prescolar_Tecno.jpg',
    title: { es: 'Secundaria Tecno', en: 'Secondary Tecno' },
    message: { es: 'Preparación integral con visión profesional para el siguiente vuelo.', en: 'Well-rounded preparation with a professional outlook for the next flight.' },
    topics: [{ es: 'Secundaria', en: 'Secondary' }, { es: 'Colegio Tecno', en: 'Tecno Campus' }],
    sub: { es: 'Dirección de Secundaria', en: 'Secondary Direction' } },
];
