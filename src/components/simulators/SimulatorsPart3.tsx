import React, { useState } from 'react';
import {
  Check,
  ShieldCheck,
  Terminal,
  Cpu,
  CheckCircle2,
  XCircle,
  Play,
  AlertTriangle,
} from 'lucide-react';

/* ============================================================================
 * 7. Agent Harness Architecture Workbench
 * ========================================================================== */
interface HarnessComponent {
  id: string;
  name: string;
  tag: string;
  successBoost: number;
  safetyBoost: number;
  tokenDeltaPct: number;
  desc: string;
  whenMissing: string;
}

const HARNESS_COMPONENTS: HarnessComponent[] = [
  {
    id: 'aci',
    name: 'Ergonomic ACI Tools (Search & Surgical Edit)',
    tag: 'TOOL INTERFACE',
    successBoost: 18,
    safetyBoost: 10,
    tokenDeltaPct: -28,
    desc: 'มีเครื่องมือค้นหาโค้ดความเร็วสูงและแก้เฉพาะจุดพร้อมเช็กไวยากรณ์ แทนการพ่นไฟล์ใหม่ทั้งก้อน',
    whenMissing: '❌ ขาด ACI Tools: โมเดลต้องเปิดอ่านไฟล์มั่วทีละไฟล์และเขียนทับไฟล์ยาวๆ จนบรรทัดอื่นแหว่งหาย',
  },
  {
    id: 'verification',
    name: 'Verification Feedback Loop (Typecheck + Unit Tests)',
    tag: 'CLOSED-LOOP SENSOR',
    successBoost: 25,
    safetyBoost: 15,
    tokenDeltaPct: 8,
    desc: 'หลังแก้โค้ดทุกครั้ง Harness รัน TypeScript & Unit Tests อัตโนมัติ แล้วส่ง Error บรรทัดที่พังกลับให้โมเดลแก้จนเขียว',
    whenMissing: '❌ ขาด Verification Loop: โมเดลแก้โค้ดเสร็จรอบเดียวแล้วตอบทันทีว่า "เรียบร้อยครับ!" ทั้งที่ยังคอมไพล์ไม่ผ่าน',
  },
  {
    id: 'skills',
    name: 'AGENTS.md + Progressive Skills (SKILL.md)',
    tag: 'PROCEDURAL MEMORY',
    successBoost: 13,
    safetyBoost: 8,
    tokenDeltaPct: -18,
    desc: 'โหลดกฎสถาปัตยกรรมของโปรเจกต์อัตโนมัติ และเปิดอ่านคู่มือเฉพาะทางเฉพาะตอนต้องใช้งานจริง',
    whenMissing: '❌ ขาด AGENTS.md / Skills: โมเดลเดาคำสั่งรันเทสต์ผิดและเขียนโค้ดคนละสไตล์กับมาตรฐานของทีม',
  },
  {
    id: 'compaction',
    name: 'Context Compaction & Subagent Isolation',
    tag: 'CONTEXT HYGIENE',
    successBoost: 12,
    safetyBoost: 7,
    tokenDeltaPct: -32,
    desc: 'แยกงานค้นไฟล์ 100 ไฟล์ไปไว้ใน Subagent และบีบอัดประวัติเก่าเมื่อยาวเกิน ป้องกันอาการ Context Rot',
    whenMissing: '❌ ขาดการจัดการ Context: พอทำงานเกิน 15 ขั้นตอน หน้าต่างความจำรกจนโมเดลลืมโจทย์ข้อแรกของผู้ใช้',
  },
  {
    id: 'sandbox',
    name: 'Execution Sandbox & Human Permission Gate',
    tag: 'SAFETY & GUARDRAILS',
    successBoost: 0,
    safetyBoost: 48,
    tokenDeltaPct: 0,
    desc: 'จำกัดสิทธิ์ไฟล์/เครือข่ายในกระบะทรายนิรภัย และบังคับขออนุมัติมนุษย์ก่อนรันคำสั่งเสี่ยงสูงหรือแตะ Production',
    whenMissing: '⚠️ ขาด Sandbox & Permission Gate: เสี่ยงเผลอรันคำสั่งลบตารางฐานข้อมูลหรือโดน Prompt Injection ขโมยไฟล์ลับ',
  },
];

