import React, { useMemo, useState } from 'react';
import { Play, RotateCcw, TrendingDown, Eye, Sparkles } from 'lucide-react';

/* ============================================================================
 * 9. Gradient Descent & Learning Rate Interactive Lab
 * ========================================================================== */
// Simple smooth 1D loss landscape with a local bump and a global minimum:
// L(w) = 0.25 * (w - 2)^2 + 0.6 * sin(2 * w) + 1.2
function computeLoss(w: number): number {
  return 0.25 * Math.pow(w - 2, 2) + 0.6 * Math.sin(2 * w) + 1.2;
}

function computeGrad(w: number): number {
  return 0.5 * (w - 2) + 1.2 * Math.cos(2 * w);
}

export const GradientDescentSimulator: React.FC = () => {
  const [learningRate, setLearningRate] = useState(0.25);
  const [startW, setStartW] = useState(-3.2);
  const [steps, setSteps] = useState<number[]>([-3.2]);

  const currentW = steps[steps.length - 1];
  const currentLoss = computeLoss(currentW);
  const currentGrad = computeGrad(currentW);

  const handleStep = (count = 1) => {
    setSteps((prev) => {
      const next = [...prev];
      for (let i = 0; i < count; i++) {
        const w = next[next.length - 1];
        const g = computeGrad(w);
        const wNew = Math.max(-5.5, Math.min(6.5, w - learningRate * g));
        next.push(wNew);
      }
      return next;
    });
  };

  const handleReset = (newStart = startW) => {
    setStartW(newStart);
    setSteps([newStart]);
  };

  // SVG plot coordinates: w in [-5, 6], loss in [0, 14]
  const width = 560;
  const height = 220;
  const padX = 32;
  const padY = 20;

  const toX = (w: number) => padX + ((w - -5) / 11) * (width - 2 * padX);
  const toY = (l: number) => {
    const clamped = Math.max(0, Math.min(14, l));
    return height - padY - (clamped / 14) * (height - 2 * padY);
  };

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 110; i++) {
      const w = -5 + (i / 110) * 11;
      const l = computeLoss(w);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(w).toFixed(1)} ${toY(l).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const statusText = (() => {
    if (learningRate >= 0.85 && steps.length > 2) {
      return '⚠️ Learning Rate ใหญ่เกินไป! สังเกตว่าจุดกระโดดข้ามหุบไปมา Loss แกว่งไม่ยอมลงถึงก้นหลุม';
    }
    if (learningRate <= 0.05 && steps.length > 1) {
      return '🐢 Learning Rate เล็กมาก: ก้าวทีละนิดเดียวอย่างปลอดภัย แต่ต้องใช้จำนวนรอบเยอะกว่าจะถึงจุดต่ำสุด';
    }
    if (Math.abs(currentGrad) < 0.08) {
      return '✅ เข้าใกล้จุดต่ำสุดแล้ว (Gradient ≈ 0): โมเดลปรับ Weight จนค่าความผิดพลาดต่ำลงมาก!';
    }
    return 'กด "เดินหน้า 1 ก้าว" หรือ "เดิน 5 ก้าว" เพื่อดู Weight ขยับลงตามความชัน (Weight_ใหม่ = Weight_เดิม - LR × Gradient)';
  })();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleReset(-3.2)}
            className={`text-xs px-3 py-1.5 rounded-lg border cursor-pointer ${
              startW === -3.2
                ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            จุดเริ่มซ้าย (w = -3.2)
          </button>
          <button
            type="button"
            onClick={() => handleReset(5.2)}
            className={`text-xs px-3 py-1.5 rounded-lg border cursor-pointer ${
              startW === 5.2
                ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            จุดเริ่มขวา (w = 5.2)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleReset(startW)}
            className="px-3 py-1.5 rounded-lg text-xs border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> รีเซ็ต
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-teal)] text-white inline-flex items-center gap-1 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" /> เดิน 1 ก้าว
          </button>
          <button
            type="button"
            onClick={() => handleStep(5)}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] text-white inline-flex items-center gap-1 cursor-pointer"
          >
            <TrendingDown className="w-3.5 h-3.5" /> เดิน 5 ก้าว
          </button>
        </div>
      </div>

      {/* Learning Rate Slider */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="font-semibold text-[var(--text-primary)]">
            ขนาดก้าว (Learning Rate):{' '}
            <span className="font-mono text-sm text-[var(--accent-primary)]">
              {learningRate.toFixed(2)}
            </span>
          </span>
          <span className="text-[var(--text-muted)]">
            {learningRate <= 0.08
              ? 'เล็กมาก (ช้าแต่นิ่ง)'
              : learningRate < 0.75
              ? 'สมดุล (ลงเขาไวและนิ่ง)'
              : 'ใหญ่เกินไป (เสี่ยงแกว่ง/กระโดดข้ามหลุม)'}
          </span>
        </div>
        <input
          type="range"
          min={0.02}
          max={1.15}
          step={0.02}
          value={learningRate}
          onChange={(e) => setLearningRate(parseFloat(e.target.value))}
          className="w-full accent-[var(--accent-primary)] cursor-pointer"
        />
      </div>

      {/* SVG Loss Curve */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
          {/* Baseline grid */}
          <line
            x1={padX}
            y1={height - padY}
            x2={width - padX}
            y2={height - padY}
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          {/* Loss Curve */}
          <path
            d={curvePath}
            fill="none"
            stroke="var(--accent-teal)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* History Trail */}
          {steps.map((w, idx) => {
            const isLast = idx === steps.length - 1;
            const prevW = idx > 0 ? steps[idx - 1] : null;
            return (
              <g key={`${idx}-${w}`}>
                {prevW !== null && (
                  <line
                    x1={toX(prevW)}
                    y1={toY(computeLoss(prevW))}
                    x2={toX(w)}
                    y2={toY(computeLoss(w))}
                    stroke="var(--accent-primary)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    opacity="0.7"
                  />
                )}
                <circle
                  cx={toX(w)}
                  cy={toY(computeLoss(w))}
                  r={isLast ? 6.5 : 3.5}
                  fill={isLast ? 'var(--accent-primary)' : 'var(--accent-amber)'}
                  stroke="var(--bg-surface)"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
          <text x={padX} y={14} fontSize="10" fill="var(--text-muted)" className="font-mono">
            Loss (ค่าความผิดพลาด)
          </text>
          <text
            x={width - padX}
            y={height - 4}
            textAnchor="end"
            fontSize="10"
            fill="var(--text-muted)"
            className="font-mono"
          >
            ค่า Weight (w)
          </text>
        </svg>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border-subtle)] text-center">
          <div>
            <div className="text-[11px] text-[var(--text-muted)]">รอบที่ฝึก (Step)</div>
            <div className="font-mono font-bold text-sm text-[var(--text-primary)]">
              {steps.length - 1}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--text-muted)]">Weight ปัจจุบัน (w)</div>
            <div className="font-mono font-bold text-sm text-[var(--accent-teal)]">
              {currentW.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--text-muted)]">Loss ปัจจุบัน</div>
            <div className="font-mono font-bold text-sm text-[var(--accent-primary)]">
              {currentLoss.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
        {statusText}
      </div>
    </div>
  );
};

