import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpLeft, ArrowUpRight, BookOpen, Gamepad2, Search, X } from 'lucide-react';
import type { Game, GameUserData, GenreKey, Language } from '../types';
import { GENRE_LABELS, UI_TEXT, formatNumber } from '../utils/i18n';
import { HeroCarousel } from './HeroCarousel';
import { HeartButton } from './HeartButton';

gsap.registerPlugin(ScrollTrigger);

interface HomeViewProps {
  games: Game[];
  lang: Language;
  getGameData: (id: string) => GameUserData;
  onToggleFavorite: (id: string) => void;
  onOpenGame: (id: string) => void;
}

const GENRES: GenreKey[] = ['all', 'action', 'rpg', 'indie', 'adventure'];

export function HomeView({
  games,
  lang,
  getGameData,
  onToggleFavorite,
  onOpenGame,
}: HomeViewProps) {
  const t = UI_TEXT[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<GenreKey>('all');
  const [editorialOpen, setEditorialOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const featuredGames = useMemo(() => games.filter((g) => g.featured), [games]);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return games.filter((game) => {
      if (selectedGenre !== 'all' && game.genre !== selectedGenre) {
        return false;
      }
      if (!q) return true;
      const hay = [
        game.titleFa,
        game.titleEn,
        game.developerFa,
        game.developerEn,
        GENRE_LABELS[game.genre].fa,
        GENRE_LABELS[game.genre].en,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [games, searchQuery, selectedGenre]);

  const favoriteGames = useMemo(
    () => games.filter((g) => getGameData(g.id).favorite),
    [games, getGameData]
  );

  const isSearching = searchQuery.trim().length > 0;

  // GSAP initial entrance + ScrollTrigger reveals for lower sections
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.gsap-enter', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.gsap-scroll-section').forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 22,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const ArrowIcon = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <div ref={containerRef} className="pb-24">
      {/* Sticky Search Header */}
      <header className="sticky top-0 z-30 bg-[#F7F7F8]/88 dark:bg-[#0B0F17]/88 backdrop-blur-xl border-b border-zinc-200/70 dark:border-slate-800/70 px-4 pt-3.5 pb-3 transition-colors duration-300">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-950">
              <Gamepad2 className="w-4 h-4" />
            </span>
            <h1 className="text-base font-extrabold tracking-tight text-zinc-950 dark:text-white">
              {t.appName}
            </h1>
          </div>
          <span className="text-[11px] font-medium text-zinc-500 dark:text-slate-400">
            {formatNumber(games.length, lang)} {lang === 'fa' ? 'عنوان' : 'titles'}
          </span>
        </div>

        <div className="relative">
          <Search
            className={`w-4 h-4 text-zinc-400 dark:text-slate-500 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              lang === 'fa' ? 'right-3.5' : 'left-3.5'
            }`}
          />
          <input
            id="home-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className={`w-full h-10 rounded-xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-[#131926] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-slate-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/15 dark:focus:ring-white/20 focus:border-zinc-400 dark:focus:border-slate-600 ${
              lang === 'fa' ? 'pr-10 pl-9' : 'pl-10 pr-9'
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t.clearSearch}
              className={`absolute top-1/2 -translate-y-1/2 p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 ${
                lang === 'fa' ? 'left-2.5' : 'right-2.5'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      <div className="px-4 pt-4 space-y-7">
        {/* Live Search Results Mode */}
        {isSearching ? (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-zinc-500 dark:text-slate-400">
                {formatNumber(filteredGames.length, lang)}{' '}
                {lang === 'fa' ? 'نتیجه پیدا شد' : 'results found'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGenre('all');
                }}
                className="text-xs font-medium text-rose-600 hover:underline"
              >
                {t.resetFilters}
              </button>
            </div>

            {filteredGames.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-slate-800 bg-white/60 dark:bg-[#131926]/60 py-12 px-6 text-center">
                <p className="text-sm text-zinc-500 dark:text-slate-400">{t.noResults}</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {filteredGames.map((game) => (
                  <PosterCard
                    key={game.id}
                    game={game}
                    lang={lang}
                    userData={getGameData(game.id)}
                    onToggleFavorite={() => onToggleFavorite(game.id)}
                    onOpen={() => onOpenGame(game.id)}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* 1. Hero Carousel */}
            <div className="gsap-enter">
              <HeroCarousel
                games={featuredGames}
                lang={lang}
                getGameData={getGameData}
                onToggleFavorite={onToggleFavorite}
                onOpenGame={onOpenGame}
              />
            </div>

            {/* 2. Vertical Poster Rail (aspect-[3/4], bottom-right heart, bottom-left score) */}
            <section className="gsap-enter">
              <div className="flex items-center justify-between mb-3 px-1">
                <h2 className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
                  {t.posterRailTitle}
                </h2>
                <span className="text-[11px] font-medium text-zinc-400 dark:text-slate-500">
                  {lang === 'fa' ? 'اسکرول افقی' : 'Swipe'}
                </span>
              </div>

              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 snap-x snap-mandatory">
                {games.slice(0, 6).map((game) => (
                  <div key={game.id} className="w-[148px] shrink-0 snap-start">
                    <PosterCard
                      game={game}
                      lang={lang}
                      userData={getGameData(game.id)}
                      onToggleFavorite={() => onToggleFavorite(game.id)}
                      onOpen={() => onOpenGame(game.id)}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Featured Editorial Card (breaks monotony) */}
            <section className="gsap-scroll-section">
              <article
                role="button"
                tabIndex={0}
                onClick={() => setEditorialOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setEditorialOpen(true);
                  }
                }}
                className="game-card-press group relative overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-slate-800 bg-zinc-950 dark:bg-[#131926] text-white p-5 shadow-soft dark:shadow-soft-dark cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-rose-400">
                    <BookOpen className="w-3.5 h-3.5" />
                    {t.editorialTag}
                  </span>
                  <span className="text-[11px] text-zinc-400">{t.editorialReadTime}</span>
                </div>

                <h3 className="text-[15px] font-bold leading-relaxed text-white">
                  {t.editorialTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300/85 line-clamp-2">
                  {t.editorialSubtitle}
                </p>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-rose-400 transition-colors">
                  <span>{t.editorialReadMore}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </div>
              </article>
            </section>

            {/* 4. Genre Category Filter Chips */}
            <section className="gsap-scroll-section">
              <div className="flex items-center justify-between mb-3 px-1">
                <h2 className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
                  {t.exploreGenres}
                </h2>
              </div>

              <div
                role="tablist"
                aria-label={t.exploreGenres}
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4"
              >
                {GENRES.map((genre) => {
                  const active = selectedGenre === genre;
                  return (
                    <button
                      key={genre}
                      id={`genre-chip-${genre}`}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSelectedGenre(genre)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white ${
                        active
                          ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                          : 'bg-white dark:bg-[#131926] text-zinc-600 dark:text-slate-300 border border-zinc-200 dark:border-slate-800 hover:border-zinc-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {GENRE_LABELS[genre][lang]}
                    </button>
                  );
                })}
              </div>

              {/* 5. Asymmetric Bento Grid (first item 2-col wide + vertical cards) */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2.5 px-1">
                  <h3 className="text-xs font-semibold text-zinc-500 dark:text-slate-400">
                    {t.bentoTitle}
                  </h3>
                  <span className="text-[11px] text-zinc-400 dark:text-slate-500">
                    {formatNumber(filteredGames.length, lang)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {filteredGames.map((game, index) => {
                    const userData = getGameData(game.id);
                    const isWideLead = index === 0;
                    const title = lang === 'fa' ? game.titleFa : game.titleEn;
                    const dev = lang === 'fa' ? game.developerFa : game.developerEn;

                    if (isWideLead) {
                      return (
                        <div
                          key={game.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => onOpenGame(game.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onOpenGame(game.id);
                            }
                          }}
                          className="game-card-press col-span-2 relative aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-900 shadow-soft dark:shadow-soft-dark cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white"
                        >
                          <img
                            src={game.cover}
                            alt={title}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                          {/* Bottom-right Heart, Bottom-left Score */}
                          <div className="absolute top-3 right-3">
                            <HeartButton
                              active={userData.favorite}
                              onToggle={() => onToggleFavorite(game.id)}
                              ariaLabel={userData.favorite ? t.favoriteRemove : t.favoriteAdd}
                              size="sm"
                              className="bg-black/40 backdrop-blur-md hover:bg-black/60"
                            />
                          </div>

                          {userData.score !== null && (
                            <div className="absolute top-3 left-3 rounded-lg bg-black/55 backdrop-blur-md px-2 py-1 text-[11px] font-bold text-white border border-white/10">
                              {formatNumber(userData.score, lang)}/100
                            </div>
                          )}

                          <div className="absolute bottom-3.5 inset-x-3.5 text-white">
                            <p className="text-[11px] text-zinc-300 mb-0.5">
                              {GENRE_LABELS[game.genre][lang]} • {dev}
                            </p>
                            <h4 className="text-base font-bold leading-snug line-clamp-1">{title}</h4>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <PosterCard
                        key={game.id}
                        game={game}
                        lang={lang}
                        userData={userData}
                        onToggleFavorite={() => onToggleFavorite(game.id)}
                        onOpen={() => onOpenGame(game.id)}
                      />
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 6. Compact Favorites List */}
            <section className="gsap-scroll-section">
              <div className="flex items-center justify-between mb-3 px-1">
                <h2 className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
                  {t.favoritesTitle}
                </h2>
                <span className="text-xs font-semibold text-rose-600">
                  {formatNumber(favoriteGames.length, lang)}
                </span>
              </div>

              {favoriteGames.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-slate-800 bg-white/70 dark:bg-[#131926]/60 p-6 text-center">
                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-slate-400">
                    {t.favoritesEmpty}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-zinc-100 dark:divide-slate-800/80 rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] overflow-hidden shadow-soft dark:shadow-none">
                  {favoriteGames.map((game) => {
                    const userData = getGameData(game.id);
                    const title = lang === 'fa' ? game.titleFa : game.titleEn;
                    const dev = lang === 'fa' ? game.developerFa : game.developerEn;
                    return (
                      <div
                        key={game.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => onOpenGame(game.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onOpenGame(game.id);
                          }
                        }}
                        className="flex items-center gap-3 p-3 hover:bg-zinc-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                      >
                        <img
                          src={game.cover}
                          alt={title}
                          className="w-11 h-14 rounded-lg object-cover shrink-0 bg-zinc-200 dark:bg-slate-800"
                          loading="lazy"
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                            {title}
                          </h4>
                          <p className="text-[11px] text-zinc-500 dark:text-slate-400 truncate mt-0.5">
                            {dev} • {GENRE_LABELS[game.genre][lang]}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {userData.score !== null && (
                            <span className="rounded-lg bg-zinc-100 dark:bg-slate-800 px-2 py-1 text-[11px] font-bold text-zinc-800 dark:text-zinc-200">
                              {formatNumber(userData.score, lang)}/100
                            </span>
                          )}
                          <HeartButton
                            active={userData.favorite}
                            onToggle={() => onToggleFavorite(game.id)}
                            ariaLabel={t.favoriteRemove}
                            size="sm"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </div>

      {/* Editorial Reader Modal */}
      {editorialOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="editorial-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          onClick={() => setEditorialOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[400px] rounded-2xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-[#131926] p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-rose-600">{t.editorialTag}</span>
              <button
                type="button"
                onClick={() => setEditorialOpen(false)}
                aria-label={t.editorialModalClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-500 hover:bg-zinc-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 id="editorial-modal-title" className="text-base font-bold text-zinc-950 dark:text-white leading-snug">
              {t.editorialTitle}
            </h3>
            <p className="text-sm leading-7 text-zinc-600 dark:text-slate-300">
              {t.editorialBody}
            </p>
            <button
              type="button"
              onClick={() => setEditorialOpen(false)}
              className="w-full h-10 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              {t.editorialModalClose}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface PosterCardProps {
  game: Game;
  lang: Language;
  userData: GameUserData;
  onToggleFavorite: () => void;
  onOpen: () => void;
}

function PosterCard({ game, lang, userData, onToggleFavorite, onOpen }: PosterCardProps) {
  const t = UI_TEXT[lang];
  const title = lang === 'fa' ? game.titleFa : game.titleEn;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className="game-card-press group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-2xl"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-zinc-200 dark:bg-slate-800 shadow-soft dark:shadow-soft-dark">
        <img
          src={game.cover}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />

        {userData.status === 'playing' && (
          <span className="absolute top-2 right-2 rounded-full bg-zinc-950/75 backdrop-blur-md px-2 py-0.5 text-[10px] font-semibold text-white border border-white/10">
            {t.playingBadge}
          </span>
        )}

        {/* Bottom-right: Favorite Heart */}
        <div className="absolute bottom-2 right-2">
          <HeartButton
            active={userData.favorite}
            onToggle={onToggleFavorite}
            ariaLabel={userData.favorite ? t.favoriteRemove : t.favoriteAdd}
            size="sm"
            className="bg-black/40 backdrop-blur-md hover:bg-black/60"
          />
        </div>

        {/* Bottom-left: User Score if recorded */}
        {userData.score !== null && (
          <span className="absolute bottom-2.5 left-2 rounded-lg bg-black/60 backdrop-blur-md px-2 py-0.5 text-[11px] font-bold text-white border border-white/10">
            {formatNumber(userData.score, lang)}/100
          </span>
        )}
      </div>

      <div className="mt-2 px-0.5">
        <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">{title}</h3>
        <p className="text-[11px] text-zinc-500 dark:text-slate-400 truncate mt-0.5">
          {GENRE_LABELS[game.genre][lang]} • {formatNumber(game.releaseYear, lang)}
        </p>
      </div>
    </div>
  );
}
