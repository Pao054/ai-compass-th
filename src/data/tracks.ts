import { LearningTrack } from './types';

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'foundation',
    number: '01',
    title: 'ปูพื้นฐานโลก AI',
    englishTitle: 'AI Foundations & Mental Models',
    description:
      'เข้าใจภาพใหญ่ตั้งแต่ความแตกต่างระหว่าง AI / ML / Deep Learning / GenAI วิธีที่เครื่องจักรเรียนรู้จากข้อมูล ไปจนถึงแผนที่โมเดลยุคใหม่',
    audience: 'สำหรับผู้เริ่มต้นและทุกคนที่อยากเห็นภาพรวมชัดเจน',
    accentColor: 'terracotta',
  },
  {
    id: 'practitioner',
    number: '02',
    title: 'ใช้งานจริง & สั่งงาน AI ระดับโปร',
    englishTitle: 'Prompt Engineering, Workflows & Agents',
    description:
      'ยกระดับจากผู้ใช้ทั่วไปสู่ผู้ควบคุม AI ด้วยโครงสร้าง Prompt ที่แม่นยำ วงจรคิดของ AI Agents, MCP และการประยุกต์เข้ากับสายงานจริง',
    audience: 'สำหรับคนทำงาน ครีเอเตอร์ นักวิเคราะห์ และผู้สร้างระบบอัตโนมัติ',
    accentColor: 'teal',
  },
  {
    id: 'technical',
    number: '03',
    title: 'เจาะลึกสมองกล LLM & การรันโมเดล',
    englishTitle: 'LLM Internals, RAG, MoE, Quantization & Caching',
    description:
      'เปิดฝาเครื่องดูกลไก Tokens, Embeddings, Self-Attention, RAG vs Fine-Tuning ไปจนถึงสถาปัตยกรรม MoE, Prompt Caching และการรัน Local AI',
    audience: 'สำหรับสายเทคนิค นักพัฒนา และผู้วางสถาปัตยกรรมระบบ AI',
    accentColor: 'amber',
  },
  {
    id: 'harness',
    number: '04',
    title: 'วิศวกรรม Harness, Context & ระบบวัดผล Evals',
    englishTitle: 'Agent Harnesses, Context Engineering, Multi-Agent & Evals',
    description:
      'หัวใจสำคัญของ AI ยุคใหม่: ทำไม Harness ถึงเป็นตัวตัดสินความเก่งของ Agent, การจัดการ Context Rot/Skills, การจัดทัพ Multi-Agent และการสร้างระบบ Evals วัดผลจริง',
    audience: 'สำหรับ AI Builders, Software Engineers และผู้สร้างผลิตภัณฑ์ AI',
    accentColor: 'terracotta',
  },
  {
    id: 'frontier',
    number: '05',
    title: 'พรมแดนใหม่ & กลยุทธ์ AI ในองค์กร',
    englishTitle: 'Computer-Use, Voice, World Models, Robotics & AI ROI',
    description:
      'สำรวจเทคโนโลยีคลื่นลูกถัดไป: AI ควบคุมหน้าจอและเสียงเรียลไทม์, World Models, หุ่นยนต์ VLA, AI เพื่องานวิจัยวิทยาศาสตร์ และการคำนวณความคุ้มค่าในองค์กร',
    audience: 'สำหรับผู้นำองค์กร Product Managers และผู้ติดตามเทรนด์อนาคต',
    accentColor: 'teal',
  },
  {
    id: 'safety',
    number: '06',
    title: 'ความปลอดภัย จริยธรรม & ทักษะมนุษย์',
    englishTitle: 'Safety, Hallucinations, Security, Governance & Human Edge',
    description:
      'รู้เท่าทันอาการหลอน (Hallucination), อคติข้อมูล, ภัยคุกคาม Prompt Injection, Sandboxing, กฎหมายลิขสิทธิ์ และทักษะมนุษย์ที่ AI แทนไม่ได้',
    audience: 'ความรู้จำเป็นสำหรับผู้ใช้งานและผู้กำหนดนโยบายทุกคน',
    accentColor: 'ink',
  },
];
