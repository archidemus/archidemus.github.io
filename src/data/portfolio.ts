export const profile = {
  name: "Ignacio Norambuena",
  role: "CTO y cofundador de Zentia",
  email: "ignacio@archidemus.me",
  linkedin: "https://www.linkedin.com/in/inorambuenaa",
  github: "https://github.com/archidemus",
  zentia: "https://zentialab.cl/es/",
} as const;

type Experience = {
  company: string;
  period: string;
  current?: boolean;
  role: string;
  contribution: string;
  project?: {
    context: string;
    source: string;
    url: string;
  };
};

export const experience: readonly Experience[] = [
  {
    company: "Zentia",
    period: "Feb 2026 — presente",
    current: true,
    role: "CTO y cofundador",
    contribution:
      "Defino la arquitectura del sistema de monitoreo, desde el firmware de los sensores hasta la plataforma de operaciones.",
  },
  {
    company: "CPS Ingeniería",
    period: "Actualidad",
    current: true,
    role: "Automatización de procesos",
    contribution: "Lidero la automatización de licitaciones y cotizaciones.",
    project: {
      context: "El cotizador calcula el costo de cada tablero eléctrico según su diseño.",
      source: "Conocer CPS",
      url: "https://www.cpsingenieria.cl/",
    },
  },
  {
    company: "Cumpl.io",
    period: "Abr 2025 — feb 2026",
    role: "Chief Product Officer",
    contribution:
      "Dirigí el desarrollo del producto y trabajé con Start-Up Chile y FitPyme en su financiamiento.",
  },
  {
    company: "Unholster",
    period: "Jul 2020 — feb 2025",
    role: "Líder técnico de frontend",
    contribution:
      "Lideré el desarrollo de las interfaces de DecideChile para seguir resultados electorales en tiempo real.",
    project: {
      context:
        "En la presidencial de 2021, la plataforma registró más de 4 millones de visitas únicas.",
      source: "Cifras de Unholster",
      url: "https://www.unholster.com/blog/decideperu",
    },
  },
  {
    company: "Penta Financiero",
    period: "Sep 2018 — ago 2019",
    role: "Desarrollador full stack",
    contribution: "Desarrollé interfaces y microservicios para digitalizar servicios financieros.",
  },
  {
    company: "Proyectos independientes",
    period: "2014 — 2018",
    role: "Desarrollador de software",
    contribution:
      "Colaboré en la aplicación Mi Salcobrand y optimicé el sistema de informes de Fundación Ciudades.",
  },
];
