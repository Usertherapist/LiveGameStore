import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Bell,
  Calendar,
  Check,
  Download,
  Globe,
  Info,
  Moon,
  RotateCcw,
  Shield,
  Sun,
  Type,
} from 'lucide-react';
import type { AppSettings, FontSizeOption, Language } from '../types';
import { UI_TEXT } from '../utils/i18n';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onExportBackup: () => void;
  onResetAll: () => void;
}

export function SettingsView({
  settings,
  onUpdateSettings,
  onExportBackup,
  onResetAll,
}: SettingsViewProps) {
  const lang = settings.language;
  const t = UI_TEXT[lang];
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.settings-enter', {
        opacity: 0,
        y: 16,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const handleBackup = () => {
    onExportBackup();
    showToast(t.backupDone);
  };

  const handleReset = () => {
    onResetAll();
    setConfirmReset(false);
    showToast(t.resetDone);
  };

  const fontOptions: { key: FontSizeOption; label: string }[] = [
    { key: 'small', label: t.fontSmall },
    { key: 'medium', label: t.fontMedium },
    { key: 'large', label: t.fontLarge },
  ];

  const langOptions: { key: Language; label: string }[] = [
    { key: 'fa', label: 'فارسی' },
    { key: 'en', label: 'English' },
  ];

  return (
    <div ref={rootRef} className="pb-24">
      <header className="sticky top-0 z-30 bg-[#F7F7F8]/90 dark:bg-[#0B0F17]/90 backdrop-blur-xl border-b border-zinc-200/70 dark:border-slate-800/70 px-4 py-4 transition-colors duration-300">
        <h1 className="text-lg font-extrabold tracking-tight text-zinc-950 dark:text-white">
          {t.settingsTitle}
        </h1>
        <p className="text-xs text-zinc-500 dark:text-slate-400 mt-0.5">{t.settingsSubtitle}</p>
      </header>

      <div className="px-4 pt-4 space-y-5">
        {/* 1. Appearance & Display */}
        <section className="settings-enter space-y-2">
          <SectionHeading icon={settings.theme === 'dark' ? Moon : Sun} title={t.appearanceSection} />
          <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] divide-y divide-zinc-100 dark:divide-slate-800/80 overflow-hidden shadow-soft dark:shadow-none">
            <ToggleRow
              id="toggle-dark-mode"
              title={t.darkMode}
              description={t.darkModeDesc}
              checked={settings.theme === 'dark'}
              onChange={(checked) => onUpdateSettings({ theme: checked ? 'dark' : 'light' })}
            />

            <div className="p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-zinc-400 dark:text-slate-500" />
                <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {t.fontSize}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-[#0B0F17]">
                {fontOptions.map((opt) => (
                  <button
                    key={opt.key}
                    id={`font-size-${opt.key}`}
                    type="button"
                    onClick={() => onUpdateSettings({ fontSize: opt.key })}
                    aria-pressed={settings.fontSize === opt.key}
                    className={`h-9 rounded-lg text-xs font-semibold transition-all ${
                      settings.fontSize === opt.key
                        ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-sm'
                        : 'text-zinc-600 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Language & Region */}
        <section className="settings-enter space-y-2">
          <SectionHeading icon={Globe} title={t.languageSection} />
          <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] divide-y divide-zinc-100 dark:divide-slate-800/80 overflow-hidden shadow-soft dark:shadow-none">
            <div className="p-4 space-y-2.5">
              <span className="text-sm font-semibold text-zinc-900 dark:text-white block">
                {t.languageLabel}
              </span>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-[#0B0F17]">
                {langOptions.map((opt) => (
                  <button
                    key={opt.key}
                    id={`lang-${opt.key}`}
                    type="button"
                    onClick={() => onUpdateSettings({ language: opt.key })}
                    aria-pressed={settings.language === opt.key}
                    className={`h-9 rounded-lg text-xs font-semibold transition-all ${
                      settings.language === opt.key
                        ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-sm'
                        : 'text-zinc-600 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <ToggleRow
              id="toggle-jalali"
              title={t.jalaliDates}
              description={t.jalaliDatesDesc}
              checked={settings.jalaliDates}
              icon={Calendar}
              onChange={(checked) => onUpdateSettings({ jalaliDates: checked })}
            />
          </div>
        </section>

        {/* 3. Notifications */}
        <section className="settings-enter space-y-2">
          <SectionHeading icon={Bell} title={t.notificationsSection} />
          <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] divide-y divide-zinc-100 dark:divide-slate-800/80 overflow-hidden shadow-soft dark:shadow-none">
            <ToggleRow
              id="toggle-notif-updates"
              title={t.notifUpdates}
              description={t.notifUpdatesDesc}
              checked={settings.notifications.gameUpdates}
              onChange={(checked) =>
                onUpdateSettings({
                  notifications: { ...settings.notifications, gameUpdates: checked },
                })
              }
            />
            <ToggleRow
              id="toggle-notif-replies"
              title={t.notifReplies}
              description={t.notifRepliesDesc}
              checked={settings.notifications.noteReplies}
              onChange={(checked) =>
                onUpdateSettings({
                  notifications: { ...settings.notifications, noteReplies: checked },
                })
              }
            />
            <ToggleRow
              id="toggle-notif-weekly"
              title={t.notifWeekly}
              description={t.notifWeeklyDesc}
              checked={settings.notifications.weeklyDigest}
              onChange={(checked) =>
                onUpdateSettings({
                  notifications: { ...settings.notifications, weeklyDigest: checked },
                })
              }
            />
          </div>
        </section>

        {/* 4. Account & Privacy */}
        <section className="settings-enter space-y-2">
          <SectionHeading icon={Shield} title={t.privacySection} />
          <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] divide-y divide-zinc-100 dark:divide-slate-800/80 overflow-hidden shadow-soft dark:shadow-none">
            <ToggleRow
              id="toggle-public-profile"
              title={t.publicProfile}
              description={t.publicProfileDesc}
              checked={settings.publicProfile}
              onChange={(checked) => onUpdateSettings({ publicProfile: checked })}
            />

            <div className="p-4 space-y-2.5">
              <button
                id="backup-json-btn"
                type="button"
                onClick={handleBackup}
                className="w-full h-10 rounded-xl border border-zinc-200 dark:border-slate-700 bg-zinc-50 dark:bg-[#0B0F17] text-xs font-semibold text-zinc-900 dark:text-white inline-flex items-center justify-center gap-2 hover:bg-zinc-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{t.backupBtn}</span>
              </button>

              {!confirmReset ? (
                <button
                  id="reset-cache-btn"
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full h-10 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/25 text-xs font-semibold text-rose-600 dark:text-rose-400 inline-flex items-center justify-center gap-2 hover:bg-rose-100/70 dark:hover:bg-rose-950/40 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.resetBtn}</span>
                </button>
              ) : (
                <div className="rounded-xl border border-rose-300 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 p-3 space-y-2.5">
                  <p className="text-xs leading-relaxed text-rose-700 dark:text-rose-300">
                    {t.resetConfirm}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="h-9 rounded-lg border border-zinc-200 dark:border-slate-700 bg-white dark:bg-[#131926] text-xs font-semibold text-zinc-700 dark:text-slate-300"
                    >
                      {lang === 'fa' ? 'انصراف' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="h-9 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 transition-colors"
                    >
                      {lang === 'fa' ? 'تایید بازنشانی' : 'Confirm Reset'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. About App */}
        <section className="settings-enter space-y-2">
          <SectionHeading icon={Info} title={t.aboutSection} />
          <div className="rounded-2xl border border-zinc-200/80 dark:border-slate-800 bg-white dark:bg-[#131926] divide-y divide-zinc-100 dark:divide-slate-800/80 overflow-hidden shadow-soft dark:shadow-none">
            <div className="flex items-center justify-between px-4 py-3.5">
              <span className="text-sm font-medium text-zinc-700 dark:text-slate-300">
                {t.versionLabel}
              </span>
              <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-slate-400">
                v1.0.0
              </span>
            </div>

            <div className="px-4 py-3.5">
              <button
                type="button"
                onClick={() => setShowTerms((v) => !v)}
                aria-expanded={showTerms}
                className="w-full flex items-center justify-between text-sm font-medium text-zinc-900 dark:text-white"
              >
                <span>{t.termsTitle}</span>
                <span className="text-xs text-zinc-400">{showTerms ? '−' : '+'}</span>
              </button>
              {showTerms && (
                <p className="mt-2.5 text-xs leading-6 text-zinc-500 dark:text-slate-400">
                  {t.termsBody}
                </p>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 inset-x-0 z-50 mx-auto w-fit max-w-[90%] rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 px-4 py-2 text-xs font-semibold shadow-lg inline-flex items-center gap-1.5"
        >
          <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

function SectionHeading({ icon: Icon, title }: { icon: typeof Sun; title: string }) {
  return (
    <div className="flex items-center gap-1.5 px-1">
      <Icon className="w-3.5 h-3.5 text-zinc-400 dark:text-slate-500" />
      <h2 className="text-xs font-bold text-zinc-500 dark:text-slate-400">{title}</h2>
    </div>
  );
}

interface ToggleRowProps {
  id: string;
  title: string;
  description: string;
  checked: boolean;
  icon?: typeof Sun;
  onChange: (checked: boolean) => void;
}

function ToggleRow({ id, title, description, checked, icon: Icon, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 p-4">
      <div className="min-w-0 flex-1">
        <label
          htmlFor={id}
          className="flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-white cursor-pointer"
        >
          {Icon && <Icon className="w-4 h-4 text-zinc-400 dark:text-slate-500 shrink-0" />}
          <span>{title}</span>
        </label>
        <p className="text-xs text-zinc-500 dark:text-slate-400 mt-0.5 leading-relaxed">
          {description}
        </p>
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white ${
          checked ? 'bg-zinc-900 dark:bg-white' : 'bg-zinc-200 dark:bg-slate-700'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white dark:bg-zinc-950 shadow-sm transition-transform duration-200 ${
            checked
              ? 'ltr:translate-x-6 rtl:-translate-x-6'
              : 'ltr:translate-x-1 rtl:-translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
