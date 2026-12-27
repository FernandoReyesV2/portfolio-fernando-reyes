import { createContext, useContext, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export type Direction = 'forward' | 'backward';

interface PageTransitionContextType {
  navigateToChapter: (to: string, direction: Direction) => void;
}

const PageTransitionContext = createContext<PageTransitionContextType | undefined>(undefined);

// Tipado explícito con Variants y 'as const' en las curvas Bézier
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<Direction>('forward');
  const [targetPath, setTargetPath] = useState<string | null>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const hasNavigated = useRef(false);
  const animation = useMemo(
    () => ({
      x: direction === 'forward'
        ? [viewportWidth, 0, -viewportWidth]
        : [-viewportWidth, 0, viewportWidth],
    }),
    [direction, viewportWidth],
  );

  const navigateToChapter = (to: string, dir: Direction) => {
    if (isTransitioning || to === location.pathname) return;

    setDirection(dir);
    setTargetPath(to);
    setViewportWidth(window.innerWidth);
    hasNavigated.current = false;
    setIsTransitioning(true);
  };

  return (
    <PageTransitionContext.Provider value={{ navigateToChapter }}>
      {children}

      {isTransitioning && (
          <motion.div
            key="blur-page-turn"
            initial={{ x: direction === 'forward' ? viewportWidth : -viewportWidth }}
            animate={animation}
            transition={{ duration: 0.9, ease: 'linear', times: [0, 0.5, 1] }}
            onUpdate={({ x }) => {
              if (typeof x !== 'number') return;

              const crossedCenter = direction === 'forward' ? x <= 0 : x >= 0;
              if (crossedCenter && !hasNavigated.current && targetPath) {
                hasNavigated.current = true;
                navigate(targetPath);
                window.scrollTo(0, 0);
              }
            }}
            onAnimationComplete={() => {
              setIsTransitioning(false);
              setTargetPath(null);
            }}
            className="pointer-events-none fixed inset-0 z-9999 border-y border-white/45 bg-light/5 shadow-[0_0_48px_rgba(255,255,255,0.2),inset_0_1px_1px_rgba(255,255,255,0.6)] backdrop-blur-sm"
            style={{
              willChange: 'transform',
            }}
          />
        )}
    </PageTransitionContext.Provider>
  );
}

export function usePageTransition() {
  const context = useContext(PageTransitionContext);
  if (!context) {
    throw new Error('usePageTransition debe usarse dentro de un PageTransitionProvider');
  }
  return context;
}
