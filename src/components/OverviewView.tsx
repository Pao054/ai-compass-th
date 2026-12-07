import React, { useState } from 'react';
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
} from 'lucide-react';
import { ALL_MODULES, LEARNING_TRACKS, getModulesByTrack } from '../data/curriculum';
import { LevelId } from '../data/types';

interface OverviewViewProps {
  completedModules: string[];
  quizScores: Record<string, number>;
  lastModuleId: string;
  onOpenModule: (moduleId: string) => void;
  onOpenLabs: () => void;
  onOpenGlossary: () => void;
  onResetProgress: () => void;
}

const GOLDEN_RULES = [
  {
    num: '01',
    title: 'AI คือเครื่องจักรความน่าจะเป็น ไม่ใช่สารานุกรมความจริง',
    desc: 'ทุกคำตอบเกิดจากการคำนวณลำดับคำที่สมเหตุสมผลที่สุด จึงต้องตรวจสอบข้อมูลสำคัญ (กฎหมาย การเงิน การแพทย์) กับแหล่งอ้างอิงจริงเสมอ',
  },
  {
    num: '02',
    title: 'คุณภาพคำตอบ = คุณภาพของบริบทที่คุณป้อน',
    desc: 'ระบุบทบาท บริบท เป้าหมาย รูปแบบผลลัพธ์ และตัวอย่าง (Few-Shot) แทนการพิมพ์คำสั่งสั้นๆ แล้วหวังให้ AI อ่านใจ',
  },
  {
    num: '03',
    title: 'เชื่อมข้อมูลองค์กรด้วย RAG ก่อนคิดทำ Fine-Tuning',
    desc: 'หากอยากให้ AI ตอบข้อมูลภายในที่อัปเดตสดใหม่ การค้นคืนเอกสารแนบในบริบท (RAG) แม่นยำและประหยัดกว่าการฝึกโมเดลใหม่',
  },
  {
    num: '04',
    title: 'ปกป้องข้อมูลส่วนบุคคลและกั้น Human-in-the-Loop',
    desc: 'ไม่ส่งข้อมูลลับขึ้น Public Chat ที่ไม่ได้ตั้งค่าความเป็นส่วนตัว และให้มนุษย์กดอนุมัติทุกการกระทำของ AI Agent ที่ย้อนกลับไม่ได้',
  },
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  completedModules,
  quizScores,
  lastModuleId,
  onOpenModule,
  onOpenLabs,
  onOpenGlossary,
  onResetProgress,
}) => {
  const [filterTrack, setFilterTrack] = useState<LevelId | 'all'>('all');

  const totalModules = ALL_MODULES.length;
  const completedCount = completedModules.length;
  const progressPct = Math.round((completedCount / totalModules) * 100);
  const totalMinutes = ALL_MODULES.reduce((sum, m) => sum + m.durationMin, 0);

  const totalQuizEarned = Object.values(quizScores).reduce((a, b) => a + b, 0);
  const totalQuizMax = ALL_MODULES.reduce((sum, m) => sum + m.quiz.length, 0);

  const resumeModule =
    ALL_MODULES.find((m) => m.id === lastModuleId) ||
    ALL_MODULES.find((m) => !completedModules.includes(m.id)) ||
    ALL_MODULES[0];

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
              COMPLETE AI CURRICULUM · 4 TRACKS · 12 INTERACTIVE MODULES
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.18]">
              ทุกเรื่องที่ควรรู้เกี่ยวกับ{' '}
              <span className="text-[var(--accent-primary)] underline decoration-2 underline-offset-6">
                AI ยุคใหม่
              </span>{' '}
              ตั้งแต่พื้นฐานสู่เบื้องหลังการทำงานจริง
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              เรียนรู้แบบเป็นระบบไม่ต้องงมเอง: เข้าใจความต่างของ AI / ML / GenAI, สั่งงานด้วย Prompt &
              AI Agents ระดับมืออาชีพ, เปิดฝาเครื่องดู Tokens / Transformers / RAG ไปจนถึงความปลอดภัยและทักษะอนาคต
              พร้อมห้องทดลองจำลองการทำงานจริงในเบราว์เซอร์
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenModule(resumeModule.id)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white font-semibold text-sm sm:text-base shadow-sm transition cursor-pointer"
              >
                {completedCount > 0 ? `เรียนต่อ: บทที่ ${resumeModule.code}` : 'เริ่มเรียนบทที่ 1.1 เลย'}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenLabs}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] font-semibold text-sm sm:text-base transition cursor-pointer"
              >
                <FlaskConical className="w-4 h-4 text-[var(--accent-teal)]" />
                ลองเล่นห้องทดลอง AI Lab (6 การทดลอง)
              </button>
            </div>
          </div>

          {/* Right Column: Live Learner Monograph Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  LEARNER DASHBOARD · ความคืบหน้าของคุณ
                </span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={onResetProgress}
                    className="text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> รีเซ็ต
                  </button>
                )}
              </div>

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
                    6 ห้องทดลอง
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <div className="text-xs text-[var(--text-muted)]">คลังคำศัพท์</div>
                  <button
                    type="button"
                    onClick={onOpenGlossary}
                    className="text-sm font-bold font-mono text-[var(--accent-teal)] hover:underline mt-0.5 cursor-pointer"
                  >
                    28 คำสำคัญ →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Role Selector /Persona Guide */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
          <h3 className="font-bold text-base text-[var(--text-primary)]">มือใหม่อยากเข้าใจภาพรวมทั้งหมด</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            เริ่มที่ Track 01 เพื่อจัดระเบียบพื้นฐาน AI / ML / GenAI แล้วไล่เรียงตามลำดับจนครบ
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenModule('mod-2-1')}
          className="text-left p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-teal)] transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-semibold">
              เน้นใช้งานจริงทันที
            </span>
            <BookOpen className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-teal)]" />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">คนทำงานอยากสั่ง AI & Agents ให้เก่งขึ้น</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            กระโดดไป Track 02 เพื่อฝึกสูตร Prompt RCTF, วงจร AI Agents และ Track 04 เรื่องข้อควรระวัง
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenModule('mod-3-1')}
          className="text-left p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-amber)] transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] font-semibold">
              สาย Builder / Dev
            </span>
            <Terminal className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-amber)]" />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">อยากเข้าใจเบื้องหลัง LLM, Tokens & RAG</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            เจาะลึก Track 03 เปิดฝาเครื่องดู Tokenization, Self-Attention, Temperature และการเชื่อมข้อมูลองค์กร
          </p>
        </button>
      </section>

      {/* Curriculum Roadmap Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
              STRUCTURED LEARNING PATH
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
              หลักสูตรครบทั้ง 4 ระดับ (12 บทเรียนหลัก)
            </h2>
          </div>

          {/* Track Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setFilterTrack('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                filterTrack === 'all'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              ทั้งหมด (12)
            </button>
            {LEARNING_TRACKS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilterTrack(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  filterTrack === t.id
                    ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                Track {t.number}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {displayedTracks.map((track) => {
            const modules = getModulesByTrack(track.id);
            const trackDone = modules.filter((m) => completedModules.includes(m.id)).length;

            return (
              <div
                key={track.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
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
                    สำเร็จ {trackDone}/{modules.length} บท
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {modules.map((mod) => {
                    const isDone = completedModules.includes(mod.id);
                    const score = quizScores[mod.id];

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => onOpenModule(mod.id)}
                        className={`text-left rounded-xl border p-5 flex flex-col justify-between gap-4 transition group cursor-pointer ${
                          isDone
                            ? 'bg-[var(--bg-canvas)] border-[var(--accent-teal)]/50 hover:border-[var(--accent-teal)]'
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
                            </div>
                          </div>

                          <h4 className="font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition leading-snug">
                            {mod.title}
                          </h4>
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                            {mod.subtitle}
                          </p>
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
                              เข้าเรียน <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 Golden Principles Cheat Sheet */}
      <section className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-6 sm:p-9 space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[var(--accent-teal)]">
          <ShieldCheck className="w-4 h-4" />
          CORE AI LITERACY · 4 กฎเหล็กที่ควรจำขึ้นใจในยุค AI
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