/* ============================================================================
 * 10. Transformer Self-Attention Q/K/V Interactive Inspector
 * ========================================================================== */
interface AttentionExample {
  id: string;
  label: string;
  tokens: string[];
  focusIdx: number;
  // Attention weights when querying from focusIdx (and optionally other tokens)
  weightsByHead: {
    headName: string;
    desc: string;
    scores: number[];
    insight: string;
  }[];
}

const ATTENTION_EXAMPLES: AttentionExample[] = [
  {
    id: 'durian',
    label: 'ประโยค A: "แม่ ซื้อ ทุเรียน มาฝาก แต่ มัน เหม็น มาก"',
    tokens: ['แม่', 'ซื้อ', 'ทุเรียน', 'มาฝาก', 'แต่', 'มัน', 'เหม็น', 'มาก'],
    focusIdx: 5, // "มัน"
    weightsByHead: [
      {
        headName: 'Head 1: เชื่อมคำสรรพนาม (Coreference)',
        desc: 'Query ของ "มัน" มองหาคำนามที่สามารถมีกลิ่นได้',
        scores: [0.06, 0.02, 0.72, 0.03, 0.02, 0.10, 0.04, 0.01],
        insight:
          'คำว่า "มัน" ดึง Value จาก "ทุเรียน" ถึง 72% เพราะคำว่า "เหม็น" ช่วยชี้เป้าว่า "มัน" น่าจะเป็นสิ่งของที่มีกลิ่น ไม่ใช่ "แม่"',
      },
      {
        headName: 'Head 2: เชื่อมคำคุณศัพท์กับประธาน',
        desc: 'ดูคำที่อธิบายอาการของคำปัจจุบัน',
        scores: [0.12, 0.05, 0.24, 0.04, 0.05, 0.14, 0.31, 0.05],
        insight:
          'อีก Head หนึ่งมองกระจายไปที่คำกริยา/คุณศัพท์ ("เหม็น") และคำนามหลัก ("ทุเรียน") เพื่อสรุปบริบทอาการพร้อมกัน',
      },
    ],
  },
  {
    id: 'bank',
    label: 'ประโยค B: "ธนาคาร ปฏิเสธ เงินกู้ เพราะ มัน มีความเสี่ยง สูง"',
    tokens: ['ธนาคาร', 'ปฏิเสธ', 'เงินกู้', 'เพราะ', 'มัน', 'มีความเสี่ยง', 'สูง'],
    focusIdx: 4, // "มัน"
    weightsByHead: [
      {
        headName: 'Head 1: เชื่อมคำสรรพนาม (Coreference)',
        desc: 'Query ของ "มัน" เทียบ Key ของคำก่อนหน้าในบริบทธุรกิจ',
        scores: [0.11, 0.05, 0.68, 0.03, 0.08, 0.04, 0.01],
        insight:
          'Query ของ "มัน" จับคู่กับ "เงินกู้" (68%) มากกว่า "ธนาคาร" (11%) เพราะในข้อมูลฝึก สิ่งที่ถูกปฏิเสธเพราะความเสี่ยงสูงมักหมายถึงเงินกู้',
      },
      {
        headName: 'Head 2: โครงสร้างเหตุและผล',
        desc: 'มองหาคำเชื่อมเหตุผล ("เพราะ") และกริยาหลัก ("ปฏิเสธ")',
        scores: [0.14, 0.28, 0.16, 0.26, 0.09, 0.05, 0.02],
        insight:
          'Multi-Head Attention ทำให้โมเดลเข้าใจทั้ง "มันคืออะไร" และ "ทำไมถึงเกิดเหตุการณ์นี้" ในชั้นเดียวกัน',
      },
    ],
  },
];

