import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Gamepad2, Heart, Pencil, Star } from 'lucide-react';
import type { ActivityItem, Game, GameUserData, Language, UserProfile } from '../types';
import { AVATAR_PRESETS } from '../data/games';
import { UI_TEXT, formatDate, formatNumber } from '../utils/i18n';

interface ProfileViewProps {
  games: Game[];
  userGames: Record<string, GameUserData>;
  profile: UserProfile;
  activities: ActivityItem[];
  lang: Language;
  jalaliDates: boolean;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onOpenGame: (gameId: string) => void;
}

export function ProfileView({
  games,
  userGames,
  profile,
  activities,
  lang,
  jalaliDates,
  onUpdateProfile,
  onOpenGame,
}: ProfileViewProps) {
  const t = UI_TEXT[lang];
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [email, setEmail] = useState(profile.email);
  const [bio, setBio] = useState(profile.bio);
  const [avatarPickerOpen, setAvatarPickerOpen] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.profile-enter', {
        opacity: 0,
        y: 16,
        duration: 0.45,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const stats = useMemo(() => {
    const entries = Object.values(userGames);
    return {
      favorites: entries.filter((g) => g.favorite).length,
      rated: entries.filter((g) => g.score !== null).length,
      playing: entries.filter((g) => g.status === 'playing').length,
    };
  }, [userGames]);

  const activeAvatar =
    AVATAR_PRESETS.find((a) => a.id === profile.avatarId) ?? AVATAR_PRESETS[0];

  const initials = useMemo(() => {
    const parts = profile.displayName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2);
    return `${parts[0][0]}${parts[1][0]}`;
  }, [profile.displayName]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      displayName: displayName.trim() || profile.displayName,
      email: email.trim(),
      bio: bio.trim(),
    });
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  const gameMap = useMemo(() => new Map(games.map((g) => [g.id, g])), [games]);

  const getActivityLabel = (item: ActivityItem): string => {
    switch (item.type) {
      case 'favorite':
        return t.activityFavorite;
      case 'score':
        return `${t.activityScore} ${formatNumber(Number(item.value ?? 0), lang)}/100`;
      case 'status':
        return item.value === 'playing' ? t.activityPlaying : t.activityFinished;
      case 'note':
        return t.activityNote;
    }
  };

  return (
    <div ref={rootRef} className="pb-24">
      <header className="sticky top-0 z-30 bg-[#F7F7F8]/90 dark:bg-[#0B0F17]/90 backdrop-blur-xl border-b border-zinc-200/70 dark:border-slate-800/70 px-4 py-4 transition-colors duration-300">
        <h1 className="text-lg font-extrabold tracking-tight text-zinc-950 dark:text-white">
          {t.profileTitle}
        </h1>
      </header>

      <div className="px-4 pt-5 space-y-6">
        {/* 1. Avatar Header */}
        <section className="profile-enter flex flex-col items-center text-center">
          <div className="relative">
            <div
              className={`w-24 h-24 rounded-full bg-gradient-to-br ${activeAvatar.bg} text-white flex items-center justify-center text-2xl font-extrabold shadow-lg ring-4 ring-white dark:ring-[#131926]`}
            >
              {initials}
            </div>
            <button
              id="edit-avatar-btn"
              type="button"
              onClick={() => setAvatarPickerOpen((v) => !v)}
              aria-label={t.editAvatar}
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 border-2 border-white dark:border-[#0B0F17] flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>

          <h2 className="mt-3 text-lg font-extrabold text-zinc-950 dark:text-white">
            {profile.displayName}
          </h2>
          <p className="text-xs font-medium text-zinc-500 dark:text-slate-400" dir="ltr">
            @{profile.handle}
          </p>

          {avatarPickerOpen && (
            <div className="mt-3 flex items-center gap-2 rounded-2xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-[#131926] px-3 py-2 shadow-soft dark:shadow-none">
              {AVATAR_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onUpdateProfile({ avatarId: preset.id });
                    setAvatarPickerOpen(false);
                  }}
                  aria-label={preset.label}
                  className={`w-8 h-8 rounded-full bg-gradient-to-br ${preset.bg} transition-transform ${
                    profile.avatarId === preset.id
                      ? 'ring-2 ring-offset-2 ring-zinc-900 dark:ring-white dark:ring-offset-[#131926] scale-110'
                      : 'opacity-75 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          )}
        </section>

        {/* 2. Live Stats (3 Dynamic Cards) */}
        <section className="profile-enter grid grid-cols-3 gap-2.5">
          <StatCard
            icon={Heart}
            iconClass="text-rose-600"
            value={formatNumber(stats.favorites, lang)}
            label={t.statFavorites}
          />
          <StatCard
            icon={Star}
            iconClass="text-zinc-800 dark:text-zinc-200"
            value={formatNumber(stats.rated, lang)}
            label={t.statRated}
          />
          <StatCard
            icon={Gamepad2}
            iconClass="text-zinc-800 dark:text-zinc-200"
            value={formatNumber(stats.playing, lang)}
            label={t.statPlaying}
          />
        </section>

        {/* 3. Edit Profile Form */}
        <section className="profile-enter rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] p-4 shadow-soft dark:shadow-none">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white mb-3.5">
            {t.editProfileTitle}
          </h3>
          <form onSubmit={handleSave} className="space-y-3">
            <div>
              <label
                htmlFor="profile-name-input"
                className="block text-xs font-semibold text-zinc-600 dark:text-slate-400 mb-1"
              >
                {t.displayNameLabel}
              </label>
              <input
                id="profile-name-input"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full h-10 rounded-xl border border-zinc-200 dark:border-slate-800 bg-zinc-50 dark:bg-[#0B0F17] px-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900/15 dark:focus:ring-white/20"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email-input"
                className="block text-xs font-semibold text-zinc-600 dark:text-slate-400 mb-1"
              >
                {t.emailLabel}
              </label>
              <input
                id="profile-email-input"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 rounded-xl border border-zinc-200 dark:border-slate-800 bg-zinc-50 dark:bg-[#0B0F17] px-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900/15 dark:focus:ring-white/20"
              />
            </div>

            <div>
              <label
                htmlFor="profile-bio-input"
                className="block text-xs font-semibold text-zinc-600 dark:text-slate-400 mb-1"
              >
                {t.bioLabel}
              </label>
              <textarea
                id="profile-bio-input"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full resize-none rounded-xl border border-zinc-200 dark:border-slate-800 bg-zinc-50 dark:bg-[#0B0F17] p-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900/15 dark:focus:ring-white/20"
              />
            </div>

            <button
              id="save-profile-btn"
              type="submit"
              className="w-full h-10 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-1.5"
            >
              {savedToast ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{t.profileSaved}</span>
                </>
              ) : (
                <span>{t.saveProfile}</span>
              )}
            </button>
          </form>
        </section>

        {/* 4. Recent Activity */}
        <section className="profile-enter space-y-2.5">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white px-1">
            {t.recentActivityTitle}
          </h3>

          {activities.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-slate-800 p-6 text-center text-xs text-zinc-400 dark:text-slate-500">
              {t.recentActivityEmpty}
            </div>
          ) : (
            <div className="divide-y divide-zinc-100 dark:divide-slate-800/80 rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] overflow-hidden shadow-soft dark:shadow-none">
              {activities.slice(0, 8).map((item) => {
                const game = gameMap.get(item.gameId);
                if (!game) return null;
                const title = lang === 'fa' ? game.titleFa : game.titleEn;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenGame(game.id)}
                    className="w-full flex items-center gap-3 p-3 text-start hover:bg-zinc-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <img
                      src={game.cover}
                      alt={title}
                      className="w-10 h-12 rounded-lg object-cover shrink-0 bg-zinc-200 dark:bg-slate-800"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                        {title}
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-slate-400 mt-0.5 truncate">
                        {getActivityLabel(item)}
                      </p>
                    </div>
                    <time className="text-[10px] text-zinc-400 dark:text-slate-500 shrink-0">
                      {formatDate(item.timestamp, lang, jalaliDates)}
                    </time>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  iconClass,
  value,
  label,
}: {
  icon: typeof Heart;
  iconClass: string;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] p-3.5 text-center shadow-soft dark:shadow-none">
      <Icon className={`w-4 h-4 mx-auto mb-1.5 ${iconClass}`} />
      <p className="text-lg font-extrabold text-zinc-950 dark:text-white leading-tight">{value}</p>
      <p className="text-[11px] font-medium text-zinc-500 dark:text-slate-400 mt-0.5 truncate">
        {label}
      </p>
    </div>
  );
}
