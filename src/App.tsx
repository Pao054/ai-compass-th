import React, { useCallback, useEffect, useState } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { OverviewView } from './components/OverviewView';
import { LessonView } from './components/LessonView';
import { GlossaryView, LabsHubView } from './components/LabsAndGlossaryViews';
import { SyncProgressModal } from './components/SyncProgressModal';
import { ALL_MODULES } from './data/curriculum';
import {
  DEFAULT_PROGRESS,
  SavedProgress,
  decodeSyncCode,
  loadLocalProgress,
  mergeProgress,
  saveLocalProgress,
} from './utils/progressStore';

const THEME_KEY = 'ai_compass_th_theme_v1';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [progress, setProgress] = useState<SavedProgress>(() => loadLocalProgress());
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [pendingSync, setPendingSync] = useState<SavedProgress | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  // Detect incoming ?sync=... link on startup
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const syncParam = url.searchParams.get('sync');
      if (syncParam) {
        const decoded = decodeSyncCode(syncParam);
        if (decoded) {
          setPendingSync(decoded);
          setSyncModalOpen(true);
        }
        url.searchParams.delete('sync');
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // ignore invalid URL
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    saveLocalProgress(progress);
  }, [progress]);

  const handleOpenModule = useCallback((moduleId: string) => {
    setProgress((prev) => ({
      ...prev,
      lastModuleId: moduleId,
      lastStudiedAt: new Date().toISOString(),
    }));
    setActiveTab('lesson');
  }, []);

  const handleToggleComplete = useCallback((moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      const nextCompleted = exists
        ? prev.completedModules.filter((id) => id !== moduleId)
        : [...prev.completedModules, moduleId];
      return {
        ...prev,
        completedModules: nextCompleted,
        lastStudiedAt: new Date().toISOString(),
      };
    });
  }, []);

  const handleToggleBookmark = useCallback((moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedModules.includes(moduleId);
      const nextBookmarked = exists
        ? prev.bookmarkedModules.filter((id) => id !== moduleId)
        : [...prev.bookmarkedModules, moduleId];
      return {
        ...prev,
        bookmarkedModules: nextBookmarked,
      };
    });
  }, []);

  const handleUpdateReadingProgress = useCallback((moduleId: string, pct: number) => {
    setProgress((prev) => {
      const existing = prev.readingProgress[moduleId] ?? 0;
      if (existing === pct) return prev;
      return {
        ...prev,
        readingProgress: {
          ...prev.readingProgress,
          [moduleId]: pct,
        },
        lastModuleId: moduleId,
        lastStudiedAt: new Date().toISOString(),
      };
    });
  }, []);

  const handleSaveQuizScore = useCallback((moduleId: string, score: number) => {
    setProgress((prev) => {
      const prevBest = prev.quizScores[moduleId] ?? -1;
      const bestScore = Math.max(prevBest, score);
      const nextCompleted = prev.completedModules.includes(moduleId)
        ? prev.completedModules
        : [...prev.completedModules, moduleId];
      return {
        ...prev,
        completedModules: nextCompleted,
        quizScores: {
          ...prev.quizScores,
          [moduleId]: bestScore,
        },
        readingProgress: {
          ...prev.readingProgress,
          [moduleId]: 100,
        },
        lastStudiedAt: new Date().toISOString(),
      };
    });
  }, []);

  const handleApplyImport = useCallback(
    (incoming: SavedProgress, mode: 'merge' | 'replace') => {
      setProgress((prev) =>
        mode === 'merge' ? mergeProgress(prev, incoming) : incoming
      );
      setPendingSync(null);
    },
    []
  );

  const handleResetProgress = () => {
    if (
      window.confirm(
        'ต้องการล้างข้อมูลความคืบหน้า บุ๊กมาร์ก และคะแนน Quiz ทั้งหมดเพื่อเริ่มเรียนใหม่ใช่หรือไม่?'
      )
    ) {
      setProgress(DEFAULT_PROGRESS);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenSync={() => setSyncModalOpen(true)}
        completedCount={progress.completedModules.length}
        totalModules={ALL_MODULES.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeTab === 'overview' && (
          <OverviewView
            completedModules={progress.completedModules}
            bookmarkedModules={progress.bookmarkedModules}
            readingProgress={progress.readingProgress}
            quizScores={progress.quizScores}
            lastModuleId={progress.lastModuleId}
            lastStudiedAt={progress.lastStudiedAt}
            onOpenModule={handleOpenModule}
            onToggleBookmark={handleToggleBookmark}
            onOpenSync={() => setSyncModalOpen(true)}
            onOpenLabs={() => {
              setActiveTab('labs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenGlossary={() => {
              setActiveTab('glossary');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeTab === 'lesson' && (
          <LessonView
            moduleId={progress.lastModuleId}
            completedModules={progress.completedModules}
            bookmarkedModules={progress.bookmarkedModules}
            readingProgress={progress.readingProgress}
            quizScores={progress.quizScores}
            onSelectModule={handleOpenModule}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onUpdateReadingProgress={handleUpdateReadingProgress}
            onSaveQuizScore={handleSaveQuizScore}
            onBackOverview={() => {
              setActiveTab('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'labs' && <LabsHubView onOpenModule={handleOpenModule} />}

        {activeTab === 'glossary' && <GlossaryView onOpenModule={handleOpenModule} />}
      </main>

      <SyncProgressModal
        isOpen={syncModalOpen}
        progress={progress}
        pendingIncoming={pendingSync}
        onClose={() => {
          setSyncModalOpen(false);
          setPendingSync(null);
        }}
        onApplyImport={handleApplyImport}
      />

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <div>
            <span className="font-display font-bold text-[var(--text-primary)]">AI COMPASS TH</span> —
            แพลตฟอร์มเรียนรู้พื้นฐาน การใช้งาน และเบื้องหลังเทคโนโลยี AI ครบวงจร
          </div>
          <div className="font-mono">
            6 Tracks · 26 Modules · 10 Interactive Labs · 78 Quiz Questions
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
