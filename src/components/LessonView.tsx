import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  Check,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  ListChecks,
  Menu,
  X,
  ExternalLink,
  BookMarked,
  Bookmark,
} from 'lucide-react';
import {
  LEARNING_TRACKS,
  getAdjacentModules,
  getModuleById,
  getModulesByTrack,
} from '../data/curriculum';
import { FURTHER_READING } from '../data/furtherReading';
import { ContentBlock } from '../data/types';
import { ConceptSimulator } from './simulators/ConceptSimulator';
import { QuizCard } from './QuizCard';

interface LessonViewProps {
  moduleId: string;
  completedModules: string[];
  bookmarkedModules: string[];
  readingProgress: Record<string, number>;
  quizScores: Record<string, number>;
  onSelectModule: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onUpdateReadingProgress: (id: string, pct: number) => void;
  onSaveQuizScore: (moduleId: string, score: number) => void;
  onBackOverview: () => void;
}

const CopyableExampleBlock: React.FC<{ title?: string; code: string; caption?: string }> = ({
  title,
  code,
  caption,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--code-bg)] text-[var(--code-fg)]">
      <div className="px-4 py-2.5 bg-black/25 border-b border-white/10 flex items-center justify-between gap-2">
        <span className="text-xs font-mono text-amber-300 font-medium">
          {title ?? 'ตัวอย่าง (Example)'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          {copied ? 'คัดลอกแล้ว' : 'คัดลอก'}
        </button>
      </div>
      <pre className="p-4 text-xs sm:text-sm font-mono leading-relaxed whitespace-pre-wrap overflow-x-auto">
        {code}
      </pre>
      {caption && (
        <div className="px-4 py-2.5 bg-white/5 border-t border-white/10 text-xs text-stone-300">
          💡 {caption}
        </div>
      )}
    </div>
  );
};

