import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Game, GameUserData, Language } from '../types';
import { GENRE_LABELS, UI_TEXT, formatNumber } from '../utils/i18n';
import { HeartButton } from './HeartButton';

interface HeroCarouselProps {
  games: Game[];
  lang: Language;
  getGameData: (id: string) => GameUserData;
  onToggleFavorite: (id: string) => void;
  onOpenGame: (id: string) => void;
}

export function HeroCarousel({
  games,
  lang,
  getGameData,
  onToggleFavorite,
  onOpenGame,
}: HeroCarouselProps) {
  const t = UI_TEXT[lang];
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const rafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const getNearestIndex = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let minDistance = Infinity;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const rect = slide.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(center - trackCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    return closestIdx;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const idx = getNearestIndex();
        setActiveIndex((prev) => (prev !== idx ? idx : prev));
      });

      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      settleTimerRef.current = window.setTimeout(() => {
        const idx = getNearestIndex();
        setStatusMessage(t.slideLabel(idx + 1, games.length));
      }, 150);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    };
  }, [games.length, t]);

  const scrollToSlide = (targetIndex: number) => {
    const bounded = (targetIndex + games.length) % games.length;
    const track = trackRef.current;
    const slide = slideRefs.current[bounded];
    if (!track || !slide) return;

    const trackRect = track.getBoundingClientRect();
    const slideRect = slide.getBoundingClientRect();
    const delta = slideRect.left + slideRect.width / 2 - (trackRect.left + trackRect.width / 2);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: delta,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    setActiveIndex(bounded);
  };

  if (games.length === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t.carouselLabel}
      className="relative"
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
          {t.featuredSection}
        </h2>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label={lang === 'fa' ? 'اسلاید قبلی' : 'Previous slide'}
            className="w-7 h-7 rounded-full border border-zinc-200 dark:border-slate-800 bg-white dark:bg-[#131926] flex items-center justify-center text-zinc-600 dark:text-slate-300 hover:bg-zinc-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
          >
            {lang === 'fa' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label={lang === 'fa' ? 'اسلاید بعدی' : 'Next slide'}
            className="w-7 h-7 rounded-full border border-zinc-200 dark:border-slate-800 bg-white dark:bg-[#131926] flex items-center justify-center text-zinc-600 dark:text-slate-300 hover:bg-zinc-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
          >
            {lang === 'fa' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Horizontal snap track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label={t.carouselLabel}
        className="carousel-track gap-3 pb-1"
      >
        {games.map((game, idx) => {
          const userData = getGameData(game.id);
          const title = lang === 'fa' ? game.titleFa : game.titleEn;
          const tagline = lang === 'fa' ? game.heroTaglineFa : game.heroTaglineEn;
          const genreLabel = GENRE_LABELS[game.genre][lang];

          return (
            <div
              key={game.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={t.slideLabel(idx + 1, games.length)}
              className="flex-[0_0_92%] snap-center"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenGame(game.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenGame(game.id);
                  }
                }}
                className="game-card-press relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-900 shadow-soft dark:shadow-soft-dark cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
              >
                <img
                  src={game.cover}
                  alt={title}
                  className="h-full w-full object-cover object-center transition-transform duration-500"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

                {/* Top row: Genre + Favorite */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white border border-white/15">
                    {genreLabel} • {formatNumber(game.releaseYear, lang)}
                  </span>

                  <HeartButton
                    active={userData.favorite}
                    onToggle={() => onToggleFavorite(game.id)}
                    ariaLabel={userData.favorite ? t.favoriteRemove : t.favoriteAdd}
                    size="sm"
                    className="bg-black/35 backdrop-blur-md hover:bg-black/50 text-white"
                  />
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-3.5 inset-x-3.5 text-white">
                  <h3 className="text-base font-bold leading-snug line-clamp-1">{title}</h3>
                  {tagline && (
                    <p className="mt-0.5 text-xs text-zinc-200/90 line-clamp-1">{tagline}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Polite status region */}
      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>

      {/* Accessible pagination dots */}
      <div className="mt-2.5 flex items-center justify-center gap-1.5" role="navigation" aria-label={t.carouselLabel}>
        {games.map((game, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={t.goToSlide(idx + 1)}
              aria-current={isCurrent ? 'true' : undefined}
              className="group flex items-center justify-center min-w-[24px] min-h-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-full"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'w-6 bg-zinc-900 dark:bg-white'
                    : 'w-1.5 bg-zinc-300 dark:bg-slate-700 group-hover:bg-zinc-400 dark:group-hover:bg-slate-500'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
