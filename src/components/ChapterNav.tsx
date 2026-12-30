import { FiArrowLeft, FiArrowRight, FiHome } from 'react-icons/fi';
import { usePageTransition } from '../context/PageTransitionContext';

interface ChapterNavProps {
  prevPath?: string;
  nextPath?: string;
}

export default function ChapterNav({ prevPath, nextPath }: ChapterNavProps) {
  const { navigateToChapter } = usePageTransition();

  const buttonStyle =
    'group relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-light/90 ' +
    'transition-all duration-300 hover:bg-olive/25 hover:text-light active:scale-95 ' +
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light';

  return (
    <nav
      aria-label="Navegación entre páginas"
      className="fixed bottom-5 left-1/2 z-50 isolate flex h-16 w-48 -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-light/20 bg-dark/35 px-3 shadow-[0_8px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-full bg-gradient-to-br from-light/10 via-transparent to-olive/10"
      />
      {prevPath && (
        <button
          type="button"
          onClick={() => navigateToChapter(prevPath, 'backward')}
          aria-label="Página anterior"
          title="Página anterior"
          className={buttonStyle}
        >
          <FiArrowLeft aria-hidden="true" size={22} className="transition-transform group-hover:-translate-x-0.5" />
        </button>
      )}

      <button
        type="button"
        onClick={() => navigateToChapter('/', 'backward')}
        aria-label="Volver al inicio"
        title="Volver al inicio"
        className={buttonStyle}
      >
        <FiHome aria-hidden="true" size={21} />
      </button>

      {nextPath && (
        <button
          type="button"
          onClick={() => navigateToChapter(nextPath, 'forward')}
          aria-label="Página siguiente"
          title="Página siguiente"
          className={buttonStyle}
        >
          <FiArrowRight aria-hidden="true" size={22} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      )}
    </nav>
  );
}
