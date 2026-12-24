import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Home, Settings, User } from 'lucide-react';
import type { Language, TabId } from '../types';
import { UI_TEXT } from '../utils/i18n';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  lang: Language;
}

const TABS: { id: TabId; icon: typeof Home; labelKey: 'navHome' | 'navSettings' | 'navProfile' }[] =
  [
    { id: 'home', icon: Home, labelKey: 'navHome' },
    { id: 'settings', icon: Settings, labelKey: 'navSettings' },
    { id: 'profile', icon: User, labelKey: 'navProfile' },
  ];

export function BottomNav({ activeTab, onSelectTab, lang }: BottomNavProps) {
  const t = UI_TEXT[lang];
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    home: null,
    settings: null,
    profile: null,
  });

  useEffect(() => {
    const activeEl = tabRefs.current[activeTab];
    const indicator = indicatorRef.current;
    if (!activeEl || !indicator) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const x = activeEl.offsetLeft + activeEl.offsetWidth / 2 - indicator.offsetWidth / 2;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(indicator, { x });
      } else {
        gsap.to(indicator, {
          x,
          duration: 0.36,
          ease: 'power3.out',
        });
      }
    });

    return () => ctx.revert();
  }, [activeTab, lang]);

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 inset-x-0 z-40 mx-auto w-full max-w-[430px] border-t border-zinc-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0D121D]/90 backdrop-blur-xl transition-colors duration-300"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="relative flex items-center justify-around h-16 px-4">
        {/* Animated top indicator bar */}
        <div
          ref={indicatorRef}
          aria-hidden="true"
          className="absolute top-0 left-0 h-[2.5px] w-10 rounded-full bg-zinc-900 dark:bg-white pointer-events-none"
        />

        {TABS.map(({ id, icon: Icon, labelKey }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              id={`nav-tab-${id}`}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex flex-col items-center justify-center gap-1 min-w-[76px] h-12 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white ${
                isActive
                  ? 'text-zinc-950 dark:text-white'
                  : 'text-zinc-400 dark:text-slate-500 hover:text-zinc-700 dark:hover:text-slate-300'
              }`}
            >
              <Icon
                className={`w-[22px] h-[22px] transition-transform duration-200 ${
                  isActive ? 'scale-105' : 'group-active:scale-95'
                }`}
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              <span className={`text-[11px] leading-none ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {t[labelKey]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
