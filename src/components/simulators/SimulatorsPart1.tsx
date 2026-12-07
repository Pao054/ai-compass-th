import React, { useMemo, useState } from 'react';
import { Sparkles, RefreshCw, Layers, Hash, Sliders } from 'lucide-react';

/* ============================================================================
 * 1. AI Concentric Layers Explorer (AI -> ML -> DL -> GenAI)
 * ========================================================================== */
const AI_LAYERS = [
  {
    id: 'ai',
    name: 'Artificial Intelligence (AI)',
    era: 'ค.ศ. 1950 – ปัจจุบัน',
    tagline: 'ร่มใหญ่ที่สุดของระบบคอมพิวเตอร์ที่จำลองความฉลาดมนุษย์',
    mechanism: 'ครอบคลุมตั้งแต่ระบบกฎเกณฑ์ตรรกะ (Rule-based / Expert Systems), อัลกอริทึมค้นหาเส้นทาง ไปจนถึงการเรียนรู้จากข้อมูล',
    examples: ['โปรแกรมหมากรุก Deep Blue', 'ระบบนำทางค้นหาเส้นทางสั้นสุด', 'ระบบผู้เชี่ยวชาญวินิจฉัยตามผังคำถาม if-else'],
    ringSize: 'w-64 h-64 sm:w-72 sm:h-72',
    colorBg: 'bg-[var(--bg-subtle)] border-[var(--border-strong)]',
  },
  {
    id: 'ml',
    name: 'Machine Learning (ML)',
    era: 'ค.ศ. 1980 – ปัจจุบัน',
    tagline: 'คอมพิวเตอร์สกัดรูปแบบจากข้อมูลแทนการเขียนกฎตายตัว',
    mechanism: 'ใช้อัลกอริทึมทางสถิติ (เช่น Decision Trees, XGBoost, Regression) ปรับโมเดลจากข้อมูลตัวอย่างเพื่อนับความเสี่ยงหรือทำนายผล',
    examples: ['ระบบคัดกรองอีเมลขยะ (Spam Filter)', 'ระบบแนะนำสินค้าและภาพยนตร์', 'โมเดลประเมินความเสี่ยงสินเชื่อและทุจริตบัตรเครดิต'],
    ringSize: 'w-48 h-48 sm:w-54 sm:h-54',
    colorBg: 'bg-[var(--accent-amber-soft)] border-[var(--accent-amber)]',
  },
  {
    id: 'dl',
    name: 'Deep Learning (DL)',
    era: 'ค.ศ. 2012 – ปัจจุบัน',
    tagline: 'โครงข่ายประสาทเทียมหลายชั้นที่เข้าใจภาพ เสียง และภาษา',
    mechanism: 'ใช้ Neural Networks หลายสิบถึงหลายร้อยชั้น เรียนรู้คุณลักษณะซับซ้อนจากข้อมูลไร้โครงสร้างโดยอัตโนมัติบนชิป GPU',
    examples: ['ระบบสแกนใบหน้าปลดล็อกสมาร์ตโฟน', 'ระบบมองเห็นของรถยนต์ไร้คนขับ', 'ระบบอ่านภาพเอกซเรย์และแปลภาษาอัตโนมัติ'],
    ringSize: 'w-34 h-34 sm:w-38 sm:h-38',
    colorBg: 'bg-[var(--accent-teal-soft)] border-[var(--accent-teal)]',
  },
  {
    id: 'genai',
    name: 'Generative AI (GenAI)',
    era: 'ค.ศ. 2022 – ปัจจุบัน',
    tagline: 'โมเดลเชิงลึกที่สร้างสรรค์ข้อความ โค้ด รูปภาพ เสียง และวิดีโอใหม่',
    mechanism: 'ฝึกบนข้อมูลมหาศาลด้วยสถาปัตยกรรม Transformer และ Diffusion เพื่อเรียนรู้โครงสร้างความน่าจะเป็นและสังเคราะห์ผลลัพธ์ใหม่',
    examples: ['LLM สนทนาและเขียนโค้ด (Gemini, Claude, GPT)', 'โมเดลสร้างภาพและวิดีโอจากคำสั่งข้อความ', 'AI Agents ที่วางแผนและใช้เครื่องมือทำงานแทนมนุษย์'],
    ringSize: 'w-20 h-20 sm:w-22 sm:h-22',
    colorBg: 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)]',
  },
];