export const AttentionHeatmapSimulator: React.FC = () => {
  const [exIdx, setExIdx] = useState(0);
  const [headIdx, setHeadIdx] = useState(0);

  const ex = ATTENTION_EXAMPLES[exIdx];
  const head = ex.weightsByHead[headIdx] ?? ex.weightsByHead[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {ATTENTION_EXAMPLES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setExIdx(idx);
              setHeadIdx(0);
            }}
            className={`text-xs px-3 py-1.5 rounded-lg border cursor-pointer ${
              exIdx === idx
                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {ex.weightsByHead.map((h, idx) => (
          <button
            key={h.headName}
            type="button"
            onClick={() => setHeadIdx(idx)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-medium cursor-pointer ${
              headIdx === idx
                ? 'bg-[var(--accent-teal)] text-white border-[var(--accent-teal)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {h.headName}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>
              กำลังส่อง Query ของคำว่า{' '}
              <strong className="text-[var(--accent-primary)]">“{ex.tokens[ex.focusIdx]}”</strong> —{' '}
              {head.desc}
            </span>
          </div>
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            น้ำหนักสมมติเพื่อประกอบแนวคิด (รวม = 100%)
          </span>
        </div>

        {/* Token Heat Chips */}
        <div className="flex flex-wrap gap-2">
          {ex.tokens.map((tok, i) => {
            const w = head.scores[i] ?? 0;
            const isQuery = i === ex.focusIdx;
            const pct = Math.round(w * 100);
            return (
              <div
                key={`${tok}-${i}`}
                className={`px-3 py-2 rounded-xl border text-center min-w-16 transition ${
                  isQuery
                    ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/30'
                    : 'border-[var(--border-subtle)]'
                }`}
                style={{
                  backgroundColor: `rgba(29, 110, 100, ${Math.min(0.85, 0.08 + w * 0.9)})`,
                }}
              >
                <div
                  className={`text-sm font-bold ${
                    w > 0.45 ? 'text-white' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {tok}
                </div>
                <div
                  className={`text-[11px] font-mono mt-0.5 ${
                    w > 0.45 ? 'text-white/90' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {isQuery ? 'Query' : `${pct}%`}
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-3.5 rounded-xl bg-[var(--accent-teal-soft)] border border-[var(--accent-teal)]/30 text-xs sm:text-sm text-[var(--text-primary)] flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-[var(--accent-teal)] shrink-0 mt-0.5" />
          <span>{head.insight}</span>
        </div>
      </div>
    </div>
  );
};
