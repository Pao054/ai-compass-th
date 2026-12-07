import React from 'react';
import { FlaskConical } from 'lucide-react';
import { SimulatorType } from '../../data/types';
import { AILayersSimulator, TokenizerSimulator, TemperatureSimulator } from './SimulatorsPart1';
import { PromptBuilderSimulator, AgentLoopSimulator, RagPipelineSimulator } from './SimulatorsPart2';
import { HarnessWorkbenchSimulator, EvalsJudgeSimulator } from './SimulatorsPart3';
import { GradientDescentSimulator, AttentionHeatmapSimulator } from './SimulatorsPart4';

export const SIMULATOR_META: Record<
  SimulatorType,
  { title: string; subtitle: string; badge: string }
> = {
  'ai-layers': {
    title: 'สำรวจลำดับชั้น AI → ML → Deep Learning → GenAI',
    subtitle: 'คลิกที่แต่ละชั้นเพื่อเปรียบเทียบกลไกการทำงานและตัวอย่างใช้งานจริง',
    badge: 'LAB 01 · MENTAL MODEL',
  },
  'prompt-builder': {
    title: 'ห้องทดลองประกอบร่าง Prompt (RCTF + Few-Shot Builder)',
    subtitle: 'ลองเปิด/ปิดองค์ประกอบของคำสั่ง แล้วสังเกตความเปลี่ยนแปลงของคำตอบที่ได้จาก AI',
    badge: 'LAB 02 · PROMPT ENGINEERING',
  },
  'agent-loop': {
    title: 'จำลองวงจรความคิดของ AI Agent (ReAct Execution Trace)',
    subtitle: 'กดรันทีละสเต็ปเพื่อดูวิธีที่ Agent วางแผน เรียกฐานข้อมูล ตรวจสอบกฎ และส่งคำตอบ',
    badge: 'LAB 03 · AUTONOMOUS AGENTS',
  },
  tokenizer: {
    title: 'เครื่องมือหั่นคำ Tokenizer ภาษาไทย vs ภาษาอังกฤษ',
    subtitle: 'พิมพ์ข้อความสดเพื่อดูว่าโมเดลภาษาหั่นประโยคออกเป็นก้อน Token และรหัสตัวเลขอย่างไร',
    badge: 'LAB 04 · TOKENIZATION',
  },
  temperature: {
    title: 'ทดลองปรับค่า Temperature และการกระจายความน่าจะเป็นของคำถัดไป',
    subtitle: 'เลื่อนสไลเดอร์เพื่อดูกราฟ Softmax Probability เปลี่ยนแปลงแบบสดๆ แล้วกดสุ่มคำตอบ',
    badge: 'LAB 05 · NEXT-TOKEN SAMPLING',
  },
  'rag-pipeline': {
    title: 'เปรียบเทียบการตอบคำถามองค์กร: ปิด RAG vs เปิด RAG',
    subtitle: 'เห็นภาพชัดเจนว่าการค้นคืนเอกสารจริงมาแนบในบริบทช่วยแก้ปัญหา AI มั่วข้อมูลได้อย่างไร',
    badge: 'LAB 06 · RAG ARCHITECTURE',
  },
  'harness-workbench': {
    title: 'ห้องทดลองประกอบร่าง Agent Harness (Model เดิม แต่เปลี่ยน Harness)',
    subtitle: 'ลองเปิด/ปิดเครื่องมือ ACI, Verification Loop, Skills, Context Compaction และ Sandbox แล้วดูอัตราทำงานสำเร็จเปลี่ยนทันที',
    badge: 'LAB 07 · HARNESS ENGINEERING',
  },
  'evals-judge': {
    title: 'จำลองระบบทดสอบ AI Evals & Regression Scorecard',
    subtitle: 'เปรียบเทียบระบบ 3 เวอร์ชันด้วย Code Graders + LLM-as-a-Judge เพื่อดูว่าทำไม Vibe Check แค่ข้อเดียวถึงอันตราย',
    badge: 'LAB 08 · AI EVALS & QA',
  },
  'gradient-descent': {
    title: 'ห้องทดลอง Gradient Descent: ดู Weight ปรับลงตามเส้นโค้ง Loss',
    subtitle: 'ลองปรับขนาดก้าว (Learning Rate) แล้วกดเดินทีละก้าวเพื่อดูว่าเครื่อง "เรียนรู้" จนความผิดพลาดต่ำลงได้อย่างไร',
    badge: 'LAB 09 · HOW MACHINES LEARN',
  },
  'attention-heatmap': {
    title: 'ห้องทดลอง Transformer Self-Attention (Query / Key / Value)',
    subtitle: 'สลับประโยคและ Attention Head เพื่อดูว่าคำสรรพนามดึงความหมายจากคำไหนในประโยค',
    badge: 'LAB 10 · SELF-ATTENTION',
  },
};

export const ConceptSimulator: React.FC<{ type: SimulatorType }> = ({ type }) => {
  const meta = SIMULATOR_META[type];

  return (
    <section className="rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 p-5 sm:p-6 space-y-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent-primary)]">
            <FlaskConical className="w-3.5 h-3.5" />
            {meta.badge}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">{meta.title}</h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{meta.subtitle}</p>
        </div>
      </div>

      {type === 'ai-layers' && <AILayersSimulator />}
      {type === 'tokenizer' && <TokenizerSimulator />}
      {type === 'temperature' && <TemperatureSimulator />}
      {type === 'prompt-builder' && <PromptBuilderSimulator />}
      {type === 'agent-loop' && <AgentLoopSimulator />}
      {type === 'rag-pipeline' && <RagPipelineSimulator />}
      {type === 'harness-workbench' && <HarnessWorkbenchSimulator />}
      {type === 'evals-judge' && <EvalsJudgeSimulator />}
      {type === 'gradient-descent' && <GradientDescentSimulator />}
      {type === 'attention-heatmap' && <AttentionHeatmapSimulator />}
    </section>
  );
};
