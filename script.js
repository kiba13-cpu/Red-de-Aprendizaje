/* =========================================================
   RED DE APRENDIZAJE - LÓGICA PRINCIPAL
   Arquitectura modular en Vanilla JS (sin dependencias)
   ========================================================= */

let currentRole = null;
let currentLang = 'es';
let currentFontSize = 16;
let currentPdfCourse = null;

// Diccionario de idiomas (Diseño Inclusivo: ES, EN, PT)
const translations = {
  es: {
    langLabel: 'Idioma:',
    textSizeLabel: 'Texto:',
    stopAudio: 'Detener audio',
    landingSubtitle: 'Selecciona tu perfil para ingresar a una experiencia simple, accesible y personalizada.',
    roleAlumno: 'Alumnos',
    descAlumno: 'Cursos, avances, visor de PDF lateral con IA y control de privacidad.',
    rolePracticante: 'Practicantes',
    descPracticante: 'Perfil técnico, cursos recomendados según tus horas y ejemplos prácticos.',
    roleCurioso: 'Personas Curiosas',
    descCurioso: 'Explora temas libres, enlaces de YouTube, alertas e IA para dudas.',
    changeRole: 'Cambiar rol',
    voiceSearch: 'Voz',
    clearBtn: 'Limpiar',
    respectNote: 'Interacción respetuosa activa: elige buscar escribiendo o usando tu voz.',
    myCourses: 'Mis Cursos',
    alumnoHint: 'Gestiona tus avances, descarga o lee el PDF en pantalla con ayuda de la IA.',
    continueLearning: 'Continuar',
    pracHint: 'Cursos en los que ya estás inscrito.',
    editProfileBtn: 'Configurar mi Perfil',
    recommendedTitle: 'Recomendaciones a tu nivel',
    profileScreenTitle: 'Perfil del Practicante',
    backToCourses: '← Volver a cursos',
    knowledgeCol: 'Conocimientos y Estudio',
    knowledgeLevel: 'Nivel de conocimientos:',
    domainsLabel: 'Dominios de tema:',
    studyHours: 'Horas disponibles de estudio por semana:',
    personalInfoCol: 'Información Personal',
    fullName: 'Nombre completo:',
    emailLabel: 'Correo electrónico:',
    careerLabel: 'Carrera / Especialidad:',
    saveProfileBtn: 'Guardar perfil y actualizar recomendaciones',
    exploreCourses: 'Explora Cursos Libres',
    curiosoHint: 'Descubre temas interesantes, revisa videos en YouTube y consulta a nuestra IA.',
    curiosoAiTitle: 'Asistente IA de Dudas sobre Cursos',
    curiosoAiWelcome: '¡Hola! Soy la IA de Red De Aprendizaje. Pregúntame sobre duración, requisitos o temas de cualquier curso.',
    askBtn: 'Consultar',
    listenBtn: 'Escuchar',
    downloadBtn: 'Descargar PDF',
    topicLabel: 'Tema:',
    pdfAiTitle: 'IA del Documento',
    aiSummaryBtn: 'Resumir PDF',
    aiQuestionsBtn: 'Preguntas clave',
    activityLogTitle: 'Registro de acciones y avisos del sistema',
    clearLog: 'Limpiar historial',
    notifTitle: 'Notificaciones y Cambios'
  },
  en: {
    langLabel: 'Language:',
    textSizeLabel: 'Text:',
    stopAudio: 'Stop audio',
    landingSubtitle: 'Select your profile to enter a simple, accessible, and personalized experience.',
    roleAlumno: 'Students',
    descAlumno: 'Courses, progress tracking, side PDF viewer with AI, and privacy controls.',
    rolePracticante: 'Interns',
    descPracticante: 'Technical profile, recommended courses based on your hours, and examples.',
    roleCurioso: 'Curious Minds',
    descCurioso: 'Explore open topics, YouTube links, alerts, and an AI assistant for doubts.',
    changeRole: 'Switch role',
    voiceSearch: 'Voice',
    clearBtn: 'Clear',
    respectNote: 'Respectful interaction active: search by typing or using your voice.',
    myCourses: 'My Courses',
    alumnoHint: 'Manage your progress, download or read the PDF on-screen with AI help.',
    continueLearning: 'Continue',
    pracHint: 'Courses you are already enrolled in.',
    editProfileBtn: 'Configure Profile',
    recommendedTitle: 'Recommended for your level',
    profileScreenTitle: 'Intern Profile',
    backToCourses: '← Back to courses',
    knowledgeCol: 'Knowledge & Study',
    knowledgeLevel: 'Knowledge level:',
    domainsLabel: 'Topic domains:',
    studyHours: 'Weekly study hours available:',
    personalInfoCol: 'Personal Information',
    fullName: 'Full name:',
    emailLabel: 'Email address:',
    careerLabel: 'Major / Specialty:',
    saveProfileBtn: 'Save profile & update recommendations',
    exploreCourses: 'Explore Open Courses',
    curiosoHint: 'Discover engaging topics, watch YouTube links, and ask our AI.',
    curiosoAiTitle: 'AI Course Doubts Assistant',
    curiosoAiWelcome: 'Hi! I am the Red De Aprendizaje AI. Ask me about duration, topics, or requirements.',
    askBtn: 'Ask',
    listenBtn: 'Listen',
    downloadBtn: 'Download PDF',
    topicLabel: 'Topic:',
    pdfAiTitle: 'Document AI',
    aiSummaryBtn: 'Summarize PDF',
    aiQuestionsBtn: 'Key questions',
    activityLogTitle: 'System actions and error log',
    clearLog: 'Clear log',
    notifTitle: 'Notifications & Updates'
  },
  pt: {
    langLabel: 'Idioma:',
    textSizeLabel: 'Texto:',
    stopAudio: 'Parar áudio',
    landingSubtitle: 'Selecione seu perfil para entrar em uma experiência simples, acessível e personalizada.',
    roleAlumno: 'Alunos',
    descAlumno: 'Cursos, progresso, leitor de PDF lateral com IA e controle de privacidade.',
    rolePracticante: 'Estagiários',
    descPracticante: 'Perfil técnico, cursos recomendados conforme suas horas e exemplos práticos.',
    roleCurioso: 'Pessoas Curiosas',
    descCurioso: 'Explore temas livres, links do YouTube, alertas e IA para dúvidas.',
    changeRole: 'Mudar perfil',
    voiceSearch: 'Voz',
    clearBtn: 'Limpar',
    respectNote: 'Interação respeitosa ativa: escolha pesquisar digitando ou por voz.',
    myCourses: 'Meus Cursos',
    alumnoHint: 'Gerencie seu avanço, baixe ou leia o PDF na tela com ajuda da IA.',
    continueLearning: 'Continuar',
    pracHint: 'Cursos em que você já está inscrito.',
    editProfileBtn: 'Configurar Perfil',
    recommendedTitle: 'Recomendações para seu nível',
    profileScreenTitle: 'Perfil do Estagiário',
    backToCourses: '← Voltar aos cursos',
    knowledgeCol: 'Conhecimentos e Estudo',
    knowledgeLevel: 'Nível de conhecimento:',
    domainsLabel: 'Domínios de tema:',
    studyHours: 'Horas semanais de estudo:',
    personalInfoCol: 'Informações Pessoais',
    fullName: 'Nome completo:',
    emailLabel: 'E-mail:',
    careerLabel: 'Carreira / Especialidade:',
    saveProfileBtn: 'Salvar perfil e atualizar recomendações',
    exploreCourses: 'Explorar Cursos Livres',
    curiosoHint: 'Descubra temas interessantes, links do YouTube e tire dúvidas com nossa IA.',
    curiosoAiTitle: 'Assistente IA de Dúvidas sobre Cursos',
    curiosoAiWelcome: 'Olá! Sou a IA da Red De Aprendizaje. Pergunte sobre duração, temas ou requisitos.',
    askBtn: 'Perguntar',
    listenBtn: 'Ouvir',
    downloadBtn: 'Baixar PDF',
    topicLabel: 'Tema:',
    pdfAiTitle: 'IA do Documento',
    aiSummaryBtn: 'Resumir PDF',
    aiQuestionsBtn: 'Perguntas-chave',
    activityLogTitle: 'Registro de ações e avisos do sistema',
    clearLog: 'Limpar histórico',
    notifTitle: 'Notificações e Alterações'
  }
};

