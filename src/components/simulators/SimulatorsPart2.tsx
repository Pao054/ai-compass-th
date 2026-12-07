import React, { useState } from 'react';
import { Check, Play, RotateCcw, Database, Bot, FileCheck2, ShieldAlert } from 'lucide-react';

/* ============================================================================
 * 4. Prompt Engineering RCTF Interactive Builder
 * ========================================================================== */
const PROMPT_BLOCKS = [
  {
    id: 'role',
    badge: 'R — Role',
    label: 'กำหนดบทบาทผู้เชี่ยวชาญ',
    snippet: '[บทบาท] คุณคือที่ปรึกษาการเงินส่วนบุคคลที่เชี่ยวชาญการอธิบายเรื่องภาษีให้พนักงานออฟฟิศรุ่นใหม่เข้าใจง่าย',
  },
  {
    id: 'context',
    badge: 'C — Context',
    label: 'ระบุบริบทและกลุ่มเป้าหมาย',
    snippet: '[บริบท] ผู้อ่านคือเด็กจบใหม่ทำงานปีแรก เงินเดือน 28,000 บาท ยังไม่เคยยื่นภาษีออนไลน์มาก่อนและกลัวคำศัพท์กฎหมาย',
  },
  {
    id: 'format',
    badge: 'F — Format & Constraints',
    label: 'กำหนดรูปแบบและข้อห้าม',
    snippet: '[รูปแบบ & ข้อห้าม] สรุปเป็นเช็กลิสต์ 4 ขั้นตอนสั้นๆ พร้อมตารางสิ่งที่ลดหย่อนได้ ห้ามใช้ศัพท์กฎหมายยืดยาว และความยาวไม่เกิน 180 คำ',
  },
  {
    id: 'fewshot',
    badge: 'Few-Shot',
    label: 'แนบตัวอย่างโทนภาษา',
    snippet: '[ตัวอย่างโทนภาษา] "ขั้นที่ 1: เช็กสลิปเงินเดือนทั้งปี (ใบ 50 ทวิ) — เอกสารแผ่นนี้คือใบสรุปว่าบริษัทหักภาษีล่วงหน้าไปแล้วกี่บาท"',
  },
];

