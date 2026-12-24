import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import type { TabId } from './types';
import { GAMES_CATALOG } from './data/games';
import { useGameStore } from './hooks/useGameStore';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { GameDetailView } from './components/GameDetailView';
import { SettingsView } from './components/SettingsView';
import { ProfileView } from './components/ProfileView';

export function App() {
  const {
    state,
    getGameData,
    toggleFavorite,
    setScore,
    setPlayStatus,
    addNote,
    deleteNote,
    updateSettings,
    updateProfile,
    exportBackup,
    resetAllData,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const viewWrapperRef = useRef<HTMLDivElement | null>(null);

  const selectedGame = useMemo(
    () => GAMES_CATALOG.find((g) => g.id === selectedGameId) ?? null,
    [selectedGameId]
  );

  // Smooth GSAP view transition on tab or detail switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !viewWrapperRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        viewWrapperRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }, viewWrapperRef);

    return () => ctx.revert();
  }, [activeTab, selectedGameId]);

  const handleSelectTab = (tab: TabId) => {
    setSelectedGameId(null);
    setActiveTab(tab);
  };

  const lang = state.settings.language;

  return (
    <div className="min-h-dvh w-full bg-zinc-100 dark:bg-[#06090F] transition-colors duration-300 flex justify-center">
      {/* Centered Mobile-First App Shell (max-w-[430px] on desktop) */}
      <main className="relative w-full max-w-[430px] min-h-dvh bg-[#F7F7F8] dark:bg-[#0B0F17] text-zinc-900 dark:text-zinc-100 transition-colors duration-300 sm:border-x sm:border-zinc-200/80 dark:sm:border-slate-800/80 sm:shadow-2xl">
        <div ref={viewWrapperRef}>
          {selectedGame ? (
            <GameDetailView
              key={selectedGame.id}
              game={selectedGame}
              userData={getGameData(selectedGame.id)}
              lang={lang}
              jalaliDates={state.settings.jalaliDates}
              onBack={() => setSelectedGameId(null)}
              onToggleFavorite={() => toggleFavorite(selectedGame.id)}
              onSaveScore={(score) => setScore(selectedGame.id, score)}
              onChangeStatus={(status) => setPlayStatus(selectedGame.id, status)}
              onAddNote={(text) => addNote(selectedGame.id, text)}
              onDeleteNote={(noteId) => deleteNote(selectedGame.id, noteId)}
            />
          ) : activeTab === 'home' ? (
            <HomeView
              games={GAMES_CATALOG}
              lang={lang}
              getGameData={getGameData}
              onToggleFavorite={toggleFavorite}
              onOpenGame={(id) => setSelectedGameId(id)}
            />
          ) : activeTab === 'settings' ? (
            <SettingsView
              settings={state.settings}
              onUpdateSettings={updateSettings}
              onExportBackup={exportBackup}
              onResetAll={resetAllData}
            />
          ) : (
            <ProfileView
              games={GAMES_CATALOG}
              userGames={state.userGames}
              profile={state.profile}
              activities={state.activities}
              lang={lang}
              jalaliDates={state.settings.jalaliDates}
              onUpdateProfile={updateProfile}
              onOpenGame={(id) => setSelectedGameId(id)}
            />
          )}
        </div>

        <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} lang={lang} />
      </main>
    </div>
  );
}

export default App;