// Datos de cursos para ALUMNO
const alumnoCourses = [
  {
    id: 'a1',
    name: 'Fundamentos de HTML5 y CSS3',
    progress: 78,
    level: 'Intermedio - B2',
    isPrivate: false,
    topic: 'Arquitectura semántica y diseño adaptable 60-30-10',
    pdfText: 'HTML5 provee etiquetas semánticas como header, main, section y footer para mejorar la accesibilidad. CSS3 permite estructurar interfaces claras usando Flexbox, Grid y reglas visuales de equilibrio como la proporción 60% color dominante, 30% secundario y 10% acento.',
    aiSummary: 'Resumen IA: El documento explica cómo combinar etiquetas semánticas de HTML5 con Flexbox/Grid y la regla de color 60-30-10 para interfaces claras y accesibles.',
    aiQuestions: '1) ¿Por qué son importantes las etiquetas semánticas?\n2) ¿Cómo se distribuyen los colores en la regla 60-30-10?\n3) ¿Qué ventaja ofrece Flexbox en pantallas pequeñas?'
  },
  {
    id: 'a2',
    name: 'JavaScript Moderno e Interactividad',
    progress: 45,
    level: 'Básico - A2',
    isPrivate: true,
    topic: 'Manipulación del DOM y eventos de usuario',
    pdfText: 'JavaScript conecta la interfaz visual con las acciones del usuario. Mediante eventos, funciones modulares y validación de entradas, se informan errores de forma inmediata y se reduce la carga cognitiva.',
    aiSummary: 'Resumen IA: Cubre la conexión entre el DOM y los eventos de usuario para ofrecer respuestas inmediatas y una usabilidad sencilla.',
    aiQuestions: '1) ¿Qué papel cumple el DOM en una web interactiva?\n2) ¿Cómo ayuda la validación de eventos a informar errores?'
  },
  {
    id: 'a3',
    name: 'Diseño Inclusivo y Usabilidad Web',
    progress: 92,
    level: 'Avanzado - C1',
    isPrivate: false,
    topic: 'Accesibilidad, contraste y síntesis de voz',
    pdfText: 'El diseño inclusivo garantiza que cualquier persona pueda leer, escuchar o navegar un sitio sin barreras. Permitir cambiar el tamaño de letra, traducir textos y escuchar contenidos amplía el acceso a la educación.',
    aiSummary: 'Resumen IA: Detalla buenas prácticas de accesibilidad como escalado de texto, soporte multilingüe y lectura por voz.',
    aiQuestions: '1) ¿Qué beneficios aporta el escalado dinámico de texto?\n2) ¿Por qué ofrecer alternativas de lectura y audio?'
  }
];

