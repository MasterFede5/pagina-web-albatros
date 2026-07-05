/* Albatros LMS — content model. Plain JS, attached to window. */
(function () {
  const L = (title, type, dur, status) => ({ title, type, dur, status });

  // status: 'done' | 'active' | 'todo' | 'locked'
  const COURSES = [
    {
      id: 'espanol', code: 'ESP-201', name: 'Español', subtitle: 'Lengua, cultura y expresión',
      img: 'assets/img/espanol.webp', icon: 'espanol', accent: '#b8332b',
      teacher: 'Mtra. Helena Cordero', credits: 6, progress: 72, color: 'crimson',
      next: 'Análisis de "El Quijote" — Cap. VIII',
      modules: [
        { title: 'Unidad 1 · Comunicación y lenguaje', lessons: [
          L('La función poética del lenguaje', 'video', '14 min', 'done'),
          L('Lectura: fragmentos del Siglo de Oro', 'doc', '20 min', 'done'),
          L('Quiz · Figuras retóricas', 'quiz', '10 preg.', 'done'),
        ]},
        { title: 'Unidad 2 · El Quijote y la novela moderna', lessons: [
          L('Don Quijote: contexto histórico', 'video', '18 min', 'done'),
          L('Análisis del Capítulo VIII', 'doc', '25 min', 'active'),
          L('Ensayo: el ideal caballeresco', 'edit', 'Entrega 24 jun', 'todo'),
        ]},
        { title: 'Unidad 3 · Expresión escrita', lessons: [
          L('Estructura del ensayo argumentativo', 'video', '16 min', 'locked'),
          L('Taller de redacción', 'doc', '30 min', 'locked'),
        ]},
      ],
    },
    {
      id: 'matematicas', code: 'MAT-204', name: 'Matemáticas', subtitle: 'Lógica · Geometría · Álgebra',
      img: 'assets/img/matematicas.webp', icon: 'matematicas', accent: '#1f4f86',
      teacher: 'Mtro. Daniel Solís', credits: 8, progress: 58, color: 'blue',
      next: 'Práctica: funciones cuadráticas',
      modules: [
        { title: 'Unidad 1 · Álgebra y funciones', lessons: [
          L('Funciones lineales', 'video', '15 min', 'done'),
          L('Sistemas de ecuaciones', 'doc', '22 min', 'done'),
          L('Funciones cuadráticas', 'video', '17 min', 'active'),
          L('Práctica guiada', 'quiz', '12 preg.', 'todo'),
        ]},
        { title: 'Unidad 2 · Geometría analítica', lessons: [
          L('La recta y la pendiente', 'video', '14 min', 'locked'),
          L('Cónicas: circunferencia y parábola', 'doc', '28 min', 'locked'),
        ]},
        { title: 'Unidad 3 · Probabilidad y estadística', lessons: [
          L('Medidas de tendencia central', 'video', '13 min', 'locked'),
          L('Proyecto de datos', 'edit', 'Entrega 30 jun', 'locked'),
        ]},
      ],
    },
    {
      id: 'ciencias', code: 'CN-110', name: 'Ciencias Naturales', subtitle: 'Vida, materia y ecosistemas',
      img: 'assets/img/ciencias.webp', icon: 'ciencias', accent: '#2f7d4f',
      teacher: 'Mtra. Lucía Ramírez', credits: 6, progress: 64, color: 'green',
      next: 'Laboratorio: biodiversidad local',
      modules: [
        { title: 'Unidad 1 · La célula', lessons: [
          L('Estructura celular', 'video', '16 min', 'done'),
          L('Organelos y funciones', 'doc', '20 min', 'done'),
          L('Quiz · La célula', 'quiz', '10 preg.', 'done'),
        ]},
        { title: 'Unidad 2 · Ecosistemas', lessons: [
          L('Cadenas tróficas', 'video', '15 min', 'active'),
          L('Laboratorio: biodiversidad local', 'edit', 'Entrega 27 jun', 'todo'),
        ]},
        { title: 'Unidad 3 · Cuerpo humano', lessons: [
          L('Sistemas del cuerpo', 'video', '19 min', 'locked'),
        ]},
      ],
    },
    {
      id: 'historia', code: 'HIS-115', name: 'Historia', subtitle: 'Civilizaciones y memoria',
      img: 'assets/img/historia.webp', icon: 'historia', accent: '#9a6a2f',
      teacher: 'Mtro. Andrés Vega', credits: 5, progress: 41, color: 'gold',
      next: 'Las grandes civilizaciones mesoamericanas',
      modules: [
        { title: 'Unidad 1 · Mundos antiguos', lessons: [
          L('Mesopotamia y Egipto', 'video', '18 min', 'done'),
          L('Civilizaciones mesoamericanas', 'doc', '24 min', 'active'),
          L('Línea de tiempo interactiva', 'edit', 'Entrega 26 jun', 'todo'),
        ]},
        { title: 'Unidad 2 · La era de los imperios', lessons: [
          L('Roma y su legado', 'video', '20 min', 'locked'),
          L('La conquista de América', 'doc', '26 min', 'locked'),
        ]},
      ],
    },
    {
      id: 'geografia', code: 'GEO-118', name: 'Geografía', subtitle: 'Explorar · Comprender · Conservar',
      img: 'assets/img/geografia.webp', icon: 'geografia', accent: '#356f8a',
      teacher: 'Mtra. Paula Quirós', credits: 5, progress: 33, color: 'teal',
      next: 'Relieve y formas del terreno',
      modules: [
        { title: 'Unidad 1 · El planeta Tierra', lessons: [
          L('Coordenadas geográficas', 'video', '14 min', 'done'),
          L('Relieve y formas del terreno', 'doc', '22 min', 'active'),
          L('Quiz · Cartografía', 'quiz', '10 preg.', 'todo'),
        ]},
        { title: 'Unidad 2 · Climas y paisajes', lessons: [
          L('Diversidad de paisajes', 'video', '17 min', 'locked'),
        ]},
      ],
    },
    {
      id: 'fisica', code: 'FIS-220', name: 'Física', subtitle: 'Movimiento, energía y universo',
      img: 'assets/img/fisica.webp', icon: 'fisica', accent: '#314f86',
      teacher: 'Mtro. Ricardo Méndez', credits: 7, progress: 48, color: 'blue',
      next: 'Leyes de Newton — problemas',
      modules: [
        { title: 'Unidad 1 · Cinemática', lessons: [
          L('Movimiento rectilíneo', 'video', '16 min', 'done'),
          L('Caída libre', 'doc', '18 min', 'done'),
          L('Leyes de Newton', 'video', '20 min', 'active'),
          L('Práctica de problemas', 'quiz', '15 preg.', 'todo'),
        ]},
        { title: 'Unidad 2 · Energía', lessons: [
          L('Trabajo y energía', 'video', '17 min', 'locked'),
        ]},
      ],
    },
    {
      id: 'quimica', code: 'QUI-222', name: 'Química', subtitle: 'Materia y transformación',
      img: 'assets/img/quimica.webp', icon: 'quimica', accent: '#7d5a86',
      teacher: 'Mtra. Sofía Lara', credits: 7, progress: 27, color: 'violet',
      next: 'Tabla periódica — tendencias',
      modules: [
        { title: 'Unidad 1 · Estructura de la materia', lessons: [
          L('El átomo', 'video', '15 min', 'done'),
          L('Tabla periódica', 'doc', '23 min', 'active'),
          L('Quiz · Elementos', 'quiz', '12 preg.', 'todo'),
        ]},
        { title: 'Unidad 2 · Enlaces y reacciones', lessons: [
          L('Enlaces químicos', 'video', '18 min', 'locked'),
        ]},
      ],
    },
    {
      id: 'etica', code: 'ETI-100', name: 'Ética y Valores', subtitle: 'Justicia · Empatía · Comunidad',
      img: 'assets/img/etica.webp', icon: 'etica', accent: '#7a8a3f',
      teacher: 'Mtra. Gabriela Ulloa', credits: 4, progress: 80, color: 'olive',
      next: 'Debate: dilemas éticos contemporáneos',
      modules: [
        { title: 'Unidad 1 · Fundamentos', lessons: [
          L('¿Qué es la ética?', 'video', '12 min', 'done'),
          L('Valores y comunidad', 'doc', '18 min', 'done'),
          L('Quiz · Conceptos', 'quiz', '8 preg.', 'done'),
        ]},
        { title: 'Unidad 2 · Ética aplicada', lessons: [
          L('Dilemas contemporáneos', 'video', '16 min', 'active'),
          L('Debate en foro', 'edit', 'Entrega 23 jun', 'todo'),
        ]},
      ],
    },
    {
      id: 'arte', code: 'ART-130', name: 'Arte', subtitle: 'Forma, color y expresión',
      img: 'assets/img/arte.webp', icon: 'arte', accent: '#1f4f86',
      teacher: 'Mtro. Tomás Bonilla', credits: 4, progress: 55, color: 'blue',
      next: 'Estudio del clasicismo',
      modules: [
        { title: 'Unidad 1 · Historia del arte', lessons: [
          L('Arte clásico', 'video', '15 min', 'done'),
          L('El Renacimiento', 'doc', '22 min', 'active'),
          L('Proyecto: composición', 'edit', 'Entrega 28 jun', 'todo'),
        ]},
        { title: 'Unidad 2 · Taller', lessons: [
          L('Color y composición', 'video', '14 min', 'locked'),
        ]},
      ],
    },
    {
      id: 'tecnologia', code: 'TEC-140', name: 'Tecnología', subtitle: 'Innovar con conciencia',
      img: 'assets/img/tecnologia.webp', icon: 'tecnologia', accent: '#2b6f8a',
      teacher: 'Mtro. Esteban Rojas', credits: 5, progress: 60, color: 'teal',
      next: 'Diseño sostenible — prototipo',
      modules: [
        { title: 'Unidad 1 · Pensamiento de diseño', lessons: [
          L('Introducción al diseño', 'video', '14 min', 'done'),
          L('Energía limpia', 'doc', '20 min', 'done'),
          L('Diseño sostenible: prototipo', 'edit', 'Entrega 29 jun', 'active'),
        ]},
        { title: 'Unidad 2 · Conectividad global', lessons: [
          L('Redes y satélites', 'video', '16 min', 'locked'),
        ]},
      ],
    },
  ];

  const NAV = [
    { id: 'home', label: 'Inicio', icon: 'home' },
    { id: 'courses', label: 'Mis Cursos', icon: 'grid' },
    { id: 'calendar', label: 'Calendario', icon: 'calendar' },
    { id: 'tasks', label: 'Tareas', icon: 'edit', badge: 5 },
    { id: 'grades', label: 'Calificaciones', icon: 'chart' },
    { id: 'messages', label: 'Mensajes', icon: 'message', badge: 3 },
    { id: 'library', label: 'Biblioteca', icon: 'library' },
    { id: 'forum', label: 'Foros', icon: 'users' },
  ];
  const NAV_FOOT = [
    { id: 'settings', label: 'Configuración', icon: 'settings' },
    { id: 'logout', label: 'Cerrar sesión', icon: 'logout' },
  ];

  const NOTICES = [
    { course: 'Español', icon: 'edit', text: 'Nueva tarea: Ensayo "El ideal caballeresco"', time: 'Hace 1 h', accent: '#b8332b' },
    { course: 'Ética y Valores', icon: 'message', text: 'Mtra. Ulloa respondió en el foro de debate', time: 'Hace 3 h', accent: '#7a8a3f' },
    { course: 'Matemáticas', icon: 'checkCircle', text: 'Calificación publicada: Sistemas de ecuaciones · 9.4', time: 'Ayer', accent: '#1f4f86' },
    { course: 'Ciencias Naturales', icon: 'calendar', text: 'Laboratorio reprogramado para el 27 de junio', time: 'Ayer', accent: '#2f7d4f' },
  ];

  // upcoming deadlines (for home agenda + calendar)
  const AGENDA = [
    { day: '23', mon: 'JUN', course: 'Ética y Valores', task: 'Debate en foro', accent: '#7a8a3f', type: 'edit' },
    { day: '24', mon: 'JUN', course: 'Español', task: 'Ensayo argumentativo', accent: '#b8332b', type: 'edit' },
    { day: '26', mon: 'JUN', course: 'Historia', task: 'Línea de tiempo', accent: '#9a6a2f', type: 'edit' },
    { day: '27', mon: 'JUN', course: 'Ciencias', task: 'Laboratorio biodiversidad', accent: '#2f7d4f', type: 'quiz' },
    { day: '29', mon: 'JUN', course: 'Tecnología', task: 'Prototipo sostenible', accent: '#2b6f8a', type: 'edit' },
  ];

  window.LMS = { COURSES, NAV, NAV_FOOT, NOTICES, AGENDA };
})();
