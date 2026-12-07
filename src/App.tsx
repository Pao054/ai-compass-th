import React, { useEffect, useState } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { OverviewView } from './components/OverviewView';
import { LessonView } from './components/LessonView';
import { GlossaryView, LabsHubView } from './components/LabsAndGlossaryViews';
import { ALL_MODULES } from './data/curriculum';

const STORAGE_KEY = 'ai_compass_th_progress_v1';
const THEME_KEY = 'ai_compass_th_theme_v1';

interface SavedProgress {
  completedModules: string[];
  quizScores: Record<string, number>;
  lastModuleId: string;
}

const DEFAULT_PROGRESS: SavedProgress = {
  completedModules: [],
  quizScores: {},
  lastModuleId: 'mod-1-1',
};

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [progress, setProgress] = useState<SavedProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
          quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
          lastModuleId: typeof parsed.lastModuleId === 'string' ? parsed.lastModuleId : 'mod-1-1',
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const handleOpenModule = (moduleId: string) => {
    setProgress((prev) => ({ ...prev, lastModuleId: moduleId }));
    setActiveTab('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      const nextCompleted = exists
        ? prev.completedModules.filter((id) => id !== moduleId)
        : [...prev.completedModules, moduleId];
      return { ...prev, completedModules: nextCompleted };
    });
  };

  const handleSaveQuizScore = (moduleId: string, score: number) => {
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
      };
    });
  };

  const handleResetProgress = () => {
    if (window.confirm('ต้องการล้างข้อมูลความคืบหน้าและคะแนน Quiz ทั้งหมดเพื่อเริ่มเรียนใหม่ใช่หรือไม่?')) {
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
        completedCount={progress.completedModules.length}
        totalModules={ALL_MODULES.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeTab === 'overview' && (
          <OverviewView
            completedModules={progress.completedModules}
            quizScores={progress.quizScores}
            lastModuleId={progress.lastModuleId}
            onOpenModule={handleOpenModule}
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
            quizScores={progress.quizScores}
            onSelectModule={handleOpenModule}
            onToggleComplete={handleToggleComplete}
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

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <div>
            <span className="font-display font-bold text-[var(--text-primary)]">AI COMPASS TH</span> —
            แพลตฟอร์มเรียนรู้พื้นฐาน การใช้งาน และเบื้องหลังเทคโนโลยี AI ครบวงจร
          </div>
          <div className="font-mono">
            6 Tracks · 22 Modules · 10 Interactive Labs · 66 Quiz Questions
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