// Datos para PRACTICANTE
let practicanteProfile = {
  level: 'intermedio',
  domains: ['web', 'datos'],
  hours: 6,
  name: 'Carlos Mendoza',
  email: 'carlos.practicante@universidad.edu',
  career: 'Ingeniería de Software'
};

const practicanteEnrolled = [
  { name: 'Git y Control de Versiones', progress: 65 },
  { name: 'SQL Práctico para Proyectos', progress: 40 }
];

const practicanteCatalog = [
  {
    id: 'p1',
    name: 'APIs REST con JavaScript',
    level: 'intermedio',
    domain: 'web',
    hoursRequired: 5,
    matches: 'Cumple con tu dominio en Desarrollo Web y nivel Intermedio.',
    willLearn: 'Aprenderás consumo de endpoints, manejo de JSON y control de errores HTTP.',
    examples: {
      pdfs: ['Guía de Endpoints REST.pdf', 'Buenas prácticas de códigos HTTP.pdf'],
      videos: ['Reseña: Construyendo tu primera API en 15 min', 'Caso práctico: Consumo de datos reales']
    }
  },
  {
    id: 'p2',
    name: 'Modelado de Bases de Datos Relacionales',
    level: 'basico',
    domain: 'datos',
    hoursRequired: 4,
    matches: 'Cumple con tu interés en Bases de Datos y tus horas semanales.',
    willLearn: 'Aprenderás normalización, llaves foráneas y consultas eficientes.',
    examples: {
      pdfs: ['Manual de Normalización 1FN-3FN.pdf', 'Ejercicios de Diagramas ER.pdf'],
      videos: ['Reseña: Errores comunes al diseñar tablas', 'Video práctico: Joins explicados simple']
    }
  },
  {
    id: 'p3',
    name: 'Prototipado UX Accesible',
    level: 'intermedio',
    domain: 'ux',
    hoursRequired: 6,
    matches: 'Cumple con tu nivel Intermedio y enfoque en usabilidad.',
    willLearn: 'Aprenderás flujos de usuario, heurísticas de Nielsen y pruebas rápidas.',
    examples: {
      pdfs: ['Checklist de Usabilidad Web.pdf'],
      videos: ['Reseña: Cómo evaluar una interfaz universitaria']
    }
  },
  {
    id: 'p4',
    name: 'Seguridad en Redes Corporativas',
    level: 'avanzado',
    domain: 'redes',
    hoursRequired: 10,
    matches: 'Nivel Avanzado orientado a infraestructura y redes.',
    willLearn: 'Aprenderás auditoría básica, firewalls y cifrado de tráfico.',
    examples: {
      pdfs: ['Fundamentos de Cifrado TLS.pdf'],
      videos: ['Reseña: Introducción a análisis de tráfico']
    }
  }
];

