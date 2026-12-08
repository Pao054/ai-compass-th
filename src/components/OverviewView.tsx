import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FlaskConical,
  Sparkles,
  Award,
  RotateCcw,
  BookOpen,
  ShieldCheck,
  Terminal,
  Compass,
  Cpu,
  Search,
  Bookmark,
  Smartphone,
} from 'lucide-react';
import { ALL_MODULES, LEARNING_TRACKS, getModulesByTrack } from '../data/curriculum';
import { GLOSSARY_TERMS } from '../data/glossary';
import { LevelId } from '../data/types';
import { formatThaiDateTime } from '../utils/progressStore';

type StatusFilter = 'all' | 'in-progress' | 'bookmarked' | 'todo' | 'completed';

interface OverviewViewProps {
  completedModules: string[];
  bookmarkedModules: string[];
  readingProgress: Record<string, number>;
  quizScores: Record<string, number>;
  lastModuleId: string;
  lastStudiedAt?: string;
  onOpenModule: (moduleId: string) => void;
  onToggleBookmark: (moduleId: string) => void;
  onOpenSync: () => void;
  onOpenLabs: () => void;
  onOpenGlossary: () => void;
  onResetProgress: () => void;
}

const GOLDEN_RULES = [
  {
    num: '01',
    title: 'AI คือเครื่องจักรความน่าจะเป็น ไม่ใช่สารานุกรมความจริง',
    desc: 'ทุกคำตอบเกิดจากการคำนวณลำดับคำที่สมเหตุสมผลที่สุด จึงต้องมี Grounding และตรวจสอบข้อมูลสำคัญกับแหล่งอ้างอิงจริงเสมอ',
  },
  {
    num: '02',
    title: 'ประสิทธิภาพระบบจริง = ตัวโมเดล (Model) × ระบบครอบ (Harness)',
    desc: 'โมเดลที่ฉลาดจะทำงานซับซ้อนสำเร็จได้จริง ต้องมี Harness ที่ดีคอยจัดการ Context, เครื่องมือ (ACI), Sandbox และรัน Verification Loop',
  },
  {
    num: '03',
    title: 'ห้ามปรับระบบ AI โดยไม่มีชุดทดสอบ Evals วัดผล',
    desc: 'การลองถามเอง 2–3 ข้อ (Vibe Check) มักซ่อนบั๊ก Regression — จงสร้างชุดโจทย์จริงตรวจด้วย Code Assertions คู่กับ LLM-as-a-Judge',
  },
  {
    num: '04',
    title: 'ปกป้องข้อมูลลับ แยก Sandbox และกั้น Human-in-the-Loop',
    desc: 'ระวังภัย Indirect Prompt Injection เมื่อต่อเครื่องมือภายนอก และให้มนุษย์กดอนุมัติทุกการกระทำของ Agent ที่ย้อนกลับไม่ได้',
  },
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  completedModules,
  bookmarkedModules,
  readingProgress,
  quizScores,
  lastModuleId,
  lastStudiedAt,
  onOpenModule,
  onToggleBookmark,
  onOpenSync,
  onOpenLabs,
  onOpenGlossary,
  onResetProgress,
}) => {
  const [filterTrack, setFilterTrack] = useState<LevelId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const totalModules = ALL_MODULES.length;
  const completedCount = completedModules.length;
  const inProgressCount = ALL_MODULES.filter(
    (m) => !completedModules.includes(m.id) && (readingProgress[m.id] ?? 0) >= 5
  ).length;
  const bookmarkedCount = bookmarkedModules.length;
  const progressPct = Math.round((completedCount / totalModules) * 100);
  const totalMinutes = ALL_MODULES.reduce((sum, m) => sum + m.durationMin, 0);

  const totalQuizEarned = Object.values(quizScores).reduce((a, b) => a + b, 0);
  const totalQuizMax = ALL_MODULES.reduce((sum, m) => sum + m.quiz.length, 0);

  const resumeModule =
    ALL_MODULES.find((m) => m.id === lastModuleId) ||
    ALL_MODULES.find((m) => !completedModules.includes(m.id)) ||
    ALL_MODULES[0];
  const resumePct = readingProgress[resumeModule.id] ?? 0;
  const hasAnyActivity = completedCount > 0 || inProgressCount > 0 || Boolean(lastStudiedAt);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingModuleIds = useMemo(() => {
    if (!normalizedQuery) return null;
    const set = new Set<string>();
    for (const mod of ALL_MODULES) {
      const haystack = [
        mod.code,
        mod.title,
        mod.subtitle,
        ...mod.keyTakeaways,
        ...mod.sections.map((s) => s.heading),
      ]
        .join(' ')
        .toLowerCase();
      if (haystack.includes(normalizedQuery)) {
        set.add(mod.id);
      }
    }
    return set;
  }, [normalizedQuery]);

  const displayedTracks =
    filterTrack === 'all'
      ? LEARNING_TRACKS
      : LEARNING_TRACKS.filter((t) => t.id === filterTrack);

  return (
    <div className="space-y-12 pb-16">
      {/* Asymmetric Editorial Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:p-12 shadow-[var(--shadow-card)]">
        <div className="absolute inset-0 bg-editorial-grid opacity-35 pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] text-xs font-mono font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              COMPLETE 2026 AI CURRICULUM · {LEARNING_TRACKS.length} TRACKS · {totalModules} MODULES
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.18]">
              ทุกเรื่องที่ควรรู้เกี่ยวกับ{' '}
              <span className="text-[var(--accent-primary)] underline decoration-2 underline-offset-6">
                AI & Harness ยุคใหม่
              </span>{' '}
              ตั้งแต่พื้นฐานสู่สถาปัตยกรรมใช้งานจริง
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              ครอบคลุมครบทุกมิติ: พื้นฐาน AI / ML / GenAI, การสั่งงาน Prompt & MCP Agents, เบื้องหลัง
              Tokens / Transformers / RAG / MoE / Quantization, วิศวกรรม{' '}
              <strong className="text-[var(--text-primary)]">
                Agent Harness, Context Engineering, Skills & AI Evals
              </strong>{' '}
              ไปจนถึง World Models, Robotics และความปลอดภัย
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenModule(resumeModule.id)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white font-semibold text-sm sm:text-base shadow-sm transition cursor-pointer"
              >
                {hasAnyActivity
                  ? `เรียนต่อ: บทที่ ${resumeModule.code}${
                      !completedModules.includes(resumeModule.id) && resumePct >= 5
                        ? ` (${resumePct}%)`
                        : ''
                    }`
                  : 'เริ่มเรียนบทที่ 1.1 เลย'}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenLabs}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] font-semibold text-sm sm:text-base transition cursor-pointer"
              >
                <FlaskConical className="w-4 h-4 text-[var(--accent-teal)]" />
                ห้องทดลอง AI Lab (10 การทดลอง)
              </button>
            </div>
          </div>

          {/* Right Column: Live Learner Monograph Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  LEARNER DASHBOARD · ความคืบหน้าของคุณ
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenSync}
                    className="text-xs font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Smartphone className="w-3 h-3" /> ซิงก์ข้ามเครื่อง
                  </button>
                  {hasAnyActivity && (
                    <button
                      type="button"
                      onClick={onResetProgress}
                      className="text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> รีเซ็ต
                    </button>
                  )}
                </div>
              </div>

              {lastStudiedAt && (
                <div className="text-[11px] text-[var(--text-muted)] -mt-3">
                  เรียนล่าสุด: {formatThaiDateTime(lastStudiedAt)} · บทที่ {resumeModule.code}
                </div>
              )}

              <div className="flex items-end justify-between">
                <div>
                  <div className="text-4xl font-bold font-mono text-[var(--text-primary)]">
                    {progressPct}%
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                    เรียนจบแล้ว {completedCount} จาก {totalModules} บทเรียน
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold font-mono text-[var(--accent-teal)]">
                    {totalQuizEarned}/{totalQuizMax}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">คะแนน Quiz สะสม</div>
                </div>
              </div>

              <div className="w-full h-3 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-teal)] transition-all duration-500 rounded-full"
                  style={{ width: `${Math.max(progressPct, 3)}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <div className="text-xs text-[var(--text-muted)]">เวลารวม</div>
                  <div className="text-sm font-bold font-mono text-[var(--text-primary)] mt-0.5">
                    ~{totalMinutes} นาที
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <div className="text-xs text-[var(--text-muted)]">Interactive Labs</div>
                  <div className="text-sm font-bold font-mono text-[var(--accent-primary)] mt-0.5">
                    10 ห้องทดลอง
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <div className="text-xs text-[var(--text-muted)]">คลังคำศัพท์</div>
                  <button
                    type="button"
                    onClick={onOpenGlossary}
                    className="text-sm font-bold font-mono text-[var(--accent-teal)] hover:underline mt-0.5 cursor-pointer"
                  >
                    {GLOSSARY_TERMS.length} คำสำคัญ →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Role Selector / Persona Guide */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onOpenModule('mod-1-1')}
          className="text-left p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold">
              เริ่มต้นจากศูนย์
            </span>
            <Compass className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">มือใหม่อยากเข้าใจภาพรวม</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            เริ่มที่ Track 01 ปูรากฐาน AI / ML / GenAI และวิธีที่โมเดลเรียนรู้จากข้อมูล
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenModule('mod-2-1')}
          className="text-left p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-teal)] transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-semibold">
              ใช้งานจริงทันที
            </span>
            <BookOpen className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-teal)]" />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">คนทำงานสาย Prompt & Agents</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            เริ่มที่ Track 02 ฝึกโครงสร้าง Prompt RCTF, MCP และประยุกต์เข้ากับสายงาน
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenModule('mod-3-1')}
          className="text-left p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-amber)] transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] font-semibold">
              เบื้องหลัง LLM
            </span>
            <Terminal className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-amber)]" />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">เจาะลึก Tokens, RAG & MoE</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            เปิดฝาเครื่องที่ Track 03 ดูกลไก Transformer, RAG, Quantization และ Prompt Caching
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenModule('mod-4-1')}
          className="text-left p-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold">
              ไฮไลต์ยุค 2026
            </span>
            <Cpu className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">วิศวกรรม Harness, Skills & Evals</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            กระโดดไป Track 04 เจาะระบบครอบเอเจนต์, Context Engineering, Subagents และการวัดผลจริง
          </p>
        </button>
      </section>

      {/* Curriculum Roadmap Section */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
              STRUCTURED LEARNING PATH
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
              หลักสูตรครบทั้ง {LEARNING_TRACKS.length} ระดับ ({totalModules} บทเรียนหลัก)
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center">
            <div className="relative min-w-64">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาบทเรียน เช่น Harness, Evals, MoE, RAG..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
              />
            </div>

            {/* Track Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFilterTrack('all')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  filterTrack === 'all'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                ทั้งหมด ({totalModules})
              </button>
              {LEARNING_TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFilterTrack(t.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    filterTrack === t.id
                      ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  Track {t.number}
                </button>
              ))}
            </div>
            {/* Status Filter Strip */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'ทุกสถานะ' },
                  { id: 'in-progress', label: `กำลังเรียนค้างไว้ (${inProgressCount})` },
                  { id: 'bookmarked', label: `บุ๊กมาร์ก (${bookmarkedCount})` },
                  { id: 'todo', label: `ยังไม่เริ่ม (${totalModules - completedCount - inProgressCount})` },
                  { id: 'completed', label: `เรียนจบแล้ว (${completedCount})` },
                ] as { id: StatusFilter; label: string }[]
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                    statusFilter === st.id
                      ? 'bg-[var(--accent-teal)] text-white border-[var(--accent-teal)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {displayedTracks.map((track) => {
            const allTrackModules = getModulesByTrack(track.id);
            const modules = allTrackModules.filter((m) => {
              if (matchingModuleIds && !matchingModuleIds.has(m.id)) return false;
              const isDone = completedModules.includes(m.id);
              const pct = readingProgress[m.id] ?? 0;
              const isInProg = !isDone && pct >= 5;
              if (statusFilter === 'completed') return isDone;
              if (statusFilter === 'in-progress') return isInProg;
              if (statusFilter === 'bookmarked') return bookmarkedModules.includes(m.id);
              if (statusFilter === 'todo') return !isDone && !isInProg;
              return true;
            });

            if (modules.length === 0) return null;

            const trackDone = allTrackModules.filter((m) => completedModules.includes(m.id)).length;

            return (
              <div
                key={track.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] text-[var(--accent-primary)] border border-[var(--border-strong)]">
                        TRACK {track.number}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {track.englishTitle}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                      {track.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">{track.description}</p>
                  </div>

                  <div className="shrink-0 flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] self-start md:self-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                    สำเร็จ {trackDone}/{allTrackModules.length} บท
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 ${
                    modules.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-3'
                  } gap-4`}
                >
                  {modules.map((mod) => {
                    const isDone = completedModules.includes(mod.id);
                    const isBookmarked = bookmarkedModules.includes(mod.id);
                    const readPct = readingProgress[mod.id] ?? 0;
                    const isInProg = !isDone && readPct >= 5;
                    const score = quizScores[mod.id];

                    return (
                      <div
                        key={mod.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => onOpenModule(mod.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onOpenModule(mod.id);
                          }
                        }}
                        className={`text-left rounded-xl border p-5 flex flex-col justify-between gap-4 transition group cursor-pointer ${
                          isDone
                            ? 'bg-[var(--bg-canvas)] border-[var(--accent-teal)]/50 hover:border-[var(--accent-teal)]'
                            : isInProg
                            ? 'bg-[var(--bg-canvas)] border-[var(--accent-amber)]/60 hover:border-[var(--accent-amber)]'
                            : 'bg-[var(--bg-canvas)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)]'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                              บทที่ {mod.code}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {mod.simulator && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] font-semibold">
                                  <FlaskConical className="w-2.5 h-2.5" /> LAB
                                </span>
                              )}
                              {isDone && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-semibold">
                                  <CheckCircle2 className="w-2.5 h-2.5" /> จบแล้ว
                                </span>
                              )}
                              {isInProg && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] font-semibold">
                                  อ่าน {readPct}%
                                </span>
                              )}
                              <button
                                type="button"
                                aria-label={isBookmarked ? 'นำออกจากบุ๊กมาร์ก' : 'บุ๊กมาร์กบทนี้'}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleBookmark(mod.id);
                                }}
                                className="p-1 rounded-md hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] cursor-pointer"
                              >
                                <Bookmark
                                  className={`w-3.5 h-3.5 ${
                                    isBookmarked
                                      ? 'text-[var(--accent-amber)] fill-[var(--accent-amber)]'
                                      : ''
                                  }`}
                                />
                              </button>
                            </div>
                          </div>

                          <h4 className="font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition leading-snug">
                            {mod.title}
                          </h4>
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                            {mod.subtitle}
                          </p>

                          {isInProg && (
                            <div className="w-full h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                              <div
                                className="h-full bg-[var(--accent-amber)] rounded-full"
                                style={{ width: `${readPct}%` }}
                              />
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {mod.durationMin} นาที
                          </span>
                          {score !== undefined ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[var(--accent-teal)] font-semibold">
                              <Award className="w-3.5 h-3.5" /> Quiz {score}/{mod.quiz.length}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] group-hover:translate-x-0.5 transition">
                              {isInProg ? 'เรียนต่อ' : 'เข้าเรียน'} <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {matchingModuleIds && matchingModuleIds.size === 0 && (
            <div className="p-10 text-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm text-[var(--text-muted)]">
              ไม่พบบทเรียนที่ตรงกับคำว่า “{searchQuery}” — ลองค้นในหน้า{' '}
              <button
                type="button"
                onClick={onOpenGlossary}
                className="text-[var(--accent-primary)] font-semibold underline cursor-pointer"
              >
                คลังคำศัพท์ AI ({GLOSSARY_TERMS.length} คำ)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4 Golden Principles Cheat Sheet */}
      <section className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-6 sm:p-9 space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[var(--accent-teal)]">
          <ShieldCheck className="w-4 h-4" />
          CORE AI & HARNESS PRINCIPLES · 4 กฎเหล็กที่คนทำงานยุค AI ควรจำขึ้นใจ
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GOLDEN_RULES.map((rule) => (
            <div
              key={rule.num}
              className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                PRINCIPLE {rule.num}
              </div>
              <h3 className="font-bold text-base text-[var(--text-primary)]">{rule.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {rule.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
