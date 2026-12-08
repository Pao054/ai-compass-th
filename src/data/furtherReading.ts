export interface FurtherReadingItem {
  title: string;
  source: string;
  url: string;
  note: string;
}

export const FURTHER_READING: Record<string, FurtherReadingItem[]> = {
  'mod-1-1': [
    {
      title: 'Computing Machinery and Intelligence (บทความต้นกำเนิด Turing Test)',
      source: 'Alan Turing (1950)',
      url: 'https://academic.oup.com/mind/article/LIX/236/433/986238',
      note: 'บทความคลาสสิกที่จุดประกายคำถามว่า "เครื่องจักรคิดได้หรือไม่"',
    },
    {
      title: 'AI Index Report (รายงานสถิติและภาพรวมวงการ AI ประจำปี)',
      source: 'Stanford HAI',
      url: 'https://hai.stanford.edu/research/ai-index-report',
      note: 'แหล่งข้อมูลตัวเลขจริงเกี่ยวกับพัฒนาการ AI ทั่วโลก',
    },
  ],
  'mod-1-2': [
    {
      title: 'A Visual Introduction to Machine Learning',
      source: 'R2D3',
      url: 'https://r2d3.us/visual-intro-to-machine-learning-part-1/',
      note: 'ภาพอินโฟกราฟิกแบบเลื่อนอ่านที่อธิบายการแบ่งข้อมูล Train/Test และ Overfitting ได้เห็นภาพที่สุด',
    },
    {
      title: 'Practical Deep Learning for Coders',
      source: 'fast.ai',
      url: 'https://course.fast.ai/',
      note: 'คอร์สเรียนฟรีระดับตำนานที่สอนจากตัวอย่างจริงก่อนลงทฤษฎี',
    },
  ],
  'mod-1-3': [
    {
      title: 'Denoising Diffusion Probabilistic Models (DDPM)',
      source: 'Ho et al. (2020) · arXiv',
      url: 'https://arxiv.org/abs/2006.11239',
      note: 'งานวิจัยสำคัญเบื้องหลัง AI สร้างภาพยุคใหม่',
    },
    {
      title: 'Hugging Face Open LLM Leaderboard & Models',
      source: 'Hugging Face',
      url: 'https://huggingface.co/models',
      note: 'คลังรวมโมเดล Open-Weights ที่ใหญ่ที่สุดในโลก',
    },
  ],
  'mod-1-4': [
    {
      title: 'Neural Networks (ซีรีส์วิดีโอภาพจำลอง 3 มิติ)',
      source: '3Blue1Brown (Grant Sanderson)',
      url: 'https://www.3blue1brown.com/topics/neural-networks',
      note: 'อธิบาย Neural Network, Gradient Descent และ Backpropagation ด้วยภาพที่เข้าใจง่ายที่สุดในโลก',
    },
    {
      title: 'Neural Networks: Zero to Hero',
      source: 'Andrej Karpathy',
      url: 'https://karpathy.ai/zero-to-hero.html',
      note: 'สอนเขียน micrograd และสร้างโมเดลภาษาตั้งแต่ศูนย์ด้วย Python',
    },
  ],
  'mod-1-5': [
    {
      title: 'Scaling Laws for Neural Language Models',
      source: 'Kaplan et al. (2020) · arXiv',
      url: 'https://arxiv.org/abs/2001.08361',
      note: 'งานวิจัยสำคัญที่ค้นพบความสัมพันธ์ระหว่างข้อมูล พลังคำนวณ และขนาดโมเดล',
    },
    {
      title: 'ImageNet Classification with Deep Convolutional Neural Networks (AlexNet)',
      source: 'Krizhevsky, Sutskever, Hinton (2012)',
      url: 'https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html',
      note: 'จุดเปลี่ยนทางประวัติศาสตร์ที่พิสูจน์พลังของ Deep Learning บน GPU',
    },
  ],
  'mod-2-1': [
    {
      title: 'Prompt Engineering Guide',
      source: 'Anthropic Documentation',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
      note: 'แนวทางปฏิบัติจริงเรื่อง System Prompts, Few-Shot และ XML/Structured Tags',
    },
    {
      title: 'Prompt Design Strategies',
      source: 'Google AI for Developers',
      url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies',
      note: 'คู่มือการออกแบบคำสั่งและตัวอย่างการใช้งานอย่างเป็นระบบ',
    },
  ],
  'mod-2-2': [
    {
      title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
      source: 'Yao et al. (2022) · arXiv',
      url: 'https://arxiv.org/abs/2210.03629',
      note: 'งานวิจัยต้นแบบของวงจร Thought → Action → Observation',
    },
    {
      title: 'Model Context Protocol (MCP) Specification',
      source: 'modelcontextprotocol.io',
      url: 'https://modelcontextprotocol.io/',
      note: 'เอกสารมาตรฐานเปิดสำหรับเชื่อมต่อ AI กับเครื่องมือและแหล่งข้อมูลภายนอก',
    },
  ],
  'mod-2-3': [
    {
      title: 'Building Effective Agents',
      source: 'Anthropic Engineering',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      note: 'บทความสำคัญที่แยกแยะว่างานไหนควรใช้ Workflow ธรรมดา และงานไหนควรใช้ Agent',
    },
  ],
  'mod-2-4': [
    {
      title: 'Classification: Accuracy, Recall, Precision, and Related Metrics',
      source: 'Google Machine Learning Crash Course',
      url: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall',
      note: 'บทเรียนฟรีพร้อมภาพประกอบที่อธิบายกับดัก Accuracy และ Precision/Recall ได้ชัดเจนมาก',
    },
  ],
  'mod-3-1': [
    {
      title: 'Let’s build the GPT Tokenizer',
      source: 'Andrej Karpathy',
      url: 'https://www.youtube.com/watch?v=zduSFxRajkE',
      note: 'เจาะลึกกลไก BPE Tokenizer และเหตุผลที่ภาษาอื่นที่ไม่ใช่อังกฤษใช้ Token มากกว่า',
    },
    {
      title: 'Efficient Estimation of Word Representations (word2vec)',
      source: 'Mikolov et al. (2013) · arXiv',
      url: 'https://arxiv.org/abs/1301.3781',
      note: 'งานวิจัยต้นทางของเวกเตอร์แทนความหมายคำ',
    },
  ],
  'mod-3-2': [
    {
      title: 'Training Language Models to Follow Instructions with Human Feedback (InstructGPT)',
      source: 'Ouyang et al. (2022) · arXiv',
      url: 'https://arxiv.org/abs/2203.02155',
      note: 'อธิบาย 3 ขั้นตอน Pre-training → SFT → RLHF ที่เปลี่ยนโมเดลภาษาให้คุยรู้เรื่อง',
    },
  ],
  'mod-3-3': [
    {
      title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
      source: 'Lewis et al. (2020) · arXiv',
      url: 'https://arxiv.org/abs/2005.11401',
      note: 'งานวิจัยต้นกำเนิดแนวคิด RAG',
    },
  ],
  'mod-3-4': [
    {
      title: 'Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer',
      source: 'Shazeer et al. (2017) · arXiv',
      url: 'https://arxiv.org/abs/1701.06538',
      note: 'รากฐานของสถาปัตยกรรม MoE ที่ใช้กันในโมเดลขนาดใหญ่ยุคปัจจุบัน',
    },
    {
      title: 'llama.cpp — รันโมเดล Quantized บนเครื่องส่วนตัว',
      source: 'GitHub (ggml-org)',
      url: 'https://github.com/ggml-org/llama.cpp',
      note: 'โปรเจกต์ Open-Source สำคัญที่ทำให้รัน Local LLM แบบ 4-bit บนโน้ตบุ๊กได้',
    },
  ],
  'mod-3-5': [
    {
      title: 'Attention Is All You Need',
      source: 'Vaswani et al. (2017) · arXiv',
      url: 'https://arxiv.org/abs/1706.03762',
      note: 'งานวิจัยประวัติศาสตร์ที่เปิดตัวสถาปัตยกรรม Transformer และ Scaled Dot-Product Attention',
    },
    {
      title: 'The Illustrated Transformer',
      source: 'Jay Alammar',
      url: 'https://jalammar.github.io/illustrated-transformer/',
      note: 'บทความภาพประกอบอธิบาย Q, K, V ที่อ่านเข้าใจง่ายและโด่งดังที่สุด',
    },
  ],
  'mod-4-1': [
    {
      title: 'SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering',
      source: 'Yang et al. (2024) · arXiv',
      url: 'https://arxiv.org/abs/2405.15793',
      note: 'งานวิจัยที่พิสูจน์ว่าแค่ปรับรูปแบบเครื่องมือให้เหมาะกับโมเดล (ACI) ก็เพิ่มความสำเร็จได้มาก',
    },
    {
      title: 'SWE-bench Leaderboard',
      source: 'Princeton NLP',
      url: 'https://www.swebench.com/',
      note: 'ดูคะแนนของ Agent Harness ต่างๆ เมื่อใช้โมเดลเดียวกัน',
    },
  ],
  'mod-4-2': [
    {
      title: 'Effective Context Engineering for AI Agents',
      source: 'Anthropic Engineering',
      url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      note: 'อธิบายการแก้ Context Rot, Compaction และ Just-in-Time Retrieval',
    },
    {
      title: 'Agent Skills Open Specification',
      source: 'agentskills.io',
      url: 'https://agentskills.io/',
      note: 'มาตรฐานเปิดของการจัดทำคู่มือ SKILL.md แบบ Progressive Disclosure',
    },
  ],
  'mod-4-3': [
    {
      title: 'How we built our multi-agent research system',
      source: 'Anthropic Engineering',
      url: 'https://www.anthropic.com/engineering/multi-agent-research-system',
      note: 'กรณีศึกษาจริงของการแยก Subagents เพื่อ Context Isolation และทำงานขนาน',
    },
  ],
  'mod-4-4': [
    {
      title: 'Your AI Product Needs Evals',
      source: 'Hamel Husain',
      url: 'https://hamel.dev/blog/posts/evals/',
      note: 'คู่มือภาคปฏิบัติที่ได้รับการอ้างอิงมากที่สุดเรื่องการสร้างชุด Evals และ Error Analysis',
    },
    {
      title: 'Chatbot Arena (LMSYS)',
      source: 'LMArena',
      url: 'https://lmarena.ai/',
      note: 'แพลตฟอร์มโหวตเปรียบเทียบคำตอบโมเดลแบบไม่เปิดเผยชื่อ',
    },
  ],
  'mod-5-1': [
    {
      title: 'WebArena: A Realistic Web Environment for Building Autonomous Agents',
      source: 'Zhou et al. (2023) · arXiv',
      url: 'https://arxiv.org/abs/2307.13854',
      note: 'ชุดทดสอบมาตรฐานสำหรับวัดความสามารถของ Browser Agents บนเว็บจริง',
    },
  ],
  'mod-5-2': [
    {
      title: 'Highly accurate protein structure prediction with AlphaFold',
      source: 'Jumper et al. (2021) · Nature',
      url: 'https://www.nature.com/articles/s41586-021-03819-2',
      note: 'งานวิจัย AlphaFold 2 ที่เปลี่ยนวงการชีววิทยาโครงสร้าง',
    },
    {
      title: 'RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control',
      source: 'Google DeepMind (2023) · arXiv',
      url: 'https://arxiv.org/abs/2307.15818',
      note: 'จุดเริ่มต้นของแนวคิดโมเดล VLA สำหรับหุ่นยนต์ยุคใหม่',
    },
  ],
  'mod-5-3': [
    {
      title: 'AI Engineering (Book & Resources)',
      source: 'Chip Huyen',
      url: 'https://huyenchip.com/books/',
      note: 'กรอบคิดการสร้างแอป AI ระดับองค์กร การประเมินต้นทุน และการเลือกสถาปัตยกรรม',
    },
  ],
  'mod-5-4': [
    {
      title: 'Typhoon — Open Thai Large Language Models',
      source: 'SCB 10X',
      url: 'https://opentyphoon.ai/',
      note: 'โครงการพัฒนาและเผยแพร่โมเดลภาษาไทย Open-Weights พร้อมบทความเทคนิคภาษาไทย',
    },
    {
      title: 'สำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส. / PDPC Thailand)',
      source: 'PDPC Thailand',
      url: 'https://www.pdpc.or.th/',
      note: 'แนวปฏิบัติและข้อกฎหมาย PDPA ฉบับทางการของประเทศไทย',
    },
  ],
  'mod-6-1': [
    {
      title: 'Survey of Hallucination in Natural Language Generation',
      source: 'Ji et al. (2023) · ACM Computing Surveys',
      url: 'https://dl.acm.org/doi/10.1145/3571730',
      note: 'บทความสำรวจสาเหตุและวิธีลดอาการหลอนของโมเดลภาษา',
    },
  ],
  'mod-6-2': [
    {
      title: 'OWASP Top 10 for Large Language Model Applications',
      source: 'OWASP Foundation',
      url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/',
      note: 'รายการภัยคุกคามมาตรฐานโลกสำหรับแอปพลิเคชัน LLM รวมถึง Prompt Injection',
    },
    {
      title: 'The Lethal Trifecta for AI Agents',
      source: 'Simon Willison',
      url: 'https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/',
      note: 'อธิบาย 3 เงื่อนไขที่ทำให้ AI Agent เสี่ยงถูกขโมยข้อมูลผ่าน Indirect Prompt Injection',
    },
  ],
  'mod-6-3': [
    {
      title: 'EU Artificial Intelligence Act (Regulation 2024/1689)',
      source: 'European Union',
      url: 'https://artificialintelligenceact.eu/',
      note: 'กฎหมายกำกับดูแล AI ตามระดับความเสี่ยงฉบับแรกของโลก',
    },
    {
      title: 'NIST AI Risk Management Framework (AI RMF)',
      source: 'NIST',
      url: 'https://www.nist.gov/itl/ai-risk-management-framework',
      note: 'กรอบบริหารความเสี่ยง AI ที่องค์กรทั่วโลกใช้อ้างอิง',
    },
  ],
  'mod-6-4': [
    {
      title: 'Concrete Problems in AI Safety',
      source: 'Amodei et al. (2016) · arXiv',
      url: 'https://arxiv.org/abs/1606.06565',
      note: 'บทความรากฐานเรื่อง Specification Gaming และปัญหาความปลอดภัยเชิงปฏิบัติของ AI',
    },
    {
      title: 'Mapping the Mind of a Large Language Model (Interpretability)',
      source: 'Anthropic Research',
      url: 'https://www.anthropic.com/research/mapping-mind-language-model',
      note: 'งานวิจัยการส่องดูแนวคิดที่ซ่อนอยู่ภายในโครงข่ายประสาทเทียมของโมเดลภาษา',
    },
  ],
};