// Datos para PERSONA CURIOSA
const curiosoCourses = [
  {
    id: 'c1',
    name: 'Cómo funciona Internet desde cero',
    desc: 'Explicación sencilla sobre servidores, navegadores y viajes de datos.',
    youtube: [
      { title: '¿Qué pasa cuando escribes una URL?', url: 'https://www.youtube.com/results?search_query=como+funciona+internet' },
      { title: 'Servidores y clientes explicado fácil', url: 'https://www.youtube.com/results?search_query=servidores+y+clientes+web' }
    ]
  },
  {
    id: 'c2',
    name: 'Introducción a la Inteligencia Artificial Cotidiana',
    desc: 'Descubre cómo las IA generan texto, reconocen voz y ayudan a estudiar.',
    youtube: [
      { title: 'IA para principiantes en 10 minutos', url: 'https://www.youtube.com/results?search_query=inteligencia+artificial+para+principiantes' },
      { title: 'Aplicaciones reales de la IA en educación', url: 'https://www.youtube.com/results?search_query=ia+en+la+educacion' }
    ]
  },
  {
    id: 'c3',
    name: 'Psicología del Color en Aplicaciones (60-30-10)',
    desc: 'Aprende por qué ciertas aplicaciones transmiten calma y claridad visual.',
    youtube: [
      { title: 'Regla 60-30-10 en diseño UI', url: 'https://www.youtube.com/results?search_query=regla+60+30+10+diseno+web' }
    ]
  }
];

const curiosoNotifications = [
  'Nuevo tema agregado en "Cómo funciona Internet": Seguridad HTTPS.',
  'Actualización en curso inscrito: "IA Cotidiana" añadió 2 videos nuevos.',
  'Recordatorio de tema: Próximo módulo sobre accesibilidad disponible.'
];

/* ================= UTILIDADES DE USABILIDAD ================= */
function logAction(message, isError = false) {
  const list = document.getElementById('activity-log-list');
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const li = document.createElement('li');
  li.className = isError ? 'log-error' : '';
  li.textContent = `[${time}] ${isError ? 'ERROR: ' : ''}${message}`;
  list.prepend(li);
  showToast(message, isError);
}

function showToast(message, isError = false) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'error' : ''}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

function clearActivityLog() {
  document.getElementById('activity-log-list').innerHTML = '';
}

/* ================= DISEÑO INCLUSIVO ================= */
document.getElementById('lang-select').addEventListener('change', (e) => {
  currentLang = e.target.value;
  applyTranslations();
  logAction(`Idioma cambiado a: ${currentLang.toUpperCase()}`);
});

