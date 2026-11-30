// Diccionario con los cursos de las 6 carreras profesionales
const COURSES_BY_CAREER = {
  'Ingeniería Civil': [
    { code: 'IC-401', name: 'Mecánica de Suelos y Cimentaciones', teacher: 'Ing. Carlos Mendoza', credits: 4, u1: 16, u2: 17, schedule: 'Lun y Mié · 08:00 - 10:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' },
    { code: 'IC-402', name: 'Hidráulica Fluvial Amazónica', teacher: 'Dra. Elena Ríos', credits: 4, u1: 15, u2: 16, schedule: 'Mar y Jue · 10:00 - 12:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' },
    { code: 'IC-403', name: 'Topografía y Geomática Aplicada', teacher: 'Ing. Jorge Tello', credits: 4, u1: 18, u2: 17, schedule: 'Vie · 08:00 - 12:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' }
  ],
  'Enfermería': [
    { code: 'EN-301', name: 'Salud Comunitaria e Interculturalidad', teacher: 'Lic. Rosa Aguilar', credits: 4, u1: 17, u2: 18, schedule: 'Lun y Mié · 08:00 - 10:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' },
    { code: 'EN-302', name: 'Enfermería en Salud del Adulto', teacher: 'Mg. Patricia Chávez', credits: 5, u1: 16, u2: 16, schedule: 'Mar y Jue · 08:00 - 11:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' },
    { code: 'EN-303', name: 'Epidemiología Tropical Amazónica', teacher: 'Dr. Marcos Guevara', credits: 4, u1: 17, u2: 17, schedule: 'Mar · 14:00 - 17:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' }
  ],
  'Biotecnología': [
    { code: 'BT-301', name: 'Biología Molecular y Genética', teacher: 'Dr. Andrés Lozano', credits: 4, u1: 17, u2: 18, schedule: 'Lun y Mié · 08:00 - 10:30', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' },
    { code: 'BT-302', name: 'Biotecnología Vegetal Amazónica', teacher: 'Dra. Lucia Torres', credits: 4, u1: 18, u2: 17, schedule: 'Mar y Jue · 09:00 - 11:30', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' }
  ],
  'Administración de Empresas': [
    { code: 'AD-301', name: 'Gestión de Agronegocios Amazónicos', teacher: 'Mg. Ricardo Campos', credits: 4, u1: 16, u2: 17, schedule: 'Lun y Mié · 08:00 - 10:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' },
    { code: 'AD-302', name: 'Finanzas Corporativas y Proyectos', teacher: 'CPC. Ana Valverde', credits: 4, u1: 15, u2: 16, schedule: 'Mar y Jue · 10:00 - 12:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' }
  ],
  'Educación Tecnológica': [
    { code: 'ET-301', name: 'Didáctica de las TIC en Educación', teacher: 'Mg. Fernando Silva', credits: 4, u1: 18, u2: 18, schedule: 'Lun y Mié · 08:00 - 10:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' },
    { code: 'ET-302', name: 'Desarrollo de Recursos Web Educativos', teacher: 'Ing. Paola Huamán', credits: 4, u1: 17, u2: 18, schedule: 'Mar y Jue · 09:00 - 11:30', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' }
  ],
  'Derecho': [
    { code: 'DE-301', name: 'Derecho Ambiental y Recursos Naturales', teacher: 'Dr. Alberto Ramírez', credits: 4, u1: 17, u2: 17, schedule: 'Lun y Mié · 08:00 - 10:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' },
    { code: 'DE-302', name: 'Derechos de los Pueblos Indígenas', teacher: 'Dra. Beatriz Chumpi', credits: 4, u1: 18, u2: 18, schedule: 'Mar y Jue · 10:00 - 12:00', meet: 'https://meet.google.com/new', zoom: 'https://zoom.us/join' }
  ]
};

// Pagos iniciales estilo hoja de cálculo Excel
let excelPayments = [
  { op: 'OP-2026-01', concept: 'Matrícula', detail: 'Matrícula Regular Semestre 2026-II', date: '2026-08-18', amount: 120.00, status: 'Pagado' },
  { op: 'OP-2026-02', concept: 'Pensión Mensual', detail: 'Cuota Académica 01 · Septiembre', date: '2026-09-15', amount: 180.00, status: 'Pagado' },
  { op: 'OP-2026-03', concept: 'Curso Jalado / Repite', detail: 'Tasa por 2da matrícula', date: '2026-11-10', amount: 85.00, status: 'Pendiente' },
  { op: 'OP-2026-04', concept: 'Pensión Mensual', detail: 'Cuota Académica 02 · Noviembre', date: '2026-11-25', amount: 180.00, status: 'Pendiente' }
];

// Archivos iniciales del repositorio de facultad
let facultyFiles = [
  { title: 'Sílabo Oficial y Cronograma 2026-II.pdf', course: 'Dirección de Escuela', origin: 'Facultad / Escuela', date: 'Hoy · 08:15 AM', size: '1.4 MB', fileUrl: null },
  { title: 'Guía de Laboratorio Amazónico.pdf', course: 'Asignatura de Carrera', origin: 'Docente del Curso', date: 'Ayer · 04:30 PM', size: '2.8 MB', fileUrl: null }
];