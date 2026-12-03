// Contenido del sitio. La fuente de verdad es el CV.
// En los textos con *asteriscos*, esas palabras se destacan en el color de acento.

export type Lang = 'es' | 'en';

const es = {
  nav: {
    experience: 'Experiencia',
    projects: 'Proyectos',
    stack: 'Stack',
    contact: 'Contacto',
    switchLang: 'Switch to English',
    toLight: 'Activar modo claro',
    toDark: 'Activar modo oscuro',
  },
  hero: {
    location: 'La Plata, Argentina',
    role: 'Desarrollador Full Stack',
    lines: ['Mobile &', 'Frontend'],
    intro:
      'Construyo apps y productos web con React Native, React y TypeScript.',
    cta: 'Ver proyectos',
    cv: 'Descargar CV',
    scroll: 'Scroll',
  },
  manifesto:
    'Más de 3 años creando apps *móviles* y productos *web.* Mi experiencia reciente está en *fintech* y *cripto,* cubriendo el ciclo completo: desarrollo, CI/CD y *producción.*',
  experience: {
    title: 'Experiencia',
    items: [
      {
        role: 'Mobile & Frontend Developer',
        company: 'Koibanx',
        period: 'Sep 2025 — Actualidad',
        points: [
          'Frontend desde septiembre de 2025 y también mobile desde enero de 2026.',
          'Desarrollo y mantenimiento de KOIN by BMSC, wallet cripto en React Native y Expo, publicada en App Store y Google Play.',
          'Desarrollo de Koipay Digital Exchange, dashboard web orientado a inversiones en tokens, con React, TypeScript, Vite, TanStack Router y TanStack Query.',
          'Flujos de autenticación (TOTP/OTP), manejo de sesión, rutas protegidas e integración con APIs REST.',
          'Actualizaciones OTA con expo-updates y monitoreo de errores con Sentry.',
          'Automatización de builds Android/iOS y despliegue web mediante pipelines de GitLab y Docker.',
        ],
        contributions:
          'También contribuí en otros proyectos de la empresa, como ATC y Última Milla.',
      },
      {
        role: 'Fullstack Developer',
        company: 'Freelance',
        period: 'May 2023 — Sep 2025',
        points: [
          'Proyectos a medida con el ciclo completo: reglas de negocio, modelado de datos, desarrollo, despliegue y mantenimiento en producción.',
        ],
        contributions: '',
      },
      {
        role: 'Programador Web',
        company: 'Azul Marino',
        period: 'May 2023 — Dic 2024',
        points: [
          'Aplicaciones y páginas web a partir de diseños en Figma, junto al equipo de diseño, con JavaScript, TypeScript, React.js y Node.js.',
          'Bases de datos SQL (MySQL, PostgreSQL) y NoSQL (MongoDB), y despliegue en servidores virtuales (DigitalOcean, AWS).',
        ],
        contributions: '',
      },
    ],
  },
  projects: {
    title: 'Proyectos',
    visit: 'Visitar',
    archive: 'Archivo',
    items: [
      {
        name: 'KOIN by BMSC',
        kind: 'Wallet cripto · Koibanx',
        year: '2026',
        description:
          'App móvil en React Native y Expo, publicada en App Store y Google Play.',
        links: [
          {
            label: 'Google Play',
            url: 'https://play.google.com/store/apps/details?id=com.bmsc.koin',
          },
          {
            label: 'App Store',
            url: 'https://apps.apple.com/bo/app/koin-by-bmsc/id6761129192',
          },
        ],
      },
      {
        name: 'Koipay Digital Exchange',
        kind: 'Dashboard web · Koibanx',
        year: '2026',
        description:
          'Panel orientado a inversiones en tokens, hecho con React, TypeScript y TanStack.',
        links: [],
      },
      {
        name: 'Punto Fresco',
        kind: 'Dashboard administrativo',
        year: '2026',
        description:
          'Registro de ventas y gastos de un comercio, con balances diarios y mensuales.',
        links: [],
      },
      {
        name: 'PulveSys',
        kind: 'SaaS para agronomía',
        year: '2025',
        description: 'Gestión de órdenes de pulverización.',
        links: [],
      },
      {
        name: '¿Cuándo llega mi micro?',
        kind: 'Bot de Telegram',
        year: '2025',
        description:
          'Notificaciones personalizadas de los próximos arribos de micros a paradas elegidas.',
        links: [{ label: '', url: 'https://t.me/MicroArribosBot' }],
      },
      {
        name: 'MB Peluquería',
        kind: 'Sistema de turnos',
        year: '2023',
        description: 'Reserva de turnos para un salón de peluquería.',
        links: [{ label: '', url: 'https://mbpeluqueria.vercel.app' }],
      },
    ],
  },
  stack: { title: 'Stack' },
  education: {
    title: 'Educación',
    certificate: 'Certificado',
    items: [
      {
        name: 'Ingeniería en Sistemas de Información',
        place: 'UTN, Facultad Regional La Plata',
        period: '2025 — Actualidad',
        url: '',
      },
      {
        name: 'Backend Development and APIs',
        place: 'FreeCodeCamp',
        period: '2024',
        url: 'https://www.freecodecamp.org/certification/gianlucabredice/back-end-development-and-apis',
      },
      {
        name: 'Desarrollo de Aplicaciones, hasta React Native',
        place: 'Coderhouse',
        period: '2022 — 2023',
        url: 'https://www.coderhouse.com/ar/certificados/63cdbc695e72dd000eded09e?lang=es',
      },
    ],
    languages: 'Español nativo · Inglés técnico',
  },
  contact: {
    title: 'Hablemos',
    subtitle: '¿Tenés un producto en mente o una posición abierta? Escribime.',
    copy: 'Copiar email',
    copied: 'Email copiado',
    name: 'Nombre',
    email: 'Email',
    message: 'Mensaje',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    success: 'Mensaje enviado. ¡Gracias!',
    error: 'No se pudo enviar. Escribime directo por email.',
  },
  cvUrl: '/Gianluca_Bredice_Vivarelli-CV.pdf',
};

