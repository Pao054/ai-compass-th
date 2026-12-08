import React from 'react';
import { Compass, BookOpen, FlaskConical, BookMarked, Sun, Moon, Award, Smartphone } from 'lucide-react';

export type ActiveTab = 'overview' | 'lesson' | 'labs' | 'glossary';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSync: () => void;
  completedCount: number;
  totalModules: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  isDark,
  onToggleTheme,
  onOpenSync,
  completedCount,
  totalModules,
}) => {
  const pct = Math.round((completedCount / totalModules) * 100);

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'แผนที่การเรียนรู้', icon: <Compass className="w-4 h-4" /> },
    { id: 'lesson', label: 'บทเรียน', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'labs', label: 'ห้องทดลอง AI Lab', icon: <FlaskConical className="w-4 h-4" /> },
    { id: 'glossary', label: 'คลังคำศัพท์ AI', icon: <BookMarked className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Anchor */}
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-[var(--accent-primary)] text-white flex items-center justify-center font-display font-bold text-base shadow-xs group-hover:scale-105 transition">
            AI
          </div>
          <div>
            <div className="font-display font-bold text-base sm:text-lg leading-none text-[var(--text-primary)] tracking-tight">
              AI COMPASS <span className="text-xs font-mono font-normal text-[var(--accent-primary)]">TH</span>
            </div>
            <div className="text-[11px] text-[var(--text-muted)] hidden sm:block mt-0.5">
              คู่มือเรียนรู้โลกปัญญาประดิษฐ์ฉบับสมบูรณ์
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Progress Pill & Theme Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelectTab('overview')}
            title="ความคืบหน้าการเรียนของคุณ"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)] cursor-pointer hover:border-[var(--border-strong)]"
          >
            <Award className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
            <span className="font-mono">
              {completedCount}/{totalModules}
            </span>
            <span className="w-12 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
              <span
                className="block h-full bg-[var(--accent-teal)] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSync}
            title="ซิงก์หรือย้ายความคืบหน้าไปเครื่องอื่น"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span className="hidden lg:inline">ซิงก์ข้ามเครื่อง</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด'}
            className="p-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] transition cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Strip */}
      <div className="md:hidden border-t border-[var(--border-subtle)] px-3 py-1.5 flex items-center justify-around gap-1 bg-[var(--bg-surface)]">
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-medium flex flex-col items-center gap-0.5 transition cursor-pointer ${
                active
                  ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