export const PromptBuilderSimulator: React.FC = () => {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    role: true,
    context: true,
    format: false,
    fewshot: false,
  });

  const toggle = (id: string) =>
    setEnabled((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

  const activeCount = Object.values(enabled).filter(Boolean).length;
  const score = 20 + activeCount * 20;

  const assembledPrompt = [
    enabled.role && PROMPT_BLOCKS[0].snippet,
    enabled.context && PROMPT_BLOCKS[1].snippet,
    '[ภารกิจ] ช่วยเขียนคำแนะนำการเตรียมตัวยื่นภาษีเงินได้บุคคลธรรมดาครั้งแรก',
    enabled.format && PROMPT_BLOCKS[2].snippet,
    enabled.fewshot && PROMPT_BLOCKS[3].snippet,
  ]
    .filter(Boolean)
    .join('\n\n');

  const simulatedOutput = (() => {
    if (activeCount === 0) {
      return 'การยื่นภาษีเงินได้บุคคลธรรมดาตามประมวลรัษฎากร มาตรา 56 ผู้มีเงินได้พึงประเมินตามมาตรา 40(1)-(8) ต้องยื่นแบบ ภ.ง.ด.90 หรือ ภ.ง.ด.91 ภายในเดือนมีนาคมของทุกปี โดยนำเงินได้สุทธิหลังหักค่าใช้จ่ายและค่าลดหย่อนมาคำนวณตามอัตราภาษีก้าวหน้า 5%-35%... (คำตอบกว้างเป็นตำรากฎหมาย อ่านแล้วไม่รู้ต้องเริ่มกดตรงไหน)';
    }
    if (activeCount <= 2) {
      return 'สวัสดีมนุษย์เงินเดือนปีแรก! สำหรับเงินเดือน 28,000 บาท (รายได้รวมปีละ 336,000 บาท) คุณมีหน้าที่ต้องยื่นแบบภาษีแม้หลังหักลดหย่อนพื้นฐานและประกันสังคมแล้วอาจเสียภาษีจริงน้อยมากหรือเป็นศูนย์ สิ่งที่ต้องเตรียมคือใบ 50 ทวิจากฝ่าย HR และเข้าเว็บกรมสรรพากรเพื่อกรอกข้อมูลออนไลน์... (เข้าใจง่ายขึ้นตรงกลุ่มเป้าหมาย แต่ยังเป็นย่อหน้ายาว ไม่มีตารางเช็กลิสต์)';
    }
    return `คู่มือยื่นภาษีปีแรกฉบับมนุษย์เงินเดือน 28,000 บาท (อ่านจบทำตามได้ใน 10 นาที)

• ขั้นที่ 1: ขอใบ "50 ทวิ" จาก HR — ใบสรุปรายได้และภาษีที่ถูกหักไว้ทั้งปี
• ขั้นที่ 2: รวบรวมสิทธิ์ลดหย่อนที่มีอยู่แล้วอัตโนมัติ
• ขั้นที่ 3: เข้าเว็บ D-MyTax กรมสรรพากร ระบบจะดึงข้อมูลส่วนใหญ่ให้อัตโนมัติ
• ขั้นที่ 4: ตรวจยอดแล้วกดยืนยันภายใน 8 เม.ย. (ถ้าถูกหักไว้เกิน ได้เงินคืนเข้าพร้อมเพย์!)

| รายการลดหย่อนยอดฮิต | สิทธิ์สูงสุด |
|---|---|
| ค่าลดหย่อนส่วนตัว + ค่าใช้จ่ายเงินเดือน | 160,000 บาท |
| เงินสมทบประกันสังคม | ตามที่จ่ายจริง (สูงสุด 9,000 บาท) |`;
  })();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PROMPT_BLOCKS.map((b) => {
          const isOn = enabled[b.id];
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => toggle(b.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                isOn
                  ? 'bg-[var(--accent-teal)] text-white border-[var(--accent-teal)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              <span className={`w-3.5 h-3.5 rounded-xs flex items-center justify-center border ${isOn ? 'border-white bg-white/20' : 'border-[var(--border-strong)]'}`}>
                {isOn && <Check className="w-2.5 h-2.5" />}
              </span>
              {b.badge}: {b.label}
            </button>
          );
        })}
      </div>

      {/* Prompt Quality Bar */}
      <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="font-semibold text-[var(--text-primary)]">ความชัดเจนของโครงสร้างคำสั่ง (Prompt Specificity)</span>
          <span className="font-mono font-bold text-[var(--accent-primary)]">{score}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent-primary)] transition-all duration-300"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
            คำสั่งที่ส่งให้โมเดล (Assembled Prompt)
          </div>
          <pre className="text-xs leading-relaxed whitespace-pre-wrap font-mono">{assembledPrompt}</pre>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-teal)] font-semibold">
            ผลลัพธ์ที่ได้จาก AI (Simulated Output)
          </div>
          <pre className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans text-[var(--text-primary)]">
            {simulatedOutput}
          </pre>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. AI Agent ReAct Loop Step-by-Step Simulator
 * ========================================================================== */
const AGENT_STEPS = [
  {
    phase: '1. Thought (วางแผน)',
    badge: 'REASONING',
    detail: 'ผู้ใช้ถามว่า "ออเดอร์ #TH-8841 ของฉันขอคืนเงินได้ไหม?" → โมเดลวิเคราะห์ว่าต้องรู้วันสั่งซื้อ สถานะสินค้า และนโยบายคืนเงินก่อน จึงยังไม่เดาคำตอบทันที',
    code: 'Plan: เรียกเครื่องมือ get_order_status("#TH-8841") เพื่อดูข้อมูลจริงจากฐานข้อมูล',
  },
  {
    phase: '2. Tool Call & Observation (ดึงข้อมูลจริง)',
    badge: 'TOOL EXECUTION',
    detail: 'ระบบรัน API ฐานข้อมูลร้านค้าและส่งข้อมูล JSON กลับมาให้โมเดลอ่านใน Context',
    code: 'get_order_status("#TH-8841") → { "item": "Mechanical Keyboard", "delivered_days_ago": 5, "condition": "unopened" }',
  },
  {
    phase: '3. Second Thought & Policy Check (ตรวจสอบเงื่อนไข)',
    badge: 'REASONING + TOOL',
    detail: 'ได้ข้อมูลว่าส่งถึงมือ 5 วันก่อนและยังไม่แกะกล่อง Agent จึงค้นหานโยบายการคืนสินค้าหมวดอุปกรณ์อิเล็กทรอนิกส์ต่อ',
    code: 'search_policy("electronics refund") → "สินค้าที่ยังไม่แกะซีลคืนเงินเต็มจำนวนได้ภายใน 14 วัน แต่ต้องให้เจ้าหน้าที่อนุมัติยอดเกิน 2,000 บาท"',
  },
  {
    phase: '4. Human-in-the-Loop & Final Response (ส่งคำตอบพร้อมร่างรายการ)',
    badge: 'SAFE ACTION',
    detail: 'Agent สรุปสิทธิ์คืนเงินชัดเจนและสร้างตั๋วคำขอคืนเงินรออนุมัติ โดยไม่กดโอนเงินออกเองโดยพลการ',
    code: 'คำตอบถึงลูกค้า: "ออเดอร์ #TH-8841 อยู่ในเกณฑ์คืนเงินเต็มจำนวนได้ครับ (ได้รับสินค้ามา 5 วัน ไม่เกินเกณฑ์ 14 วัน) ระบบได้สร้างคำขอ #RF-109 ส่งให้เจ้าหน้าที่กดอนุมัติเรียบร้อยแล้ว"',
  },
];

