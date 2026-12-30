import { useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import {
  SiReact,
  SiPython,
  SiTypescript,
  SiTailwindcss,
  SiFastapi,
  SiNodedotjs,
} from 'react-icons/si';
import { LuScanEye, LuNetwork } from 'react-icons/lu';

// Mapeo con componentes de react-icons oficiales
const TECH_ICONS: Record<string, { label: string; icon: ReactNode }> = {
  react: {
    label: 'React',
    icon: <SiReact className="w-8 h-8 md:w-14 md:h-14" />,
  },
  python: {
    label: 'Python',
    icon: <SiPython className="w-8 h-8 md:w-14 md:h-14" />,
  },
  typescript: {
    label: 'TypeScript',
    icon: <SiTypescript className="w-8 h-8 md:w-14 md:h-14" />,
  },
  tailwind: {
    label: 'Tailwind CSS',
    icon: <SiTailwindcss className="w-8 h-8 md:w-14 md:h-14" />,
  },
  fastapi: {
    label: 'FastAPI',
    icon: <SiFastapi className="w-8 h-8 md:w-14 md:h-14" />,
  },
  nodejs: {
    label: 'Node.js',
    icon: <SiNodedotjs className="w-8 h-8 md:w-14 md:h-14" />,
  },
  yolo: {
    label: 'YOLO',
    icon: <LuScanEye className="w-8 h-8 md:w-14 md:h-14 stroke-[1.5]" />,
  },
  api: {
    label: 'REST API',
    icon: <LuNetwork className="w-8 h-8 md:w-14 md:h-14 stroke-[1.5]" />,
  },
};

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  images: string[];
  techStack?: string[];
  initialIndex?: number;
}

export default function ProjectModal({
  isOpen,
  onClose,
  images,
  techStack = [],
  initialIndex = 0,
}: ProjectModalProps) {
  const touchStartX = useRef<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [prevInitialIndex, setPrevInitialIndex] = useState(initialIndex);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  // Sincronización idiomática durante el render (elimina react-hooks/set-state-in-effect)
  if (isOpen !== prevIsOpen || initialIndex !== prevInitialIndex) {
    setPrevIsOpen(isOpen);
    setPrevInitialIndex(initialIndex);
    if (isOpen) {
      setCurrentIndex(initialIndex);
    }
  }

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Manejo de teclado con dependencias completas y funciones memorizadas
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleNext, handlePrev, onClose]);

  return (
    <AnimatePresence>
      {isOpen && images.length > 0 && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 md:p-8">
          {/* Fondo oscuro traslúcido */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-light/15 backdrop-blur-md"
          />

          {/* Botón de cierre (✕) */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            title="Cerrar modal"
            className="group fixed top-6 right-6 z-50 isolate flex h-7 w-14 items-center justify-center overflow-hidden rounded-2xl border border-light/20 bg-dark/35 font-mono text-2xl text-light shadow-[0_8px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 rounded-2xl bg-gradient-to-br from-light/10 via-transparent to-olive/10 transition-colors duration-300 group-hover:from-light/15 group-hover:to-olive/20" />
            <span aria-hidden="true" className="relative z-10 text-light">×</span>
          </button>

          {/* Área principal del visor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center max-w-6xl w-full"
          >
            
            {techStack.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="flex items-center justify-center gap-6 md:gap-8 mb-6 select-none"
              >
                {techStack.map((techKey) => {
                  const tech = TECH_ICONS[techKey.toLowerCase()];
                  if (!tech) return null;

                  return (
                    <div
                      key={techKey}
                      className="flex flex-col items-center justify-center text-olive/70 hover:text-rose transition-colors group cursor-default"
                    >
                      <div className="transition-transform duration-200 group-hover:scale-110 flex items-center justify-center">
                        {tech.icon}
                      </div>
                      <span className="text-[10px] md:text-xs font-mono tracking-wider mt-2 opacity-75 group-hover:opacity-100 transition-opacity">
                        {tech.label}
                      </span>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* Contenedor de la imagen y flechas */}
            <div
              className="relative w-full flex items-center justify-center"
              onTouchStart={(event) => {
                touchStartX.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                if (touchStartX.current === null) return;
                const deltaX = event.changedTouches[0].clientX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(deltaX) < 45) return;
                if (deltaX > 0) handlePrev();
                else handleNext();
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={images[currentIndex]}
                  alt={`Captura ${currentIndex + 1}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="max-h-[70vh] w-auto max-w-full object-contain select-none rounded-lg shadow-2xl"
                />
              </AnimatePresence>

            </div>

            {/* Paginación */}
            {images.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Ir a imagen ${idx + 1}`}
                      className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                        idx === currentIndex
                          ? 'w-6 bg-olive/70'
                          : 'w-2 bg-olive/50 hover:bg-olive/60'
                      }`}
                    />
                  ))}
              </div>
            )}
          </motion.div>

          {images.length > 1 && (
            <nav
              aria-label="Navegación de imágenes"
              className="absolute bottom-5 left-1/2 z-20 isolate flex h-16 w-48 -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-light/20 bg-dark/35 px-3 shadow-[0_8px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 rounded-full bg-gradient-to-br from-light/10 via-transparent to-olive/10"
              />
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Imagen anterior"
                title="Imagen anterior"
                className="group relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-light/90 transition-all duration-300 hover:bg-olive/25 hover:text-light active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light"
              >
                <FiArrowLeft aria-hidden="true" size={22} className="transition-transform group-hover:-translate-x-0.5" />
              </button>
              <span aria-live="polite" className="relative z-10 min-w-12 text-center font-mono text-xs tracking-widest text-light">
                {currentIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Imagen siguiente"
                title="Imagen siguiente"
                className="group relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-light/90 transition-all duration-300 hover:bg-olive/25 hover:text-light active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light"
              >
                <FiArrowRight aria-hidden="true" size={22} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </nav>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
