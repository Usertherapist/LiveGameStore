import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Code2,
  Gamepad2,
  Send,
  Star,
  Tag,
  Trash2,
} from 'lucide-react';
import type { Game, GameUserData, Language, PlayStatus } from '../types';
import { GENRE_LABELS, UI_TEXT, formatDate, formatNumber } from '../utils/i18n';
import { HeartButton } from './HeartButton';

interface GameDetailViewProps {
  game: Game;
  userData: GameUserData;
  lang: Language;
  jalaliDates: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
  onSaveScore: (score: number | null) => void;
  onChangeStatus: (status: PlayStatus) => void;
  onAddNote: (text: string) => void;
  onDeleteNote: (noteId: string) => void;
}

export function GameDetailView({
  game,
  userData,
  lang,
  jalaliDates,
  onBack,
  onToggleFavorite,
  onSaveScore,
  onChangeStatus,
  onAddNote,
  onDeleteNote,
}: GameDetailViewProps) {
  const t = UI_TEXT[lang];
  const [scoreInput, setScoreInput] = useState<string>(
    userData.score !== null ? String(userData.score) : ''
  );
  const [scoreFeedback, setScoreFeedback] = useState<'saved' | 'error' | null>(null);
  const [noteText, setNoteText] = useState('');
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.detail-enter', {
        opacity: 0,
        y: 16,
        duration: 0.45,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [game.id]);

  const handleScoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = scoreInput.trim();
    if (!trimmed) {
      onSaveScore(null);
      setScoreFeedback('saved');
      window.setTimeout(() => setScoreFeedback(null), 1800);
      return;
    }

    const parsed = Number(trimmed);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 100) {
      setScoreFeedback('error');
      return;
    }

    onSaveScore(parsed);
    setScoreFeedback('saved');
    window.setTimeout(() => setScoreFeedback(null), 1800);
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onAddNote(noteText);
    setNoteText('');
  };

  const title = lang === 'fa' ? game.titleFa : game.titleEn;
  const developer = lang === 'fa' ? game.developerFa : game.developerEn;
  const summary = lang === 'fa' ? game.summaryFa : game.summaryEn;
  const BackIcon = lang === 'fa' ? ArrowRight : ArrowLeft;

  return (
    <div ref={rootRef} className="pb-24">
      {/* Top sticky bar with Back button */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-[#F7F7F8]/90 dark:bg-[#0B0F17]/90 backdrop-blur-xl border-b border-zinc-200/70 dark:border-slate-800/70 transition-colors duration-300">
        <button
          id="detail-back-btn"
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-white hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-lg py-1 px-1.5"
        >
          <BackIcon className="w-4 h-4" />
          <span>{t.back}</span>
        </button>
        <span className="text-xs font-medium text-zinc-500 dark:text-slate-400 truncate max-w-[200px]">
          {title}
        </span>
      </header>

      <div className="px-4 pt-4 space-y-6">
        {/* Row above cover: Right = Score 1-100 input box, Left = Favorite Heart with pop */}
        <div className="detail-enter flex items-center justify-between gap-3">
          {/* Right side in RTL (first item) */}
          <form
            onSubmit={handleScoreSubmit}
            className="flex items-center gap-2 rounded-2xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-[#131926] px-3 py-2 shadow-soft dark:shadow-none flex-1"
          >
            <Star className="w-4 h-4 text-zinc-400 dark:text-slate-500 shrink-0" />
            <label htmlFor="game-score-input" className="sr-only">
              {t.yourScore}
            </label>
            <input
              id="game-score-input"
              type="number"
              min={1}
              max={100}
              inputMode="numeric"
              value={scoreInput}
              onChange={(e) => {
                setScoreInput(e.target.value);
                if (scoreFeedback === 'error') setScoreFeedback(null);
              }}
              placeholder={t.scorePlaceholder}
              className="w-full min-w-0 bg-transparent text-sm font-bold text-zinc-900 dark:text-white placeholder:font-normal placeholder:text-zinc-400 dark:placeholder:text-slate-500 focus:outline-none"
            />
            <span className="text-[11px] font-medium text-zinc-400 dark:text-slate-500 shrink-0">
              /100
            </span>
            <button
              id="save-score-btn"
              type="submit"
              className="shrink-0 h-8 px-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 active:scale-95 transition-all"
            >
              {scoreFeedback === 'saved' ? <Check className="w-3.5 h-3.5" /> : t.saveScore}
            </button>
          </form>

          {/* Left side in RTL (second item): Favorite Heart */}
          <div className="rounded-2xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-[#131926] p-1 shadow-soft dark:shadow-none">
            <HeartButton
              active={userData.favorite}
              onToggle={onToggleFavorite}
              ariaLabel={userData.favorite ? t.favoriteRemove : t.favoriteAdd}
              size="lg"
            />
          </div>
        </div>

        {scoreFeedback === 'error' && (
          <p className="text-xs font-medium text-rose-600 -mt-3 px-1">{t.scoreError}</p>
        )}

        {/* Large centered cover rectangle (aspect-[4/5]) */}
        <div className="detail-enter mx-auto w-full max-w-[300px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-zinc-200 dark:bg-slate-800 shadow-xl dark:shadow-soft-dark border border-zinc-200/70 dark:border-slate-800">
            <img
              src={game.cover}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Game Info */}
        <section className="detail-enter space-y-3">
          <div className="text-center space-y-1">
            <h1 className="text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
              {title}
            </h1>
            <p className="text-xs font-medium text-zinc-500 dark:text-slate-400">
              {developer}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] p-2.5 text-center">
              <Tag className="w-3.5 h-3.5 mx-auto text-zinc-400 dark:text-slate-500 mb-1" />
              <p className="text-[10px] text-zinc-400 dark:text-slate-500">{t.genre}</p>
              <p className="text-xs font-bold text-zinc-900 dark:text-white mt-0.5">
                {GENRE_LABELS[game.genre][lang]}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] p-2.5 text-center">
              <Calendar className="w-3.5 h-3.5 mx-auto text-zinc-400 dark:text-slate-500 mb-1" />
              <p className="text-[10px] text-zinc-400 dark:text-slate-500">{t.releaseYear}</p>
              <p className="text-xs font-bold text-zinc-900 dark:text-white mt-0.5">
                {formatNumber(game.releaseYear, lang)}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] p-2.5 text-center">
              <Code2 className="w-3.5 h-3.5 mx-auto text-zinc-400 dark:text-slate-500 mb-1" />
              <p className="text-[10px] text-zinc-400 dark:text-slate-500">{t.criticScore}</p>
              <p className="text-xs font-bold text-zinc-900 dark:text-white mt-0.5">
                {formatNumber(game.criticScore, lang)}/100
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] p-4">
            <h2 className="text-xs font-bold text-zinc-900 dark:text-white mb-1.5">
              {t.aboutGame}
            </h2>
            <p className="text-sm leading-7 text-zinc-600 dark:text-slate-300">{summary}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {game.platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-lg bg-zinc-100 dark:bg-slate-800/90 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:text-slate-300"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Play Status Box (Currently Playing / No - Finished) */}
        <section className="detail-enter rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-zinc-500 dark:text-slate-400" />
            <h2 className="text-xs font-bold text-zinc-900 dark:text-white">
              {t.playStatusTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-zinc-100 dark:bg-[#0B0F17]">
            <button
              id="status-playing-btn"
              type="button"
              onClick={() => onChangeStatus('playing')}
              aria-pressed={userData.status === 'playing'}
              className={`h-10 rounded-lg text-xs font-semibold transition-all duration-200 ${
                userData.status === 'playing'
                  ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-sm'
                  : 'text-zinc-600 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {t.statusPlaying}
            </button>
            <button
              id="status-finished-btn"
              type="button"
              onClick={() => onChangeStatus('finished')}
              aria-pressed={userData.status === 'finished'}
              className={`h-10 rounded-lg text-xs font-semibold transition-all duration-200 ${
                userData.status === 'finished'
                  ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-sm'
                  : 'text-zinc-600 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {t.statusFinished}
            </button>
          </div>
        </section>

        {/* Notes & Comments Section */}
        <section className="detail-enter rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-zinc-900 dark:text-white">{t.notesTitle}</h2>
            <span className="text-[11px] font-medium text-zinc-400 dark:text-slate-500">
              {formatNumber(userData.notes.length, lang)}
            </span>
          </div>

          <form onSubmit={handleNoteSubmit} className="space-y-2.5">
            <textarea
              id="game-note-textarea"
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder={t.notePlaceholder}
              className="w-full resize-none rounded-xl border border-zinc-200 dark:border-slate-800 bg-zinc-50 dark:bg-[#0B0F17] p-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-zinc-900/15 dark:focus:ring-white/20"
            />
            <button
              id="add-note-btn"
              type="submit"
              disabled={!noteText.trim()}
              className="w-full h-10 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-40 hover:opacity-90 active:scale-[0.99] transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t.addNote}</span>
            </button>
          </form>

          {userData.notes.length === 0 ? (
            <p className="text-xs text-center text-zinc-400 dark:text-slate-500 py-3">
              {t.notesEmpty}
            </p>
          ) : (
            <ul className="space-y-2.5">
              {userData.notes.map((note) => (
                <li
                  key={note.id}
                  className="rounded-xl border border-zinc-100 dark:border-slate-800/90 bg-zinc-50/80 dark:bg-[#0B0F17]/70 p-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap break-words">
                      {note.text}
                    </p>
                    <time className="block mt-1.5 text-[11px] text-zinc-400 dark:text-slate-500">
                      {formatDate(note.createdAt, lang, jalaliDates)}
                    </time>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteNote(note.id)}
                    aria-label={t.deleteNote}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