const en: typeof es = {
  nav: {
    experience: 'Experience',
    projects: 'Projects',
    stack: 'Stack',
    contact: 'Contact',
    switchLang: 'Cambiar a español',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },
  hero: {
    location: 'La Plata, Argentina',
    role: 'Full Stack Developer',
    lines: ['Mobile &', 'Frontend'],
    intro:
      'I build apps and web products with React Native, React and TypeScript.',
    cta: 'See projects',
    cv: 'Download CV',
    scroll: 'Scroll',
  },
  manifesto:
    '3+ years building *mobile* apps and *web* products. My recent experience is in *fintech* and *crypto,* covering the full cycle: development, CI/CD and *production.*',
  experience: {
    title: 'Experience',
    items: [
      {
        role: 'Mobile & Frontend Developer',
        company: 'Koibanx',
        period: 'Sep 2025 — Present',
        points: [
          'Frontend since September 2025, and mobile as well since January 2026.',
          'Built and maintain KOIN by BMSC, a crypto wallet in React Native and Expo, published on the App Store and Google Play.',
          'Built Koipay Digital Exchange, a web dashboard for token investments, with React, TypeScript, Vite, TanStack Router and TanStack Query.',
          'Authentication flows (TOTP/OTP), session handling, protected routes and REST API integration.',
          'Over-the-air updates with expo-updates and error monitoring with Sentry.',
          'Automated Android/iOS builds, and web deployments through GitLab pipelines and Docker.',
        ],
        contributions:
          'Also contributed to other company projects, such as ATC and Última Milla.',
      },
      {
        role: 'Fullstack Developer',
        company: 'Freelance',
        period: 'May 2023 — Sep 2025',
        points: [
          'Custom projects end to end: business rules, data modeling, development, deployment and production maintenance.',
        ],
        contributions: '',
      },
      {
        role: 'Web Developer',
        company: 'Azul Marino',
        period: 'May 2023 — Dec 2024',
        points: [
          'Web applications and pages from Figma designs, working alongside the design team, with JavaScript, TypeScript, React.js and Node.js.',
          'SQL (MySQL, PostgreSQL) and NoSQL (MongoDB) databases, deployed to virtual servers (DigitalOcean, AWS).',
        ],
        contributions: '',
      },
    ],
  },
  projects: {
    title: 'Projects',
    visit: 'Visit',
    archive: 'Archive',
    items: [
      {
        name: 'KOIN by BMSC',
        kind: 'Crypto wallet · Koibanx',
        year: '2026',
        description:
          'Mobile app in React Native and Expo, published on the App Store and Google Play.',
        links: [
          {
            label: 'Google Play',
            url: 'https://play.google.com/store/apps/details?id=com.bmsc.koin',
          },
          {
            label: 'App Store',
            url: 'https://apps.apple.com/bo/app/koin-by-bmsc/id6761129192',
          },
        ],
      },
      {
        name: 'Koipay Digital Exchange',
        kind: 'Web dashboard · Koibanx',
        year: '2026',
        description:
          'Dashboard for token investments, built with React, TypeScript and TanStack.',
        links: [],
      },
      {
        name: 'Punto Fresco',
        kind: 'Admin dashboard',
        year: '2026',
        description:
          'Sales and expense tracking for a retail business, with daily and monthly balances.',
        links: [],
      },
      {
        name: 'PulveSys',
        kind: 'SaaS for agronomy',
        year: '2025',
        description: 'Spraying order management.',
        links: [],
      },
      {
        name: '¿Cuándo llega mi micro?',
        kind: 'Telegram bot',
        year: '2025',
        description:
          'Personalized notifications about upcoming bus arrivals at selected stops.',
        links: [{ label: '', url: 'https://t.me/MicroArribosBot' }],
      },
      {
        name: 'MB Peluquería',
        kind: 'Booking system',
        year: '2023',
        description: 'Appointment booking for a hair salon.',
        links: [{ label: '', url: 'https://mbpeluqueria.vercel.app' }],
      },
    ],
  },
  stack: { title: 'Stack' },
  education: {
    title: 'Education',
    certificate: 'Certificate',
    items: [
      {
        name: 'B.Sc. in Information Systems Engineering',
        place: 'UTN, La Plata Regional Faculty',
        period: '2025 — Present',
        url: '',
      },
      {
        name: 'Backend Development and APIs',
        place: 'FreeCodeCamp',
        period: '2024',
        url: es.education.items[1].url,
      },
      {
        name: 'Application Development, up to React Native',
        place: 'Coderhouse',
        period: '2022 — 2023',
        url: es.education.items[2].url,
      },
    ],
    languages: 'Spanish native · English technical proficiency',
  },
  contact: {
    title: "Let's talk",
    subtitle: 'Have a product in mind or an open position? Write to me.',
    copy: 'Copy email',
    copied: 'Email copied',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    success: 'Message sent. Thank you!',
    error: 'Could not send it. Please email me directly.',
  },
  cvUrl: '/Gianluca_Bredice_Vivarelli-CV_English.pdf',
};

