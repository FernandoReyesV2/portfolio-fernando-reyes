import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import {
  SiDjango,
  SiFastapi,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import {
  LuBookText,
  LuCable,
  LuCode,
  LuDatabase,
  LuLanguages,
  LuLaptop,
  LuMonitor,
  LuNetwork,
  LuSettings,
  LuWorkflow,
  LuWrench,
} from 'react-icons/lu';
import ChapterNav from '../components/ChapterNav';
import SkillCarousel from '../components/SkillCarousel';
import TypewriterText from '../components/TypewriterText';
import { useLanguage } from '../context/LanguageContext';
// import SpiderLilyBackground from '../components/SpiderLilyBackground';

const skillIconRules: Array<[RegExp, IconType]> = [
  [/react/i, SiReact],
  [/typescript/i, SiTypescript],
  [/javascript/i, SiJavascript],
  [/tailwind/i, SiTailwindcss],
  [/html/i, SiHtml5],
  [/responsive/i, LuLaptop],
  [/node\.js/i, SiNodedotjs],
  [/python/i, SiPython],
  [/django/i, SiDjango],
  [/fastapi/i, SiFastapi],
  [/jwt|oauth/i, SiJsonwebtokens],
  [/mysql/i, SiMysql],
  [/mongodb/i, SiMongodb],
  [/sqlite/i, SiSqlite],
  [/postman/i, SiPostman],
  [/git|github/i, SiGithub],
  [/vs code/i, LuCode],
  [/automat|automation/i, LuWorkflow],
  [/documentaci|documentation/i, LuBookText],
  [/idioma|language|espa|spanish|ingl|english/i, LuLanguages],
  [/windows/i, LuMonitor],
  [/mantenim|maintenance/i, LuSettings],
  [/soporte|support/i, LuWrench],
  [/redes|network/i, LuCable],
  [/sql/i, LuDatabase],
  [/api|rest/i, LuNetwork],
];

function SkillIconRibbon({ skills }: { skills: string[] }) {
  const ribbonRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScrollLeft: number } | null>(null);
  const [scrollHints, setScrollHints] = useState({ left: false, right: false });

  useEffect(() => {
    const ribbon = ribbonRef.current;
    if (!ribbon) return;

    const updateScrollHints = () => {
      setScrollHints({
        left: ribbon.scrollLeft > 1,
        right: ribbon.scrollLeft + ribbon.clientWidth < ribbon.scrollWidth - 1,
      });
    };

    updateScrollHints();
    ribbon.addEventListener('scroll', updateScrollHints, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollHints);
    resizeObserver.observe(ribbon);
    return () => {
      ribbon.removeEventListener('scroll', updateScrollHints);
      resizeObserver.disconnect();
    };
  }, [skills]);

  return (
    <div role="group" aria-label="Tecnologías y habilidades" className="relative w-[65vw] self-center py-2">
      <span aria-hidden="true" className={`pointer-events-none absolute -left-6 top-1/2 z-10 -translate-y-1/2 text-olive/45 transition-opacity duration-200 ${scrollHints.left ? 'opacity-100' : 'opacity-0'}`}>
        <FiChevronLeft size={18} />
      </span>
      <div
        ref={ribbonRef}
        onPointerDown={(event) => {
          if (event.pointerType !== 'mouse' || event.button !== 0) return;
          const ribbon = ribbonRef.current;
          if (!ribbon) return;
          dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startScrollLeft: ribbon.scrollLeft };
          ribbon.setPointerCapture(event.pointerId);
          ribbon.style.scrollBehavior = 'auto';
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          const ribbon = ribbonRef.current;
          if (!drag || !ribbon || drag.pointerId !== event.pointerId) return;
          ribbon.scrollLeft = drag.startScrollLeft - (event.clientX - drag.startX);
        }}
        onPointerUp={(event) => {
          if (dragRef.current?.pointerId !== event.pointerId) return;
          dragRef.current = null;
          const ribbon = ribbonRef.current;
          if (!ribbon) return;
          ribbon.style.scrollBehavior = '';
          if (ribbon.hasPointerCapture(event.pointerId)) ribbon.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={(event) => {
          if (dragRef.current?.pointerId !== event.pointerId) return;
          dragRef.current = null;
          const ribbon = ribbonRef.current;
          if (!ribbon) return;
          ribbon.style.scrollBehavior = '';
          if (ribbon.hasPointerCapture(event.pointerId)) ribbon.releasePointerCapture(event.pointerId);
        }}
        className="flex cursor-grab select-none items-center md:gap-7 gap-1 overflow-x-auto active:cursor-grabbing"
      >
        {skills.map((skill, index) => {
          const Icon = skillIconRules.find(([pattern]) => pattern.test(skill))?.[1] ?? LuCode;
          return (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 1.25 + index * 0.02, ease: 'easeOut' }}
              className="flex w-20 shrink-0 flex-col items-center gap-1.5 text-center"
              title={skill}
            >
              <Icon aria-hidden="true" className="h-6 w-6 text-olive md:h-10 md:w-10" />
              <span className="line-clamp-2 md:text-[14px] text-[10px] leading-tight text-olive/80">{skill}</span>
            </motion.div>
          );
        })}
      </div>
      <span aria-hidden="true" className={`pointer-events-none absolute -right-6 top-1/2 z-10 -translate-y-1/2 text-olive/45 transition-opacity duration-200 ${scrollHints.right ? 'opacity-100' : 'opacity-0'}`}>
        <FiChevronRight size={18} />
      </span>
    </div>
  );
}

