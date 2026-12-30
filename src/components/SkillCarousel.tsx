import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export interface SkillCategory {
  category: string;
  skills: string[];
  summary?: string;
  usedIn?: string[];
  learning?: string;
}

interface SkillCarouselProps {
  categories: SkillCategory[];
}

export default function SkillCarousel({ categories }: SkillCarouselProps) {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScrollLeft: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isWide, setIsWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  // Pair categories on wide screens; keep one category per slide on smaller screens.
  const slides: SkillCategory[][] = isWide
    ? Array.from({ length: Math.ceil(categories.length / 2) }, (_, index) => categories.slice(index * 2, index * 2 + 2))
    : categories.map((category) => [category]);

  // Keep the reveal sequence aligned with the number of visible slides.
  const cardRevealStart = 1.6;
  const cardRevealStagger = 0.1;
  const cardRevealDuration = 0.38;
  const paginationRevealStart = cardRevealStart + Math.max(0, slides.length - 1) * cardRevealStagger + cardRevealDuration + 0.05;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const updateLayout = () => {
      // Start from the first slide when the responsive grouping changes.
      setIsWide(mediaQuery.matches);
      setActiveIndex(0);
      if (trackRef.current) trackRef.current.scrollLeft = 0;
    };
    mediaQuery.addEventListener('change', updateLayout);
    return () => mediaQuery.removeEventListener('change', updateLayout);
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>('[data-skill-card]');
    const card = cards[index];
    if (!card) return;
    setActiveIndex(index);
    // Center the selected card in the visible carousel area.
    const centeredLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({ left: centeredLeft, behavior: 'smooth' });
  };

  const move = (direction: -1 | 1) => {
    goTo(Math.max(0, Math.min(slides.length - 1, activeIndex + direction)));
  };

  const syncActiveIndex = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>('[data-skill-card]');
    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    const closestIndex = Array.from(cards).reduce((nearestIndex, card, index) => {
      const nearest = cards[nearestIndex];
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const nearestCenter = nearest.offsetLeft + nearest.offsetWidth / 2;
      return Math.abs(cardCenter - viewportCenter) < Math.abs(nearestCenter - viewportCenter)
        ? index
        : nearestIndex;
    }, 0);
    setActiveIndex(closestIndex);
  };

  return (
    <div className="relative -mx-4 w-screen self-end">
      {/* Mouse dragging lets users move the track without the navigation controls. */}
      <div
        ref={trackRef}
        aria-label="Categorías de habilidades"
        onScroll={syncActiveIndex}
        onPointerDown={(event) => {
          if (event.pointerType !== 'mouse' || event.button !== 0) return;
          const track = trackRef.current;
          if (!track) return;
          dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startScrollLeft: track.scrollLeft };
          track.setPointerCapture(event.pointerId);
          track.style.scrollBehavior = 'auto';
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          const track = trackRef.current;
          if (!drag || !track || drag.pointerId !== event.pointerId) return;
          track.scrollLeft = drag.startScrollLeft - (event.clientX - drag.startX);
        }}
        onPointerUp={(event) => {
          if (dragRef.current?.pointerId !== event.pointerId) return;
          const track = trackRef.current;
          dragRef.current = null;
          if (!track) return;
          track.style.scrollBehavior = '';
          if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={(event) => {
          if (dragRef.current?.pointerId !== event.pointerId) return;
          dragRef.current = null;
          const track = trackRef.current;
          if (!track) return;
          track.style.scrollBehavior = '';
          if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
        }}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth select-none px-[17.5vw] pb-10 pt-6 -mt-4 cursor-grab active:cursor-grabbing md:px-[calc(50vw_-_min(27.5vw,_53.335vh))]"
      >
        {/* Slides enter after the icon ribbon, with a short stagger between cards. */}
        {slides.map((slide, index) => (
          <motion.article
            key={slide.map((group) => group.category).join('-')}
            data-skill-card
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: cardRevealDuration, delay: cardRevealStart + index * cardRevealStagger, ease: 'easeOut' }}
            className="group relative isolate flex h-auto w-[65vw] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-light/20 bg-dark/35 p-7 text-light shadow-[0_8px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl [@media(min-height:800px)]:min-h-[40vh] md:w-[50vw] md:max-w-[min(60vw,106.67vh)] md:p-10"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-light/10 via-transparent to-olive/10" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border border-light/15 transition-transform duration-700 group-hover:scale-110" />
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-xs tracking-[0.25em] text-light/60">{String(index * (isWide ? 2 : 1) + 1).padStart(2, '0')}</span>
              <span className="font-mono text-[10px] tracking-widest text-light/50">
                SKILLS / {String(index * (isWide ? 2 : 1) + 1).padStart(2, '0')}
                {slide.length > 1 && `–${String(index * 2 + slide.length).padStart(2, '0')}`}
              </span>
            </div>
            <div className={`grid grow ${isWide ? 'grid-cols-2 gap-8' : 'grid-cols-1'}`}>
              {slide.map((group, groupIndex) => (
                <section key={group.category} className={`flex min-w-0 flex-col ${isWide && groupIndex === 1 ? 'border-l border-light/15 pl-5 md:pl-8' : ''}`}>
                  <h3 className={`mb-2 max-w-xl pt-2 font-mono text-xs font-bold tracking-widest text-light sm:text-sm md:mb-5 md:pt-6 md:text-base ${isWide ? 'lg:text-base xl:text-lg' : 'lg:text-xl'}`}>
                    [ {group.category} ]
                  </h3>
                  {group.summary && (
                    <p className="mb-3 hidden text-xs leading-relaxed text-olive/70 lg:block lg:text-sm">{group.summary}</p>
                  )}
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-0 md:gap-y-2">
                    {group.skills.map((skill, itemIdx) => (
                      <li key={`${group.category}-${itemIdx}`} className={`flex min-w-0 items-start text-xs text-olive sm:text-sm md:text-base ${isWide ? 'lg:text-base xl:text-lg' : 'lg:text-xl'}`}>
                        <span className="mr-1 shrink-0 font-mono text-sm opacity-70 sm:mr-2 sm:text-base md:mr-3 md:text-lg">•</span>
                        <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{skill}</span>
                      </li>
                    ))}
                  </ul>
                  {(Boolean(group.usedIn?.length) || group.learning) && (
                    <div className="mt-auto pt-3">
                      <div className="space-y-1 border-t border-olive/15 pt-3 font-mono text-[10px] text-light/55 md:text-xs">
                        {Boolean(group.usedIn?.length) && (
                          <p>{t('usedIn')}: {group.usedIn?.join(' · ')}</p>
                        )}
                        {group.learning && (
                          <p>{t('learning')}: {group.learning}</p>
                        )}
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
      <div className="hidden">
        <button type="button" onClick={() => move(-1)} aria-label="Categoría anterior" className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-light/20 bg-dark/25 text-light/90 shadow-lg backdrop-blur-[2px] transition hover:bg-olive/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light">
          <FiArrowLeft aria-hidden="true" size={20} />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Siguiente categoría" className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-light/20 bg-dark/25 text-light/90 shadow-lg backdrop-blur-[2px] transition hover:bg-olive/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light">
          <FiArrowRight aria-hidden="true" size={20} />
        </button>
      </div>
      {/* Progress dots mirror the current slide grouping and reveal last. */}
      <motion.div
        role="group"
        aria-label="Progreso de categorías"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: paginationRevealStart, ease: 'easeOut' }}
        className="mx-auto -mt-4 md:mt-2 flex w-[65vw] items-center justify-center gap-2 md:w-[min(60vw,106.67vh)]"
      >
        {categories.filter((_, categoryIndex) => !isWide || categoryIndex % 2 === 0).map((group, index) => (
          <motion.button
            key={group.category}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Ir a categoría ${index + 1}: ${group.category}`}
            aria-current={activeIndex === index ? 'step' : undefined}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: paginationRevealStart + index * 0.04 }}
            className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
          >
            <span className={`block h-1.5 rounded-full transition-all duration-300 ${activeIndex === index ? 'w-6 bg-olive/70' : 'w-2 bg-olive/50 hover:bg-olive/60'}`} />
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
