import React, { useMemo, useState } from 'react';
import { FlaskConical, Search, BookOpen, ArrowRight } from 'lucide-react';
import { SimulatorType } from '../data/types';
import { ConceptSimulator, SIMULATOR_META } from './simulators/ConceptSimulator';
import { GLOSSARY_TERMS } from '../data/glossary';
import { ALL_MODULES } from '../data/curriculum';

/* ============================================================================
 * Interactive AI Lab Hub (All 8 Simulators in One Workbench)
 * ========================================================================== */
const LAB_ITEMS: { type: SimulatorType; shortName: string; relatedModuleId: string }[] = [
  { type: 'gradient-descent', shortName: '1. Gradient Descent & Loss', relatedModuleId: 'mod-1-4' },
  { type: 'attention-heatmap', shortName: '2. Transformer Attention', relatedModuleId: 'mod-3-5' },
  { type: 'harness-workbench', shortName: '3. Agent Harness Workbench', relatedModuleId: 'mod-4-1' },
  { type: 'evals-judge', shortName: '4. AI Evals & Regression', relatedModuleId: 'mod-4-4' },
  { type: 'ai-layers', shortName: '5. ลำดับชั้น AI/ML/GenAI', relatedModuleId: 'mod-1-1' },
  { type: 'prompt-builder', shortName: '6. ประกอบร่าง Prompt RCTF', relatedModuleId: 'mod-2-1' },
  { type: 'agent-loop', shortName: '7. วงจรคิด AI Agent', relatedModuleId: 'mod-2-2' },
  { type: 'tokenizer', shortName: '8. Tokenizer ไทย/อังกฤษ', relatedModuleId: 'mod-3-1' },
  { type: 'temperature', shortName: '9. Temperature & Sampling', relatedModuleId: 'mod-3-2' },
  { type: 'rag-pipeline', shortName: '10. ระบบค้นคืนเอกสาร RAG', relatedModuleId: 'mod-3-3' },
];

export const LabsHubView: React.FC<{ onOpenModule: (moduleId: string) => void }> = ({
  onOpenModule,
}) => {
  const [selectedLab, setSelectedLab] = useState<SimulatorType>('harness-workbench');
  const activeItem = LAB_ITEMS.find((i) => i.type === selectedLab) ?? LAB_ITEMS[0];
  const relatedMod = ALL_MODULES.find((m) => m.id === activeItem.relatedModuleId);

  return (
    <div className="space-y-8 pb-16">
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-9 space-y-3 shadow-[var(--shadow-card)]">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent-primary)]">
          <FlaskConical className="w-4 h-4" />
          INTERACTIVE AI WORKBENCH · ห้องทดลองจำลองกลไก AI & HARNESS (10 LABS)
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          เข้าใจ AI และระบบ Harness ด้วยการลองปรับพารามิเตอร์ด้วยตัวเอง
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
          เลือกหัวข้อการทดลองด้านล่างเพื่อทดสอบการเปิด/ปิดชิ้นส่วนของ Agent Harness, รันชุดข้อสอบ AI
          Evals, หั่นคำ Tokenizer ภาษาไทย, ปรับค่า Temperature หรือเปรียบเทียบระบบ RAG
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-3">
          {LAB_ITEMS.map((item) => {
            const active = item.type === selectedLab;
            return (
              <button
                key={item.type}
                type="button"
                onClick={() => setSelectedLab(item.type)}
                className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)] shadow-xs'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="font-bold text-xs sm:text-sm">{item.shortName}</div>
                <div
                  className={`text-[10px] font-mono mt-0.5 line-clamp-1 ${
                    active ? 'text-white/85' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {SIMULATOR_META[item.type].badge}
                </div>
              </button>
            );
          })}
        </div>
      </header>

      <ConceptSimulator type={selectedLab} />

      {relatedMod && (
        <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[var(--text-muted)]">
              อยากอ่านคำอธิบายเชิงลึกของการทดลองนี้?
            </div>
            <div className="font-bold text-base text-[var(--text-primary)] mt-0.5">
              บทที่ {relatedMod.code}: {relatedMod.title}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenModule(relatedMod.id)}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--accent-teal)] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            เปิดอ่านบทเรียนนี้ <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * Searchable AI Glossary View
 * ========================================================================== */
const CATEGORIES = [
  'ทั้งหมด',
  'Harness & Evals',
  'พื้นฐาน AI',
  'LLM & Inference',
  'การใช้งาน & Agents',
  'ความปลอดภัย & Frontier',
] as const;

export const GlossaryView: React.FC<{ onOpenModule: (moduleId: string) => void }> = ({
  onOpenModule,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('ทั้งหมด');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchCat = category === 'ทั้งหมด' || item.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.thaiName.toLowerCase().includes(q) ||
        item.shortDef.toLowerCase().includes(q) ||
        (item.analogy && item.analogy.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-8 pb-16">
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-9 space-y-5 shadow-[var(--shadow-card)]">
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-teal)] font-semibold">
            ESSENTIAL AI & HARNESS LEXICON · พจนานุกรมคำศัพท์ AI ฉบับเข้าใจง่าย
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            คลังคำศัพท์เทคนิคที่คนทำงานและนักพัฒนา AI ต้องรู้ ({GLOSSARY_TERMS.length} คำสำคัญ)
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            ครอบคลุมตั้งแต่ศัพท์พื้นฐาน, โครงสร้าง LLM, วิศวกรรม Harness & Context, ระบบวัดผล Evals
            ไปจนถึง World Models และความปลอดภัย
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาคำศัพท์ เช่น Harness, Context Rot, Evals, MoE, Quantization, MCP, VLA..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  category === cat
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
          ไม่พบคำศัพท์ที่ตรงกับ “{query}” — ลองค้นด้วยคำอื่นหรือเลือกหมวดหมู่ “ทั้งหมด”
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.term}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[var(--shadow-card)]"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)] font-medium">
                    {item.category}
                  </span>
                  {item.relatedModuleId && (
                    <button
                      type="button"
                      onClick={() => onOpenModule(item.relatedModuleId!)}
                      className="text-xs font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      อ่านในบทเรียน <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.term}</h3>
                  <div className="text-xs font-medium text-[var(--accent-teal)]">
                    {item.thaiName}
                  </div>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.shortDef}
                </p>
              </div>

              {item.analogy && (
                <div className="p-3 rounded-xl bg-[var(--bg-subtle)]/80 border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] leading-relaxed">
                  <span className="font-bold text-[var(--accent-amber)] mr-1">เปรียบเทียบง่ายๆ:</span>
                  {item.analogy}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