function applyTranslations() {
  const dict = translations[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
}

function changeFontSize(delta) {
  const next = currentFontSize + delta;
  if (next < 12 || next > 24) {
    logAction('Se alcanzó el límite permitido para el tamaño de texto.', true);
    return;
  }
  currentFontSize = next;
  document.documentElement.style.fontSize = `${currentFontSize}px`;
  logAction(`Tamaño de texto ajustado a ${currentFontSize}px.`);
}

function resetFontSize() {
  currentFontSize = 16;
  document.documentElement.style.fontSize = '16px';
  logAction('Tamaño de texto restablecido al valor normal.');
}

function speakText(text) {
  if (!('speechSynthesis' in window)) {
    logAction('Tu navegador no soporta la lectura en voz alta.', true);
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = currentLang === 'en' ? 'en-US' : currentLang === 'pt' ? 'pt-BR' : 'es-ES';
  window.speechSynthesis.speak(utter);
  logAction('Reproduciendo información en voz alta.');
}

function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    logAction('Lectura de audio detenida.');
  }
}

/* ================= NAVEGACIÓN ENTRE ROLES ================= */
function enterRole(role) {
  currentRole = role;
  document.getElementById('screen-landing').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');

  document.querySelectorAll('.role-view').forEach((v) => v.classList.add('hidden'));
  closePdfViewer(true);

  const badge = document.getElementById('current-role-badge');
  const initials = document.getElementById('profile-initials');
  const notifWrapper = document.getElementById('notif-wrapper');

  notifWrapper.classList.add('hidden');

  if (role === 'alumno') {
    document.getElementById('view-alumno').classList.remove('hidden');
    badge.textContent = 'Alumno';
    initials.textContent = 'AL';
    renderAlumnoCourses();
  } else if (role === 'practicante') {
    document.getElementById('view-practicante').classList.remove('hidden');
    badge.textContent = 'Practicante';
    initials.textContent = 'PR';
    togglePracticanteProfile(false);
    renderPracticanteView();
  } else if (role === 'curioso') {
    document.getElementById('view-curioso').classList.remove('hidden');
    badge.textContent = 'Persona Curiosa';
    initials.textContent = 'PC';
    notifWrapper.classList.remove('hidden');
    renderCuriosoView();
  }

  logAction(`Ingresaste a la interfaz de ${badge.textContent}.`);
}

function goHome() {
  stopSpeech();
  closePdfViewer(true);
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('screen-landing').classList.remove('hidden');
  logAction('Regresaste a la pantalla de selección de rol.');
}

function handleProfileClick() {
  if (currentRole === 'practicante') {
    togglePracticanteProfile(true);
  } else {
    logAction(`Perfil activo: ${currentRole.toUpperCase()} en Red De Aprendizaje.`);
  }
}

/* ================= BÚSQUEDA POR INTERACCIÓN O VOZ ================= */
function handleSearchInput() {
  const query = document.getElementById('global-search').value.trim().toLowerCase();
  if (currentRole === 'alumno') renderAlumnoCourses(query);
  if (currentRole === 'practicante') renderPracticanteView(query);
  if (currentRole === 'curioso') renderCuriosoView(query);
}

function clearSearch() {
  document.getElementById('global-search').value = '';
  handleSearchInput();
  logAction('Filtro de búsqueda limpiado.');
}

function startVoiceSearch() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    logAction('Tu navegador no admite búsqueda por voz. Puedes usar la búsqueda escrita.', true);
    return;
  }
  const recognition = new SpeechRec();
  recognition.lang = currentLang === 'en' ? 'en-US' : currentLang === 'pt' ? 'pt-BR' : 'es-ES';
  recognition.onstart = () => logAction('Escuchando búsqueda por voz...');
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    document.getElementById('global-search').value = transcript;
    handleSearchInput();
    logAction(`Búsqueda por voz detectada: "${transcript}"`);
  };
  recognition.onerror = () => logAction('No se pudo capturar la voz. Verifica permisos de micrófono.', true);
  recognition.start();
}