const RenderContentBlock: React.FC<{ block: ContentBlock }> = ({ block }) => {
  if (block.type === 'paragraph') {
    return (
      <p className="text-base text-[var(--text-primary)]/90 leading-[1.8]">{block.body}</p>
    );
  }

  if (block.type === 'bullets' && block.items) {
    return (
      <div className="space-y-3">
        {block.items.map((item) => (
          <div
            key={item.label}
            className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-1"
          >
            <div className="font-bold text-sm sm:text-base text-[var(--text-primary)] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] shrink-0" />
              {item.label}
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed pl-4">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === 'comparison' && block.columns) {
    return (
      <div className="overflow-x-auto rounded-xl border border-[var(--border-strong)]">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[var(--bg-subtle)] text-[var(--text-primary)] border-b border-[var(--border-strong)]">
              {block.columns.headers.map((h) => (
                <th key={h} className="p-3.5 font-bold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            {block.columns.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                <td className="p-3.5 font-semibold text-[var(--text-primary)] align-top">
                  {row[0]}
                </td>
                <td className="p-3.5 text-[var(--text-secondary)] align-top leading-relaxed">
                  {row[1]}
                </td>
                <td className="p-3.5 text-[var(--text-primary)] align-top leading-relaxed">
                  {row[2]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === 'example' && block.code) {
    return (
      <CopyableExampleBlock title={block.title} code={block.code} caption={block.caption} />
    );
  }

  if (block.type === 'callout') {
    const isWarning = block.variant === 'warning';
    const isTip = block.variant === 'tip';

    const boxClass = isWarning
      ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)]/40'
      : isTip
      ? 'bg-[var(--accent-teal-soft)] border-[var(--accent-teal)]/40'
      : 'bg-[var(--accent-amber-soft)] border-[var(--accent-amber)]/40';

    const icon = isWarning ? (
      <AlertTriangle className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
    ) : isTip ? (
      <Lightbulb className="w-4 h-4 text-[var(--accent-teal)] shrink-0 mt-0.5" />
    ) : (
      <Sparkles className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" />
    );

    return (
      <div className={`p-4 sm:p-5 rounded-xl border ${boxClass} flex items-start gap-3`}>
        {icon}
        <div className="space-y-1">
          {block.title && (
            <div className="font-bold text-sm text-[var(--text-primary)]">{block.title}</div>
          )}
          <p className="text-sm text-[var(--text-primary)]/90 leading-relaxed">{block.body}</p>
        </div>
      </div>
    );
  }

  return null;
};

export const LessonView: React.FC<LessonViewProps> = ({
  moduleId,
  completedModules,
  bookmarkedModules,
  readingProgress,
  quizScores,
  onSelectModule,
  onToggleComplete,
  onToggleBookmark,
  onUpdateReadingProgress,
  onSaveQuizScore,
  onBackOverview,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [livePct, setLivePct] = useState(readingProgress[moduleId] ?? 0);
  const [resumedFromPct, setResumedFromPct] = useState<number | null>(null);
  const lastSavedPctRef = useRef<number>(readingProgress[moduleId] ?? 0);

  const module = getModuleById(moduleId);

  // Restore saved reading scroll position when switching to an in-progress module
  useEffect(() => {
    const saved = readingProgress[moduleId] ?? 0;
    lastSavedPctRef.current = saved;
    setLivePct(saved);

    if (saved >= 8 && saved <= 92) {
      const timer = window.setTimeout(() => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 200) {
          window.scrollTo({
            top: Math.round((saved / 100) * docHeight),
            behavior: 'smooth',
          });
          setResumedFromPct(saved);
          window.setTimeout(() => setResumedFromPct(null), 3500);
        }
      }, 120);
      return () => window.clearTimeout(timer);
    } else {
      setResumedFromPct(null);
      window.scrollTo({ top: 0 });
    }
    // Only run on module switch
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId]);

  // Track scroll progress smoothly and persist when changed meaningfully
  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight <= 100) return;
        const pct = Math.max(
          0,
          Math.min(100, Math.round((window.scrollY / docHeight) * 100))
        );
        setLivePct(pct);
        if (Math.abs(pct - lastSavedPctRef.current) >= 4 || pct >= 96) {
          lastSavedPctRef.current = pct;
          onUpdateReadingProgress(moduleId, pct);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [moduleId, onUpdateReadingProgress]);

  if (!module) return null;

  const track = LEARNING_TRACKS.find((t) => t.id === module.trackId);
  const { prev, next } = getAdjacentModules(module.id);
  const isCompleted = completedModules.includes(module.id);
  const isBookmarked = bookmarkedModules.includes(module.id);
  const readings = FURTHER_READING[module.id] ?? [];

  const handleSelectLesson = (id: string) => {
    onSelectModule(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Live Thin Reading Progress Bar */}
      <div className="fixed top-16 left-0 right-0 z-30 h-1 bg-[var(--border-subtle)]/60 pointer-events-none">
        <div
          className="h-full bg-[var(--accent-primary)] transition-all duration-150"
          style={{ width: `${livePct}%` }}
        />
      </div>

      {resumedFromPct !== null && (
        <div className="fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold shadow-lg animate-enter flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          กลับมาที่ตำแหน่งเดิมของคุณ (~{resumedFromPct}%)
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16">
      {/* Mobile Syllabus Drawer Toggle */}
      <div className="lg:hidden flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackOverview}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> กลับหน้าแผนที่หลักสูตร
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          สารบัญบทเรียนทั้งหมด
        </button>
      </div>

      {/* Left Curriculum Sidebar */}
      <aside
        className={`lg:col-span-3 ${
          mobileMenuOpen ? 'block' : 'hidden lg:block'
        }`}
      >
        <div className="lg:sticky lg:top-22 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-5 max-h-[calc(100vh-7rem)] overflow-y-auto">
          <button
            type="button"
            onClick={onBackOverview}
            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> ภาพรวมหลักสูตรทั้งหมด
          </button>

          {LEARNING_TRACKS.map((tr) => {
            const mods = getModulesByTrack(tr.id);
            return (
              <div key={tr.id} className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold px-2">
                  Track {tr.number} · {tr.title}
                </div>
                <div className="space-y-1">
                  {mods.map((m) => {
                    const active = m.id === module.id;
                    const done = completedModules.includes(m.id);
                    const pct = readingProgress[m.id] ?? 0;
                    const inProg = !done && pct >= 5;
                    const bookmarked = bookmarkedModules.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleSelectLesson(m.id)}
                        className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-start justify-between gap-1.5 transition cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-bold'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="flex items-start gap-2 min-w-0">
                          {done ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-teal)] shrink-0 mt-0.5" />
                          ) : inProg ? (
                            <span
                              className="w-3.5 h-3.5 rounded-full border-2 border-[var(--accent-amber)] flex items-center justify-center shrink-0 mt-0.5"
                              title={`อ่านไปแล้ว ${pct}%`}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)]" />
                            </span>
                          ) : (
                            <Circle className="w-3.5 h-3.5 opacity-40 shrink-0 mt-0.5" />
                          )}
                          <span className="leading-snug">
                            <span className="font-mono mr-1">{m.code}</span>
                            {m.title}
                          </span>
                        </span>
                        {bookmarked && (
                          <Bookmark className="w-3 h-3 text-[var(--accent-amber)] fill-[var(--accent-amber)] shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main Lesson Monograph Content */}
      <article className="lg:col-span-9 space-y-8">
        {/* Header Card */}
        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-9 space-y-5 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                TRACK {track?.number} · บทที่ {module.code}
              </span>
              <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                {module.levelLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] ml-1">
                <Clock className="w-3.5 h-3.5" /> อ่านประมาณ {module.durationMin} นาที
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleBookmark(module.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  isBookmarked
                    ? 'bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] border-[var(--accent-amber)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[var(--accent-amber)]' : ''}`}
                />
                {isBookmarked ? 'บุ๊กมาร์กแล้ว' : 'บุ๊กมาร์ก'}
              </button>

              <button
                type="button"
                onClick={() => onToggleComplete(module.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  isCompleted
                    ? 'bg-[var(--accent-teal)] text-white border-[var(--accent-teal)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isCompleted ? 'เรียนจบบทนี้แล้ว' : 'ทำเครื่องหมายว่าเรียนจบ'}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] leading-tight">
              {module.title}
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {module.subtitle}
            </p>
          </div>

          {/* Key Takeaways Box */}
          <div className="p-5 rounded-xl bg-[var(--bg-subtle)]/80 border border-[var(--border-subtle)] space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider font-bold text-[var(--accent-teal)] flex items-center gap-1.5">
              <ListChecks className="w-4 h-4" />
              สรุปประเด็นสำคัญที่จะได้จากบทนี้ (Key Takeaways)
            </div>
            <ul className="space-y-2">
              {module.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="text-sm text-[var(--text-primary)] flex items-start gap-2.5 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-teal)] mt-2 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Lesson Sections */}
        <div className="space-y-6">
          {module.sections.map((sec) => (
            <section
              key={sec.heading}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5 shadow-[var(--shadow-card)]"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] pb-3 border-b border-[var(--border-subtle)]">
                {sec.heading}
              </h2>
              <div className="space-y-5">
                {sec.blocks.map((block, idx) => (
                  <RenderContentBlock key={idx} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Interactive Simulator if attached to this lesson */}
        {module.simulator && <ConceptSimulator type={module.simulator} />}

        {/* End of Module Quiz */}
        <QuizCard
          moduleId={module.id}
          questions={module.quiz}
          savedScore={quizScores[module.id]}
          onCompleteQuiz={(score) => onSaveQuizScore(module.id, score)}
        />

        {/* Further Reading & Primary Sources */}
        {readings.length > 0 && (
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 space-y-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-[var(--accent-teal)]">
              <BookMarked className="w-4 h-4" />
              FURTHER READING · แหล่งอ่านต่อและงานวิจัยต้นทาง
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {readings.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-primary)] transition group flex flex-col justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] leading-snug">
                        {ref.title}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0 mt-0.5" />
                    </div>
                    <div className="text-[11px] font-mono text-[var(--accent-teal)]">
                      {ref.source}
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{ref.note}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {prev ? (
            <button
              type="button"
              onClick={() => handleSelectLesson(prev.id)}
              className="text-left p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition group cursor-pointer"
            >
              <div className="text-xs font-mono text-[var(--text-muted)] flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> บทเรียนก่อนหน้า ({prev.code})
              </div>
              <div className="font-bold text-sm sm:text-base text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] mt-1 line-clamp-1">
                {prev.title}
              </div>
            </button>
          ) : (
            <div />
          )}

          {next ? (
            <button
              type="button"
              onClick={() => handleSelectLesson(next.id)}
              className="text-right p-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] transition group cursor-pointer"
            >
              <div className="text-xs font-mono text-[var(--accent-primary)] flex items-center justify-end gap-1 font-semibold">
                บทเรียนถัดไป ({next.code}) <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="font-bold text-sm sm:text-base text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] mt-1 line-clamp-1">
                {next.title}
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackOverview}
              className="text-right p-5 rounded-2xl border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] transition cursor-pointer"
            >
              <div className="text-xs font-mono text-[var(--accent-teal)] font-semibold">
                🎉 จบหลักสูตรครบทุกบท!
              </div>
              <div className="font-bold text-sm sm:text-base text-[var(--text-primary)] mt-1">
                กลับไปดูสรุปคะแนนบนแดชบอร์ด →
              </div>
            </button>
          )}
        </nav>
      </article>
      </div>
    </>
  );
};