export const AILayersSimulator: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('genai');
  const active = AI_LAYERS.find((l) => l.id === selectedId) ?? AI_LAYERS[3];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {AI_LAYERS.map((layer, idx) => {
          const isSelected = layer.id === selectedId;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelectedId(layer.id)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border cursor-pointer ${
                isSelected
                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)] shadow-sm'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              ชั้นที่ {idx + 1}: {layer.name.split(' (')[0]}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Interactive Concentric Circles */}
        <div className="md:col-span-5 flex items-center justify-center py-4">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            {AI_LAYERS.map((layer) => {
              const isSelected = layer.id === selectedId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  aria-label={layer.name}
                  className={`absolute rounded-full border-2 flex items-start justify-center pt-2.5 transition-all cursor-pointer ${
                    layer.ringSize
                  } ${layer.colorBg} ${
                    isSelected
                      ? 'ring-3 ring-[var(--accent-primary)]/35 scale-[1.02]'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-[var(--bg-surface)]/90 text-[var(--text-primary)] shadow-2xs">
                    {layer.id.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Layer Explanation Panel */}
        <div className="md:col-span-7 p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold">
              {active.era}
            </span>
            <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" /> คลิกที่วงกลมเพื่อสำรวจแต่ละชั้น
            </span>
          </div>
          <h4 className="text-lg font-bold text-[var(--text-primary)]">{active.name}</h4>
          <p className="text-sm font-medium text-[var(--accent-teal)]">{active.tagline}</p>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{active.mechanism}</p>
          <div className="pt-2 border-t border-[var(--border-subtle)]">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              ตัวอย่างการใช้งานจริง:
            </div>
            <ul className="space-y-1.5">
              {active.examples.map((ex) => (
                <li key={ex} className="text-sm text-[var(--text-primary)] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" />
                  {ex}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. Live Thai vs English Tokenizer Visualizer
 * ========================================================================== */
const TOKEN_PRESETS = [
  {
    label: 'เปรียบเทียบภาษาไทย',
    text: 'ปัญญาประดิษฐ์ช่วยสรุปรายงานการประชุมได้อย่างรวดเร็ว',
  },
  {
    label: 'ความหมายเดียวกัน (English)',
    text: 'Artificial intelligence summarizes meeting reports quickly.',
  },
  {
    label: 'โค้ด & JSON',
    text: 'SELECT user_id, SUM(amount) FROM orders WHERE status = "paid";',
  },
];

const COMMON_EN_CHUNKS = [
  'Artificial', ' intelligence', ' summarizes', ' meeting', ' reports', ' quickly',
  'SELECT', ' user', '_id', ' SUM', 'amount', ' FROM', ' orders', ' WHERE', ' status', 'paid',
  ' the', ' and', 'ing', 'tion', 'ment', 'able', 'Prompt', ' model', ' token',
];

const COMMON_TH_CHUNKS = [
  'ปัญญา', 'ประดิษฐ์', 'ช่วย', 'สรุป', 'รายงาน', 'การ', 'ประชุม', 'ได้', 'อย่าง', 'รวดเร็ว',
  'ความ', 'เป็น', 'ข้อมูล', 'โมเดล', 'ภาษา', 'ระบบ', 'ทำงาน', 'เรียนรู้', 'วิเคราะห์',
];

function simulateTokenize(input: string): { text: string; id: number }[] {
  if (!input) return [];
  const tokens: string[] = [];
  let i = 0;

  while (i < input.length) {
    let matched = '';

    // Check known dictionary chunks first to mimic BPE subwords realistically
    for (const chunk of [...COMMON_EN_CHUNKS, ...COMMON_TH_CHUNKS]) {
      if (input.startsWith(chunk, i) && chunk.length > matched.length) {
        matched = chunk;
      }
    }

    if (matched) {
      tokens.push(matched);
      i += matched.length;
      continue;
    }

    const ch = input[i];
    const code = ch.charCodeAt(0);
    const isThai = code >= 0x0e00 && code <= 0x0e7f;

    if (isThai) {
      // Group 2-3 Thai chars (including combining vowels/tonemarks) like modern BPE tokenizers
      let end = i + 1;
      let baseCount = 1;
      while (end < input.length) {
        const nextCode = input.charCodeAt(end);
        const isCombining =
          (nextCode >= 0x0e31 && nextCode <= 0x0e3a) || (nextCode >= 0x0e47 && nextCode <= 0x0e4e);
        if (isCombining) {
          end++;
        } else if (nextCode >= 0x0e00 && nextCode <= 0x0e7f && baseCount < 2) {
          baseCount++;
          end++;
        } else {
          break;
        }
      }
      tokens.push(input.slice(i, end));
      i = end;
    } else if (/[a-zA-Z0-9]/.test(ch)) {
      let end = i + 1;
      while (end < input.length && /[a-zA-Z0-9]/.test(input[end]) && end - i < 5) {
        end++;
      }
      tokens.push(input.slice(i, end));
      i = end;
    } else if (ch === ' ' && i + 1 < input.length && /[a-zA-Z]/.test(input[i + 1])) {
      let end = i + 2;
      while (end < input.length && /[a-zA-Z]/.test(input[end]) && end - i < 6) {
        end++;
      }
      tokens.push(input.slice(i, end));
      i = end;
    } else {
      tokens.push(ch);
      i++;
    }
  }

  return tokens.map((t) => {
    let hash = 2166136261;
    for (let c = 0; c < t.length; c++) {
      hash ^= t.charCodeAt(c);
      hash = Math.imul(hash, 16777619);
    }
    return { text: t, id: Math.abs(hash) % 199000 + 1000 };
  });
}

const CHIP_PALETTE = [
  'bg-amber-500/15 border-amber-500/40 text-[var(--text-primary)]',
  'bg-teal-500/15 border-teal-500/40 text-[var(--text-primary)]',
  'bg-orange-500/15 border-orange-500/40 text-[var(--text-primary)]',
  'bg-sky-500/15 border-sky-500/40 text-[var(--text-primary)]',
  'bg-emerald-500/15 border-emerald-500/40 text-[var(--text-primary)]',
];

export const TokenizerSimulator: React.FC = () => {
  const [text, setText] = useState(TOKEN_PRESETS[0].text);
  const [showIds, setShowIds] = useState(false);

  const tokens = useMemo(() => simulateTokenize(text), [text]);
  const charCount = text.length;
  const ratio = tokens.length > 0 ? (charCount / tokens.length).toFixed(1) : '0.0';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {TOKEN_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setText(preset.text)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                text === preset.text
                  ? 'bg-[var(--accent-teal)] text-white border-[var(--accent-teal)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowIds((prev) => !prev)}
          className="text-xs font-mono px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] flex items-center gap-1.5 cursor-pointer"
        >
          <Hash className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
          {showIds ? 'แสดงข้อความ Token' : 'ดูรหัส Token IDs'}
        </button>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
        placeholder="ลองพิมพ์ประโยคภาษาไทย ภาษาอังกฤษ หรือโค้ดโปรแกรมที่นี่..."
        className="w-full rounded-xl p-3.5 text-sm bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
      />

      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <div className="text-xs text-[var(--text-muted)]">จำนวน Tokens (จำลอง BPE)</div>
          <div className="text-2xl font-bold font-mono text-[var(--accent-primary)]">{tokens.length}</div>
        </div>
        <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <div className="text-xs text-[var(--text-muted)]">จำนวนอักขระ (Characters)</div>
          <div className="text-2xl font-bold font-mono text-[var(--text-primary)]">{charCount}</div>
        </div>
        <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <div className="text-xs text-[var(--text-muted)]">เฉลี่ยอักขระ / 1 Token</div>
          <div className="text-2xl font-bold font-mono text-[var(--accent-teal)]">{ratio}</div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] min-h-20">
        <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
          {showIds ? 'ลำดับหมายเลข Token ID ที่ส่งเข้า Neural Network:' : 'การหั่นข้อความออกเป็นก้อน Subword Tokens:'}
        </div>
        <div className="flex flex-wrap gap-1.5 leading-relaxed">
          {tokens.length === 0 ? (
            <span className="text-sm text-[var(--text-muted)]">พิมพ์ข้อความด้านบนเพื่อดูการแยก Token...</span>
          ) : (
            tokens.map((tok, index) => (
              <span
                key={`${tok.id}-${index}`}
                className={`px-2 py-0.5 rounded border text-sm font-mono transition ${
                  CHIP_PALETTE[index % CHIP_PALETTE.length]
                }`}
                title={`Token #${index + 1} | ID: ${tok.id}`}
              >
                {showIds ? tok.id : tok.text.replace(/ /g, '␣')}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. Temperature & Next-Token Probability Lab
 * ========================================================================== */
const PROB_SCENARIOS = [
  {
    id: 'creative',
    prompt: 'กาแฟแก้วแรกของเช้าวันจันทร์ให้รสชาติเหมือน...',
    candidates: [
      { token: 'การเริ่มต้นใหม่ที่สดใส', logit: 3.1 },
      { token: 'พลังชีวิตที่ปลุกสมองให้ตื่น', logit: 2.7 },
      { token: 'สัญญาณระฆังเริ่มงาน', logit: 2.1 },
      { token: 'อ้อมกอดอุ่นๆ ท่ามกลางสายฝน', logit: 1.7 },
      { token: 'จรวดติดเทอร์โบพุ่งทะลุจักรวาล', logit: 1.0 },
    ],
  },
  {
    id: 'factual',
    prompt: 'เมืองหลวงของประเทศไทยในปัจจุบันคือ...',
    candidates: [
      { token: 'กรุงเทพมหานคร', logit: 4.4 },
      { token: 'กรุงเทพฯ', logit: 3.2 },
      { token: 'พระนคร', logit: 1.2 },
      { token: 'เชียงใหม่', logit: 0.2 },
      { token: 'อยุธยา', logit: -0.3 },
    ],
  },
];

export const TemperatureSimulator: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [temperature, setTemperature] = useState(0.7);
  const [sampledToken, setSampledToken] = useState<string | null>(null);

  const scenario = PROB_SCENARIOS[scenarioIdx];

  const distribution = useMemo(() => {
    const t = Math.max(temperature, 0.05);
    const exps = scenario.candidates.map((c) => Math.exp(c.logit / t));
    const sum = exps.reduce((a, b) => a + b, 0);
    return scenario.candidates.map((c, idx) => ({
      token: c.token,
      prob: exps[idx] / sum,
    }));
  }, [scenario, temperature]);

  const handleSample = () => {
    if (temperature <= 0.05) {
      setSampledToken(distribution[0].token);
      return;
    }
    const r = Math.random();
    let acc = 0;
    for (const item of distribution) {
      acc += item.prob;
      if (r <= acc) {
        setSampledToken(item.token);
        return;
      }
    }
    setSampledToken(distribution[0].token);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PROB_SCENARIOS.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              setScenarioIdx(idx);
              setSampledToken(null);
            }}
            className={`text-xs px-3 py-1.5 rounded-lg border transition cursor-pointer ${
              scenarioIdx === idx
                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            โจทย์แบบที่ {idx + 1}: {idx === 0 ? 'งานเขียนเชิงสร้างสรรค์' : 'คำถามข้อเท็จจริง'}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div>
            <div className="text-xs font-mono text-[var(--text-muted)]">PROMPT INPUT</div>
            <div className="text-sm sm:text-base font-semibold text-[var(--text-primary)] mt-0.5">
              “{scenario.prompt}{' '}
              <span className="text-[var(--accent-primary)] underline decoration-dotted">
                {sampledToken ?? '???'}
              </span>
              ”
            </div>
          </div>
          <button
            type="button"
            onClick={handleSample}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--accent-teal)] text-white hover:opacity-90 transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            กดสุ่มเลือก Token ถัดไป
          </button>
        </div>

        {/* Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold flex items-center gap-1.5 text-[var(--text-primary)]">
              <Sliders className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              ค่า Temperature: <span className="font-mono text-sm text-[var(--accent-primary)]">{temperature.toFixed(2)}</span>
            </span>
            <span className="text-[var(--text-muted)]">
              {temperature <= 0.25
                ? 'โหมดแม่นยำสูง (เน้นตัวเลือกอันดับ 1)'
                : temperature <= 0.85
                ? 'โหมดสมดุล (ธรรมชาติและหลากหลายพอดี)'
                : 'โหมดสุ่มสร้างสรรค์สูง (เปิดโอกาสคำแปลกใหม่)'}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1.5}
            step={0.05}
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <span>0.0 (Deterministic / งานโค้ด & ข้อมูล)</span>
            <span>0.7 (ค่ามาตรฐานแชททั่วไป)</span>
            <span>1.5 (สุ่มสูง / ระดมไอเดีย)</span>
          </div>
        </div>

        {/* Probability Bars */}
        <div className="space-y-2.5 pt-1">
          {distribution.map((item) => {
            const pct = (item.prob * 100).toFixed(1);
            const isPicked = sampledToken === item.token;
            return (
              <div key={item.token} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className={`font-medium ${isPicked ? 'text-[var(--accent-primary)] font-bold' : 'text-[var(--text-primary)]'}`}>
                    {item.token} {isPicked && '← สุ่มได้คำนี้!'}
                  </span>
                  <span className="font-mono text-[var(--text-secondary)]">{pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isPicked ? 'bg-[var(--accent-primary)]' : 'bg-[var(--accent-teal)]'
                    }`}
                    style={{ width: `${Math.max(item.prob * 100, 1.5)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const SparkleBadge: React.FC<{ label: string }> = ({ label }) => (
  <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
    <Sparkles className="w-3 h-3" />
    {label}
  </span>
);