/* ================= INTERFAZ 1: ALUMNOS ================= */
function renderAlumnoCourses(filter = '') {
  const grid = document.getElementById('alumno-courses-grid');
  grid.innerHTML = '';

  const filtered = alumnoCourses.filter((c) => c.name.toLowerCase().includes(filter));
  if (!filtered.length) {
    grid.innerHTML = '<p class="muted">No se encontraron cursos con ese criterio.</p>';
    return;
  }

  filtered.forEach((course) => {
    const card = document.createElement('article');
    card.className = 'course-card';
    card.innerHTML = `
      <div class="card-top">
        <div>
          <h3>${course.name}</h3>
          <span class="status-pill">${course.isPrivate ? '🔒 Privado' : '🌐 Público'}</span>
        </div>
        <button class="btn-mini" onclick="toggleCourseMenu('${course.id}')" title="Opciones del curso">⋮</button>
      </div>

      <!-- Sub-cuadro de 3 opciones: Compartir, Privado y Nivel obtenido -->
      <div id="menu-${course.id}" class="options-menu hidden">
        <button onclick="shareCourse('${course.id}')">🔗 Compartir curso</button>
        <button onclick="togglePrivacy('${course.id}')">
          ${course.isPrivate ? '🌐 Hacer público' : '🔒 Poner en privado'}
        </button>
        <div class="level-box">🏆 Nivel obtenido: ${course.level}</div>
      </div>

      <div class="progress-wrap">
        <small>Avance del estudiante: <strong>${course.progress}%</strong></small>
        <div class="progress-bar"><div class="progress-fill" style="width:${course.progress}%"></div></div>
      </div>

      <div class="card-actions">
        <button class="btn-celeste btn-sm" onclick="openPdfViewer('${course.id}')">👁 Ver PDF (30%)</button>
        <button class="btn-outline btn-sm" onclick="downloadCoursePdf('${course.id}')">⬇ Descargar PDF</button>
        <button class="btn-mini" onclick="speakText('${course.name}. Avance del ${course.progress} por ciento. ${course.topic}')">🔊</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function toggleCourseMenu(id) {
  const menu = document.getElementById(`menu-${id}`);
  const isHidden = menu.classList.contains('hidden');
  document.querySelectorAll('.options-menu').forEach((m) => m.classList.add('hidden'));
  if (isHidden) {
    menu.classList.remove('hidden');
    logAction('Abriste el menú de opciones del curso.');
  }
}

function shareCourse(id) {
  const course = alumnoCourses.find((c) => c.id === id);
  logAction(`Enlace del curso "${course.name}" copiado para compartir.`);
  document.getElementById(`menu-${id}`).classList.add('hidden');
}

function togglePrivacy(id) {
  const course = alumnoCourses.find((c) => c.id === id);
  course.isPrivate = !course.isPrivate;
  renderAlumnoCourses(document.getElementById('global-search').value.trim().toLowerCase());
  logAction(`El curso "${course.name}" ahora está en modo ${course.isPrivate ? 'Privado' : 'Público'}.`);
}

function openPdfViewer(id) {
  const course = alumnoCourses.find((c) => c.id === id);
  currentPdfCourse = course;
  document.getElementById('pdf-title').textContent = `PDF: ${course.name}`;
  document.getElementById('pdf-topic').textContent = course.topic;
  document.getElementById('pdf-content').textContent = course.pdfText;
  document.getElementById('pdf-ai-output').textContent = 'Selecciona "Resumir PDF", "Preguntas clave" o escribe tu consulta.';

  document.getElementById('pdf-panel').classList.remove('hidden');
  document.getElementById('workspace').classList.add('pdf-open');
  logAction(`Visualizando PDF en panel lateral (30%): "${course.name}".`);
}

function closePdfViewer(silent = false) {
  document.getElementById('pdf-panel').classList.add('hidden');
  document.getElementById('workspace').classList.remove('pdf-open');
  currentPdfCourse = null;
  if (!silent) logAction('Visor de PDF cerrado.');
}

function listenCurrentPdf() {
  if (!currentPdfCourse) return;
  speakText(`${currentPdfCourse.name}. Tema: ${currentPdfCourse.topic}. ${currentPdfCourse.pdfText}`);
}

function downloadCurrentPdf() {
  if (currentPdfCourse) downloadCoursePdf(currentPdfCourse.id);
}

function downloadCoursePdf(id) {
  const course = alumnoCourses.find((c) => c.id === id);
  const content = `RED DE APRENDIZAJE\nCurso: ${course.name}\nTema: ${course.topic}\nNivel: ${course.level}\n\n${course.pdfText}`;
  const blob = new Blob([content], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${course.name.replace(/\s+/g, '_')}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
  logAction(`Descargaste el documento PDF de "${course.name}".`);
}

function runPdfAI(mode) {
  if (!currentPdfCourse) {
    logAction('Primero abre un PDF para consultar a la IA.', true);
    return;
  }
  const output = document.getElementById('pdf-ai-output');
  if (mode === 'resumen') {
    output.textContent = currentPdfCourse.aiSummary;
    logAction('IA generó un resumen del PDF.');
  } else if (mode === 'preguntas') {
    output.textContent = currentPdfCourse.aiQuestions;
    logAction('IA generó preguntas clave sobre el PDF.');
  } else {
    const q = document.getElementById('pdf-ai-input').value.trim();
    if (!q) {
      logAction('Escribe una pregunta antes de consultar a la IA del PDF.', true);
      return;
    }
    output.textContent = `Respuesta IA sobre "${currentPdfCourse.name}": Tu pregunta "${q}" se relaciona directamente con el tema "${currentPdfCourse.topic}". Te recomiendo repasar el párrafo principal del documento.`;
    document.getElementById('pdf-ai-input').value = '';
    logAction(`Consulta personalizada enviada a la IA del PDF.`);
  }
}

/* ================= INTERFAZ 2: PRACTICANTES ================= */
function togglePracticanteProfile(showProfile) {
  document.getElementById('practicante-home').classList.toggle('hidden', showProfile);
  document.getElementById('practicante-perfil').classList.toggle('hidden', !showProfile);
  logAction(showProfile ? 'Abriste la pantalla de Perfil del Practicante.' : 'Volviste a la pantalla principal de Practicante.');
}

function savePracticanteProfile(event) {
  event.preventDefault();
  const checkedDomains = Array.from(document.querySelectorAll('input[name="domain"]:checked')).map((el) => el.value);
  if (!checkedDomains.length) {
    logAction('Debes seleccionar al menos un dominio de tema en tu perfil.', true);
    return;
  }

  practicanteProfile = {
    level: document.getElementById('prac-level').value,
    domains: checkedDomains,
    hours: parseInt(document.getElementById('prac-hours').value, 10) || 4,
    name: document.getElementById('prac-name').value.trim(),
    email: document.getElementById('prac-email').value.trim(),
    career: document.getElementById('prac-career').value.trim()
  };

  logAction(`Perfil guardado para ${practicanteProfile.name}. Recomendaciones actualizadas.`);
  togglePracticanteProfile(false);
  renderPracticanteView();
}

function renderPracticanteView(filter = '') {
  // 1. Cuadros pequeños de Continuar
  const continueGrid = document.getElementById('prac-continue-grid');
  continueGrid.innerHTML = '';
  practicanteEnrolled.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'continue-card';
    div.innerHTML = `
      <strong>${item.name}</strong>
      <small>Progreso: ${item.progress}%</small>
      <div class="progress-bar"><div class="progress-fill" style="width:${item.progress}%"></div></div>
    `;
    continueGrid.appendChild(div);
  });

  // 2. Recomendaciones filtradas según perfil (conocimientos y horas)
  const levelRank = { basico: 1, intermedio: 2, avanzado: 3 };
  const userRank = levelRank[practicanteProfile.level];

  document.getElementById('prac-filter-summary').textContent =
    `Mostrando cursos acordes a tu nivel (${practicanteProfile.level}), dominios (${practicanteProfile.domains.join(', ')}) y límite de ${practicanteProfile.hours}h/semana.`;

  const recGrid = document.getElementById('prac-recommended-grid');
  recGrid.innerHTML = '';

  const matched = practicanteCatalog.filter((c) => {
    const fitsLevel = levelRank[c.level] <= userRank;
    const fitsDomain = practicanteProfile.domains.includes(c.domain);
    const fitsHours = c.hoursRequired <= practicanteProfile.hours;
    const fitsSearch = c.name.toLowerCase().includes(filter);
    return fitsLevel && fitsDomain && fitsHours && fitsSearch;
  });

  if (!matched.length) {
    recGrid.innerHTML = '<p class="muted">No hay cursos dentro del límite actual. Ajusta tus horas o dominios en tu Perfil.</p>';
    return;
  }

  matched.forEach((course) => {
    const card = document.createElement('article');
    card.className = 'course-card';
    card.innerHTML = `
      <div class="card-top">
        <h3>${course.name}</h3>
        <span class="status-pill">${course.hoursRequired}h/sem</span>
      </div>
      <div class="match-box">
        <p><strong>✔ Qué cumple:</strong> ${course.matches}</p>
        <p><strong>🎯 Qué aprenderás:</strong> ${course.willLearn}</p>
      </div>
      <div class="card-actions">
        <button class="btn-celeste btn-sm" onclick="openEjemplosModal('${course.id}')">📂 Ejemplos (PDFs y Videos)</button>
        <button class="btn-mini" onclick="speakText('${course.name}. ${course.willLearn}')">🔊</button>
      </div>
    `;
    recGrid.appendChild(card);
  });
}

function openEjemplosModal(courseId) {
  const course = practicanteCatalog.find((c) => c.id === courseId);
  document.getElementById('modal-ejemplos-title').textContent = `Ejemplos: ${course.name}`;
  const body = document.getElementById('modal-ejemplos-body');
  body.innerHTML = `
    <div class="example-item">
      <strong>📄 PDFs relacionados:</strong>
      <ul>${course.examples.pdfs.map((p) => `<li>${p}</li>`).join('')}</ul>
    </div>
    <div class="example-item">
      <strong>🎥 Videos reseñas:</strong>
      <ul>${course.examples.videos.map((v) => `<li>${v}</li>`).join('')}</ul>
    </div>
  `;
  document.getElementById('modal-ejemplos').classList.remove('hidden');
  logAction(`Abriste los ejemplos de "${course.name}".`);
}

function closeEjemplosModal() {
  document.getElementById('modal-ejemplos').classList.add('hidden');
}

/* ================= INTERFAZ 3: PERSONA CURIOSA ================= */
function renderCuriosoView(filter = '') {
  // Notificaciones
  const notifList = document.getElementById('notif-list');
  notifList.innerHTML = curiosoNotifications.map((n) => `<li>${n}</li>`).join('');

  // Cursos con enlaces a YouTube
  const grid = document.getElementById('curioso-courses-grid');
  grid.innerHTML = '';

  const filtered = curiosoCourses.filter((c) => c.name.toLowerCase().includes(filter));
  if (!filtered.length) {
    grid.innerHTML = '<p class="muted">No se encontraron cursos con esa búsqueda.</p>';
    return;
  }

  filtered.forEach((course) => {
    const card = document.createElement('article');
    card.className = 'course-card';
    card.innerHTML = `
      <div class="card-top">
        <h3>${course.name}</h3>
        <button class="btn-mini" onclick="speakText('${course.name}. ${course.desc}')">🔊</button>
      </div>
      <p class="muted">${course.desc}</p>
      <div class="yt-links">
        <small><strong>▶ Enlaces de YouTube:</strong></small>
        ${course.youtube.map((yt) => `<a href="${yt.url}" target="_blank" rel="noopener noreferrer">• ${yt.title}</a>`).join('')}
      </div>
    `;
    grid.appendChild(card);
  });
}

function toggleNotifications() {
  const panel = document.getElementById('notif-dropdown');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    logAction('Revisaste tus notificaciones de temas y cambios en cursos.');
  }
}

function askCuriosoAI() {
  const input = document.getElementById('curioso-ai-input');
  const question = input.value.trim();
  if (!question) {
    logAction('Escribe una duda antes de consultar a la IA.', true);
    return;
  }

  const chat = document.getElementById('curioso-ai-messages');
  chat.innerHTML += `<div class="ai-msg user">${question}</div>`;

  let reply = '¡Excelente pregunta! Todos los cursos de Persona Curiosa son gratuitos, flexibles y cuentan con videos en YouTube para aprender a tu ritmo.';
  if (question.toLowerCase().includes('empezar') || question.toLowerCase().includes('recomienda')) {
    reply = 'Te recomiendo iniciar con "Cómo funciona Internet desde cero" o "Psicología del Color (60-30-10)", ambos son muy visuales.';
  } else if (question.toLowerCase().includes('ia') || question.toLowerCase().includes('inteligencia')) {
    reply = 'El curso "Introducción a la Inteligencia Artificial Cotidiana" incluye ejemplos prácticos y videos introductorios ideales para comenzar.';
  }

  chat.innerHTML += `<div class="ai-msg bot">${reply}</div>`;
  chat.scrollTop = chat.scrollHeight;
  input.value = '';
  logAction('Consultaste una duda en la IA de Persona Curiosa.');
}