export default function Skills() {
  const { language, t } = useLanguage();

  const cameras = language === 'es' ? 'Optimizador de Cámaras' : 'Camera Optimizer';
  const tracker = language === 'es' ? 'Tracker de Entrenamiento' : 'Training Tracker';
  const arcsa = language === 'es' ? 'Automatización ARCSA' : 'ARCSA Automation';
  const bot = 'MuditosBot';

  const skillCategories = [
    {
      category: 'FRONTEND DEVELOPMENT',
      summary: language === 'es'
        ? 'Interfaces responsive que consumen APIs REST.'
        : 'Responsive interfaces that consume REST APIs.',
      usedIn: [cameras, tracker, arcsa],
      // learning: '',
      skills: [
        'React',
        'TypeScript',
        'JavaScript (ES6+)',
        'Tailwind CSS',
        'HTML5 & CSS3',
        'Responsive Design',
        language === 'es' ? 'Consumo de APIs REST' : 'REST API Consumption',
      ],
    },
    {
      category: 'BACKEND & DATABASES',
      summary: language === 'es'
        ? 'APIs REST con autenticación y bases de datos.'
        : 'REST APIs with authentication and databases.',
      usedIn: [cameras, tracker, bot],
      // learning: '',
      skills: ['Node.js', 'Python', 'Django', 'FastAPI', 'APIs REST', 'JWT & OAuth', 'MySQL', 'MongoDB', 'SQLite'],
    },
    {
      category: language === 'es' ? 'SISTEMAS & SOPORTE TI' : 'IT SUPPORT & SYSTEMS',
      summary: language === 'es'
        ? 'Soporte a usuarios y mantenimiento de equipos.'
        : 'User support and computer maintenance.',
      // learning: '',
      skills: [
        language === 'es' ? 'Soporte Técnico Nivel 1' : 'Level 1 Technical Support',
        language === 'es' ? 'Mantenimiento Preventivo/Correctivo' : 'Preventive/Corrective Maintenance',
        'Windows 10/11',
        language === 'es' ? 'Redes Básicas' : 'Basic Networking',
        language === 'es' ? 'Consultas SQL' : 'SQL Queries',
      ],
    },
    {
      category: language === 'es' ? 'HERRAMIENTAS & FLUJO' : 'TOOLS & WORKFLOW',
      summary: language === 'es'
        ? 'Control de versiones, pruebas de API y documentación.'
        : 'Version control, API testing and documentation.',
      usedIn: [cameras, tracker, bot],
      // learning: '',
      skills: [
        'Git & GitHub',
        'Postman',
        'VS Code',
        language === 'es' ? 'Automatización de Procesos' : 'Process Automation',
        language === 'es' ? 'Documentación Técnica' : 'Technical Documentation',
      ],
    },
    {
      category: language === 'es' ? 'IDIOMAS' : 'LANGUAGES',
      skills: [
        language === 'es' ? 'Español — Nativo' : 'Spanish — Native',
        language === 'es'
          ? 'Inglés — B1 (Lectura técnica y conversación fluida)'
          : 'English — B1 (Technical reading & conversational)',
      ],
    },
  ];

  return (
    <section id="skills" className="relative min-h-dvh bg-light text-olive flex flex-col justify-start items-center px-4 pt-10 md:pt-20 pb-24 overflow-hidden font-sans">
      
      {/* Pestañas laterales de navegación */}
      <ChapterNav prevPath="/projects" nextPath="/experience" />

      {/* CAPA DE TEXTURA DE GRANO */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.30] grayscale contrast-125"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 500 500' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* EFECTO DE VIÑETA */}
      <div 
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 30%, rgba(0, 0, 0, 0.10) 100%)'
        }}
      />

      {/* MARCAS DE AGUA LYCORIS RADIATA */}
      {/* <SpiderLilyBackground /> */}

      {/* CONTENIDO PRINCIPAL */}
      <div key={language} className="relative z-10 min-h-[calc(100dvh-10rem)] w-full">
        
        {/* Header de Sección */}
        <div className="text-center">
          <span className="text-sm font-mono tracking-widest uppercase opacity-70 block mb-2">
            <TypewriterText 
              text={`— ${t('section')} II —`} 
              speed={0.03} 
              delay={0.2} 
              showCursor={false} 
            />
          </span>
          <h2 className="text-3xl md:text-6xl font-bold tracking-tight text-olive italic">
            <TypewriterText 
              text={t('titleSkills')} 
              speed={0.035} 
              delay={0.7} 
              showCursor={false} 
            />
          </h2>
        </div>

        <div className="mt-4 md:mt-20 flex flex-col items-end md:gap-20 gap-0">
          <SkillIconRibbon skills={[...new Set(skillCategories.flatMap((group) => group.skills))]} />
          <SkillCarousel categories={skillCategories} />
        </div>

      </div>
    </section>
  );
}