export const AgentLoopSimulator: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
          <Bot className="w-4 h-4 text-[var(--accent-primary)]" />
          โจทย์ผู้ใช้: “ออเดอร์ #TH-8841 ของฉันขอคืนเงินได้ไหม?”
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStepIndex(0)}
            className="px-3 py-1.5 rounded-lg text-xs border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> เริ่มใหม่
          </button>
          <button
            type="button"
            disabled={stepIndex >= AGENT_STEPS.length - 1}
            onClick={() => setStepIndex((s) => Math.min(s + 1, AGENT_STEPS.length - 1))}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] text-white disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" /> รันขั้นถัดไป ({stepIndex + 1}/{AGENT_STEPS.length})
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {AGENT_STEPS.map((st, idx) => {
          const isVisible = idx <= stepIndex;
          const isCurrent = idx === stepIndex;
          if (!isVisible) return null;
          return (
            <div
              key={st.phase}
              className={`p-4 rounded-xl border transition-all animate-enter ${
                isCurrent
                  ? 'bg-[var(--bg-surface)] border-[var(--accent-primary)] shadow-xs'
                  : 'bg-[var(--bg-surface)]/70 border-[var(--border-subtle)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-sm font-bold text-[var(--text-primary)]">{st.phase}</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-semibold">
                  {st.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mb-2">{st.detail}</p>
              <div className="p-2.5 rounded-lg bg-[var(--code-bg)] text-[var(--code-fg)] text-xs font-mono overflow-x-auto">
                {st.code}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 6. RAG vs Bare LLM Grounding Simulator
 * ========================================================================== */
export const RagPipelineSimulator: React.FC = () => {
  const [useRag, setUseRag] = useState(true);
  const [questionIdx, setQuestionIdx] = useState(0);

  const cases = [
    {
      q: 'พนักงานที่ทำงานครบ 2 ปี มีสิทธิ์ลาพักร้อนกี่วัน และสะสมข้ามปีได้กี่วันตามระเบียบบริษัทปี 2026?',
      retrieved:
        '📄 คู่มือสวัสดิการพนักงาน (ฉบับอัปเดต ม.ค. 2026) หมวด 4.2 หน้า 18:\n"พนักงานที่มีอายุงานตั้งแต่ 2 ปีขึ้นไปแต่ไม่ถึง 5 ปี ได้รับสิทธิ์วันลาพักร้อนประจำปี 12 วันทำการ และสามารถโอนสะสมวันลาที่เหลือไปใช้ในไตรมาสแรกของปีถัดไปได้สูงสุดไม่เกิน 5 วัน"',
      noRagAnswer:
        '⚠️ ตามกฎหมายแรงงานและแนวปฏิบัติทั่วไปของบริษัทส่วนใหญ่ พนักงานที่ทำงานครบ 2 ปีมักได้รับวันลาพักร้อนประมาณ 6–10 วันทำการ และบางบริษัทอาจอนุญาตให้สะสมข้ามปีได้ตามตกลงกับหัวหน้างาน... (โมเดลไม่รู้กฎภายในบริษัท จึงตอบค่าเฉลี่ยทั่วไปซึ่งผิดจากระเบียบจริง!)',
      ragAnswer:
        '✅ ตามคู่มือสวัสดิการพนักงานปี 2026 (หมวด 4.2 หน้า 18) พนักงานที่อายุงานครบ 2 ปี จะได้รับสิทธิ์ลาพักร้อน **12 วันทำการต่อปี** และสามารถโอนวันลาสะสมข้ามไปใช้ในไตรมาสที่ 1 ของปีถัดไปได้สูงสุด **ไม่เกิน 5 วัน** ครับ',
    },
    {
      q: 'แพ็กเกจซอฟต์แวร์รุ่น Pro Plan ของเรารองรับการส่งออกไฟล์รูปแบบใดบ้าง?',
      retrieved:
        '📄 เอกสาร Product Spec v3.4 หน้า 7:\n"Pro Plan รองรับการ Export รายงานเป็น PDF, CSV และ Parquet โดยตรง ส่วนการเชื่อมต่อ BigQuery Live Sync สงวนสิทธิ์เฉพาะแพ็กเกจ Enterprise เท่านั้น"',
      noRagAnswer:
        '⚠️ โดยปกติแพ็กเกจระดับ Pro Plan มักรองรับการส่งออกไฟล์มาตรฐาน เช่น Excel (.xlsx), PDF, CSV รวมถึงการเชื่อมต่อ API และ Google Sheets อัตโนมัติ... (เกิดอาการ Hallucination เผลอรับปากฟีเจอร์ที่ไม่มีในสินค้าจริง!)',
      ragAnswer:
        '✅ อ้างอิงจากเอกสาร Product Spec v3.4 (หน้า 7) แพ็กเกจ **Pro Plan** รองรับการส่งออกไฟล์ 3 รูปแบบคือ **PDF, CSV และ Parquet** เท่านั้น (หากลูกค้าต้องการใช้ BigQuery Live Sync จะต้องอัปเกรดเป็นแพ็กเกจ Enterprise ครับ)',
    },
  ];

  const activeCase = cases[questionIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {cases.map((c, idx) => (
            <button
              key={c.q}
              type="button"
              onClick={() => setQuestionIdx(idx)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                questionIdx === idx
                  ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              คำถามตัวอย่างที่ {idx + 1}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-lg p-1 bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => setUseRag(false)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
              !useRag ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
            }`}
          >
            ปิด RAG (ถาม LLM เปล่าๆ)
          </button>
          <button
            type="button"
            onClick={() => setUseRag(true)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
              useRag ? 'bg-[var(--accent-teal)] text-white' : 'text-[var(--text-secondary)]'
            }`}
          >
            เปิด RAG (ค้นฐานข้อมูลองค์กร)
          </button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
        <div className="text-xs font-mono text-[var(--text-muted)]">USER QUERY (คำถามภายในองค์กร)</div>
        <div className="text-sm font-semibold text-[var(--text-primary)]">“{activeCase.q}”</div>

        {useRag ? (
          <div className="p-3.5 rounded-lg bg-[var(--accent-teal-soft)] border border-[var(--accent-teal)]/30 space-y-1.5 animate-enter">
            <div className="text-xs font-mono font-semibold text-[var(--accent-teal)] flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" /> STEP 1: VECTOR & HYBRID RETRIEVAL (เอกสารที่ค้นเจอและแนบเข้า Prompt)
            </div>
            <p className="text-xs text-[var(--text-primary)] whitespace-pre-line leading-relaxed">
              {activeCase.retrieved}
            </p>
          </div>
        ) : (
          <div className="p-3.5 rounded-lg bg-[var(--accent-primary-soft)] border border-[var(--accent-primary)]/30 flex items-center gap-2 text-xs text-[var(--accent-primary)] animate-enter">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            ไม่ได้เชื่อมต่อคลังเอกสารองค์กร — โมเดลต้องคาดเดาคำตอบจากความรู้ทั่วไปตอน Pre-training เท่านั้น
          </div>
        )}

        <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5">
          <div className="text-xs font-mono font-semibold text-[var(--text-muted)] flex items-center gap-1.5">
            <FileCheck2 className="w-3.5 h-3.5" /> คำตอบสุดท้ายจากโมเดล:
          </div>
          <p className="text-sm text-[var(--text-primary)] leading-relaxed">{useRag ? activeCase.ragAnswer : activeCase.noRagAnswer}</p>
        </div>
      </div>
    </div>
  );
};