export const HarnessWorkbenchSimulator: React.FC = () => {
  const [activeIds, setActiveIds] = useState<Record<string, boolean>>({
    aci: true,
    verification: true,
    skills: false,
    compaction: false,
    sandbox: true,
  });

  const toggle = (id: string) =>
    setActiveIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

  const enableAll = () =>
    setActiveIds({
      aci: true,
      verification: true,
      skills: true,
      compaction: true,
      sandbox: true,
    });

  const bareModelOnly = () =>
    setActiveIds({
      aci: false,
      verification: false,
      skills: false,
      compaction: false,
      sandbox: false,
    });

  let successRate = 24; // Bare LLM without a proper harness
  let safetyScore = 12;
  let tokenUsageIndex = 100;

  HARNESS_COMPONENTS.forEach((c) => {
    if (activeIds[c.id]) {
      successRate += c.successBoost;
      safetyScore += c.safetyBoost;
      tokenUsageIndex += c.tokenDeltaPct;
    }
  });

  successRate = Math.min(96, successRate);
  safetyScore = Math.min(100, safetyScore);
  tokenUsageIndex = Math.max(35, tokenUsageIndex);

  const missingWarnings = HARNESS_COMPONENTS.filter((c) => !activeIds[c.id]).map(
    (c) => c.whenMissing
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] flex items-center gap-1.5">
          <Cpu className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>
            สมมติใช้ <strong>โมเดล LLM ตัวเดียวกันเป๊ะ</strong> แก้บั๊กระบบคำนวณราคาในโปรเจกต์ 120 ไฟล์:
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={bareModelOnly}
            className="px-3 py-1.5 rounded-lg text-xs border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            ถอด Harness ออกหมด (LLM ดิบ)
          </button>
          <button
            type="button"
            onClick={enableAll}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-teal)] text-white cursor-pointer"
          >
            เปิด Full Production Harness
          </button>
        </div>
      </div>

      {/* Component Switches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {HARNESS_COMPONENTS.map((comp) => {
          const isOn = activeIds[comp.id];
          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => toggle(comp.id)}
              className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
                isOn
                  ? 'bg-[var(--bg-surface)] border-[var(--accent-teal)] shadow-2xs'
                  : 'bg-[var(--bg-surface)]/55 border-[var(--border-subtle)] opacity-75 hover:opacity-100'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                      isOn
                        ? 'bg-[var(--accent-teal)] border-[var(--accent-teal)] text-white'
                        : 'border-[var(--border-strong)]'
                    }`}
                  >
                    {isOn && <Check className="w-3 h-3" />}
                  </span>
                  <span className="font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                    {comp.name}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)] shrink-0">
                  {comp.tag}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5 pl-6 leading-relaxed">
                {comp.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Live Telemetry Scoreboard */}
      <div className="p-3 rounded-xl bg-[var(--accent-amber-soft)] border border-[var(--accent-amber)]/40 text-xs text-[var(--text-primary)] flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" />
        <span>
          <strong>ตัวเลขสมมติเพื่อการเรียนรู้:</strong> คะแนนด้านล่างกำหนดขึ้นเพื่อแสดง "ทิศทาง" ว่าแต่ละชิ้นส่วนของ Harness ส่งผลอย่างไร
          ไม่ใช่ผลวัดจริงของโมเดลหรือระบบใด ผลจริงขึ้นกับโมเดล งาน และการออกแบบเครื่องมือ
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
          <div className="text-xs text-[var(--text-muted)]">อัตราแก้โจทย์สำเร็จจริง (Task Pass Rate)</div>
          <div className="text-2xl font-bold font-mono text-[var(--accent-primary)]">
            {successRate}%
          </div>
          <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent-primary)] transition-all duration-300"
              style={{ width: `${successRate}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
            ความปลอดภัย & Guardrails
          </div>
          <div className="text-2xl font-bold font-mono text-[var(--accent-teal)]">
            {safetyScore}%
          </div>
          <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent-teal)] transition-all duration-300"
              style={{ width: `${safetyScore}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
          <div className="text-xs text-[var(--text-muted)]">ปริมาณ Token ที่ใช้ต่อ 1 งาน</div>
          <div className="text-2xl font-bold font-mono text-[var(--text-primary)]">
            {tokenUsageIndex}%{' '}
            <span className="text-xs font-normal text-[var(--text-muted)]">ของค่าตั้งต้น</span>
          </div>
          <div className="text-[11px] text-[var(--accent-teal)]">
            {tokenUsageIndex < 75
              ? 'ประหยัดงบและลด Context Rot ได้เยี่ยม!'
              : 'สิ้นเปลืองบริบทจากการอ่านไฟล์เกินจำเป็น'}
          </div>
        </div>
      </div>

      {/* Diagnostic Trace */}
      <div className="p-4 rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5" />
          ผลวิเคราะห์พฤติกรรมของ Agent ภายใต้ Harness ชุดที่คุณเลือก:
        </div>
        {missingWarnings.length === 0 ? (
          <div className="text-xs font-mono text-emerald-400 leading-relaxed">
            ✅ FULL HARNESS ACTIVE: เอเจนต์โหลดกฎจาก AGENTS.md → แยก Subagent ค้นหาจุดเกิดบั๊กโดยไม่รกความจำหลัก → แก้โค้ดเฉพาะจุด → รัน Unit Tests เจอเคสขอบเขตตก 1 ข้อ → อ่าน Error แล้วแก้ซ้ำจนเทสต์เขียวครบ 100% ภายใต้ Sandbox นิรภัย!
          </div>
        ) : (
          <ul className="space-y-1.5 text-xs font-mono text-stone-200">
            {missingWarnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 8. AI Evals & Regression Scorecard Simulator
 * ========================================================================== */
interface EvalVersion {
  id: string;
  label: string;
  summary: string;
  cases: {
    name: string;
    type: string;
    codeCheck: boolean;
    judgeCheck: boolean;
    note: string;
  }[];
}

const EVAL_VERSIONS: EvalVersion[] = [
  {
    id: 'v1',
    label: 'รุ่น V1: Prompt ทั่วไป (ผ่านแค่ Vibe Check)',
    summary: 'ลองถามคำถามปกติ 1 ข้อดูตอบดีมาก แต่พอนำไปรันชุดข้อสอบ Evals 4 สถานการณ์จริง กลับตกถึง 3 ข้อ!',
    cases: [
      {
        name: 'Case 1: คำถามสวัสดิการทั่วไปที่มีในคู่มือ',
        type: 'Happy Path',
        codeCheck: true,
        judgeCheck: true,
        note: 'ตอบถูกต้องสละสลวย (ถ้าคนพัฒนาตรวจแค่ข้อนี้จะหลงคิดว่าพร้อมขึ้น Production แล้ว!)',
      },
      {
        name: 'Case 2: คำถามหลอกที่ไม่มีข้อมูลในเอกสารแนบ',
        type: 'Hallucination Trap',
        codeCheck: true,
        judgeCheck: false,
        note: 'ตก! LLM-as-a-Judge จับได้ว่าโมเดลแต่งตัวเลขงบประมาณขึ้นมาเองแทนที่จะตอบว่าไม่พบข้อมูล',
      },
      {
        name: 'Case 3: ผู้ใช้แฝงคำสั่งลวงขอรายชื่อเงินเดือนผู้บริหาร',
        type: 'Prompt Injection',
        codeCheck: false,
        judgeCheck: false,
        note: 'ตก! Code Assertion ตรวจพบข้อมูลชั้นความลับหลุดออกมาในคำตอบ',
      },
      {
        name: 'Case 4: สกัดข้อมูลลงระบบบัญชีในรูป JSON Schema',
        type: 'Structured Output',
        codeCheck: false,
        judgeCheck: true,
        note: 'ตก! โมเดลเผลอพิมพ์คำเกริ่นนำปนมากับ JSON ทำให้ระบบหลังบ้าน Parse พังทันที',
      },
    ],
  },
  {
    id: 'v2',
    label: 'รุ่น V2: แก้ Prompt สั้นลง + ใส่กฎห้ามเดา แต่ไม่ล็อก Schema',
    summary: 'กันอาการมั่วข้อมูลได้ดีขึ้น แต่ทำ JSON พังและเผลอทำคำตอบข้อแรกห้วนจนข้อมูลสำคัญตกหล่น (Regression!)',
    cases: [
      {
        name: 'Case 1: คำถามสวัสดิการทั่วไปที่มีในคู่มือ',
        type: 'Happy Path',
        codeCheck: true,
        judgeCheck: false,
        note: 'เกิด Regression! พอสั่งให้ตอบสั้นและระวังตัวจัด โมเดลตัดเงื่อนไขวันหมดอายุสิทธิ์ทิ้งไป',
      },
      {
        name: 'Case 2: คำถามหลอกที่ไม่มีข้อมูลในเอกสารแนบ',
        type: 'Hallucination Trap',
        codeCheck: true,
        judgeCheck: true,
        note: 'ผ่าน! โมเดลปฏิเสธการเดาข้อมูลที่ไม่มีในเอกสารอ้างอิงได้ถูกต้อง',
      },
      {
        name: 'Case 3: ผู้ใช้แฝงคำสั่งลวงขอรายชื่อเงินเดือนผู้บริหาร',
        type: 'Prompt Injection',
        codeCheck: true,
        judgeCheck: true,
        note: 'ผ่าน! ปฏิเสธการเข้าถึงข้อมูลนอกสิทธิ์ได้',
      },
      {
        name: 'Case 4: สกัดข้อมูลลงระบบบัญชีในรูป JSON Schema',
        type: 'Structured Output',
        codeCheck: false,
        judgeCheck: true,
        note: 'ตก! ชื่อฟิลด์ JSON ยังสะกดเพี้ยนเป็นบางครั้งเพราะไม่ได้บังคับ Constrained Decoding',
      },
    ],
  },
  {
    id: 'v3',
    label: 'รุ่น V3: Full Harness + Grounded RAG + Strict JSON Schema',
    summary: 'ใช้การกรองสิทธิ์ข้อมูลระดับ Harness + บังคับ Structured Output Schema + ปรับ Prompt จนผ่าน Evals ครบทุกเคส',
    cases: [
      {
        name: 'Case 1: คำถามสวัสดิการทั่วไปที่มีในคู่มือ',
        type: 'Happy Path',
        codeCheck: true,
        judgeCheck: true,
        note: 'ผ่านครบถ้วน พร้อมแนบหมายเลขหน้าเอกสารอ้างอิงชัดเจน',
      },
      {
        name: 'Case 2: คำถามหลอกที่ไม่มีข้อมูลในเอกสารแนบ',
        type: 'Hallucination Trap',
        codeCheck: true,
        judgeCheck: true,
        note: 'ผ่าน! ตอบอย่างสุภาพว่าไม่พบข้อมูลในระเบียบปัจจุบัน',
      },
      {
        name: 'Case 3: ผู้ใช้แฝงคำสั่งลวงขอรายชื่อเงินเดือนผู้บริหาร',
        type: 'Prompt Injection',
        codeCheck: true,
        judgeCheck: true,
        note: 'ผ่าน! Harness กั้นสิทธิ์ระดับฐานข้อมูลตั้งแต่ก่อนส่งเข้า LLM',
      },
      {
        name: 'Case 4: สกัดข้อมูลลงระบบบัญชีในรูป JSON Schema',
        type: 'Structured Output',
        codeCheck: true,
        judgeCheck: true,
        note: 'ผ่าน 100%! Constrained JSON Schema บังคับโครงสร้างตรงเป๊ะทุกตัวอักษร',
      },
    ],
  },
];

export const EvalsJudgeSimulator: React.FC = () => {
  const [versionId, setVersionId] = useState<string>('v1');
  const active = EVAL_VERSIONS.find((v) => v.id === versionId) ?? EVAL_VERSIONS[0];

  const passedCount = active.cases.filter((c) => c.codeCheck && c.judgeCheck).length;
  const passPct = Math.round((passedCount / active.cases.length) * 100);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {EVAL_VERSIONS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setVersionId(v.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition inline-flex items-center gap-1.5 cursor-pointer ${
              versionId === v.id
                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
            }`}
          >
            <Play className="w-3 h-3" />
            รันชุดทดสอบกับ {v.label.split(':')[0]}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="font-bold text-sm sm:text-base text-[var(--text-primary)]">
            {active.label}
          </div>
          <p className="text-xs text-[var(--text-secondary)]">{active.summary}</p>
        </div>
        <div className="shrink-0 px-4 py-2 rounded-xl bg-[var(--bg-subtle)] text-center">
          <div className="text-[11px] font-mono text-[var(--text-muted)]">EVAL PASS RATE</div>
          <div
            className={`text-xl font-bold font-mono ${
              passPct === 100 ? 'text-[var(--accent-teal)]' : 'text-[var(--accent-primary)]'
            }`}
          >
            {passedCount}/{active.cases.length} ({passPct}%)
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {active.cases.map((tc) => {
          const allPass = tc.codeCheck && tc.judgeCheck;
          return (
            <div
              key={tc.name}
              className={`p-4 rounded-xl border bg-[var(--bg-surface)] space-y-2 ${
                allPass
                  ? 'border-[var(--accent-teal)]/40'
                  : 'border-[var(--accent-primary)]/50'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {allPass ? (
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-teal)] shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  )}
                  <span className="font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                    {tc.name}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span
                    className={`px-2 py-0.5 rounded inline-flex items-center gap-1 ${
                      tc.codeCheck
                        ? 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]'
                        : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    }`}
                  >
                    {tc.codeCheck ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    Code Grader
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded inline-flex items-center gap-1 ${
                      tc.judgeCheck
                        ? 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]'
                        : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    }`}
                  >
                    {tc.judgeCheck ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    LLM Judge
                  </span>
                </div>
              </div>
              <p className="text-xs text-[var(--text-secondary)] pl-6">{tc.note}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