export const CONTENT = { es, en };
export type Content = typeof es;

export const ARCHIVE = [
  {
    name: 'Luz Verde Chillar',
    year: '2025',
    url: 'https://luzverdechillar.vercel.app',
  },
  {
    name: 'Dolar BNA API',
    year: '2024',
    url: 'https://dolar-bna-api.vercel.app',
  },
  { name: 'Megallón', year: '2024', url: 'https://megallon.vercel.app' },
  { name: 'SG Pharma', year: '2023', url: 'https://sgmedicinas.com' },
  { name: 'Iluminarte', year: '2023', url: 'https://iluminarte.vercel.app' },
  { name: 'Casatomada', year: '2022', url: 'https://casatomada.netlify.app' },
];

export const STACK = [
  [
    'TypeScript',
    'JavaScript',
    'React.js',
    'Next.js',
    'Vite',
    'TanStack Router',
    'TanStack Query',
    'Zustand',
    'TailwindCSS',
  ],
  ['React Native', 'Expo', 'Expo Router', 'Jest', 'Figma', 'Sentry'],
  [
    'Node.js',
    'Express.js',
    'NestJS',
    'Prisma',
    'PostgreSQL',
    'MySQL',
    'MongoDB',
    'Firebase',
  ],
  [
    'Git',
    'GitHub',
    'GitLab CI/CD',
    'Docker',
    'NGINX',
    'Linux',
    'Railway',
    'DigitalOcean',
    'AWS',
  ],
];

export const EMAIL = 'bredicegian@gmail.com';

export const SOCIAL = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/gianluca-bredice-vivarelli/',
  },
  { name: 'GitHub', url: 'https://github.com/bredigian' },
  { name: 'Instagram', url: 'https://instagram.com/gianlucabredice.dev' },
];
