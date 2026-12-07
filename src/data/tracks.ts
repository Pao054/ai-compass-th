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
      'ยกระดับจากผู้ใช้ทั่วไปสู่ผู้ควบคุม AI ด้วยโครงสร้าง Prompt ที่แม่นยำ การออกแบบ AI Agents และการประยุกต์เข้ากับสายงานจริง',
    audience: 'สำหรับคนทำงาน ครีเอเตอร์ นักวิเคราะห์ และผู้สร้างระบบอัตโนมัติ',
    accentColor: 'teal',
  },
  {
    id: 'technical',
    number: '03',
    title: 'เจาะลึกเบื้องหลังเทคโนโลยี LLM',
    englishTitle: 'Under the Hood: Tokens, Transformers & RAG',
    description:
      'เปิดฝาเครื่องดูกลไกการทำงานจริง ทั้ง Tokens, Vector Embeddings, Self-Attention, Temperature และการเชื่อมข้อมูลองค์กรด้วย RAG vs Fine-Tuning',
    audience: 'สำหรับสายเทคนิค นักพัฒนา และผู้วางสถาปัตยกรรมระบบ AI',
    accentColor: 'amber',
  },
  {
    id: 'safety',
    number: '04',
    title: 'ข้อจำกัด ความปลอดภัย & อนาคตยุค AI',
    englishTitle: 'Safety, Hallucinations, Privacy & Human Edge',
    description:
      'รู้เท่าทันอาการหลอน (Hallucination), อคติของข้อมูล, ภัยคุกคาม Prompt Injection, กฎหมายลิขสิทธิ์ และทักษะมนุษย์ที่ AI แทนไม่ได้',
    audience: 'ความรู้จำเป็นสำหรับผู้ใช้งานและผู้กำหนดนโยบายทุกคน',
    accentColor: 'ink',
  },
];
