export const ATS_KEYWORD_TAXONOMY = {
  'Frontend & UI': [
    'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3',
    'Redux', 'Zustand', 'React Query', 'TanStack Query', 'Vite', 'Webpack', 'GraphQL',
    'Accessibility', 'WCAG', 'Responsive Design', 'Figma', 'Framer Motion', 'Vue', 'Angular',
  ],
  'Backend & APIs': [
    'Node.js', 'Express', 'NestJS', 'Python', 'FastAPI', 'Django', 'Flask', 'Java',
    'Spring Boot', 'Go', 'REST API', 'Microservices', 'WebSockets', 'gRPC', 'JWT', 'OAuth',
  ],
  'Databases & Storage': [
    'MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'Prisma',
    'DynamoDB', 'Firebase', 'Supabase', 'SQL', 'NoSQL', 'Database Indexing',
  ],
  'Cloud & DevOps': [
    'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Terraform',
    'Netlify', 'Vercel', 'Linux', 'Nginx', 'Serverless', 'Monitoring',
  ],
  'AI, ML & Data': [
    'OpenAI', 'LLM', 'RAG', 'LangChain', 'PyTorch', 'TensorFlow', 'Scikit-learn',
    'Pandas', 'NumPy', 'NLP', 'Computer Vision', 'Machine Learning', 'Deep Learning',
    'Prompt Engineering', 'Vector Database', 'Data Visualization',
  ],
  'Testing & Quality': [
    'Jest', 'Vitest', 'React Testing Library', 'Playwright', 'Cypress', 'Unit Testing',
    'Integration Testing', 'TDD', 'Code Review', 'Performance Optimization',
  ],
  'Engineering & Leadership': [
    'Agile', 'Scrum', 'System Design', 'Architecture', 'Mentoring', 'Cross-functional',
    'Stakeholder Management', 'Technical Roadmap', 'Git', 'Documentation',
  ],
};

export const ROLE_PROFILES = [
  {
    roleId: 'senior-frontend',
    title: 'Senior Frontend React Engineer',
    category: 'Frontend Engineering',
    coreSkills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Next.js', 'Vite'],
    bonusSkills: ['Redux', 'Zustand', 'React Query', 'Accessibility', 'Jest', 'Playwright', 'Performance Optimization', 'GraphQL'],
    rationale: 'Strong command of modern React architecture, state management, and responsive UI systems.',
  },
  {
    roleId: 'fullstack-mern',
    title: 'Full-Stack Software Engineer',
    category: 'Full-Stack Development',
    coreSkills: ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'TypeScript', 'REST API', 'Git'],
    bonusSkills: ['PostgreSQL', 'Docker', 'AWS', 'Next.js', 'Redis', 'CI/CD', 'Tailwind CSS', 'Mongoose'],
    rationale: 'End-to-end ownership across React frontends, Node/Express APIs, and database persistence.',
  },
  {
    roleId: 'backend-engineer',
    title: 'Backend / API Engineer',
    category: 'Backend Systems',
    coreSkills: ['Node.js', 'Express', 'Python', 'REST API', 'PostgreSQL', 'MongoDB', 'SQL', 'JWT'],
    bonusSkills: ['Microservices', 'Redis', 'Docker', 'Kubernetes', 'gRPC', 'GraphQL', 'System Design', 'AWS'],
    rationale: 'Solid foundation in API design, authentication, data modeling, and scalable backend services.',
  },
  {
    roleId: 'ai-ml-engineer',
    title: 'AI / ML Engineer',
    category: 'Artificial Intelligence',
    coreSkills: ['Python', 'Machine Learning', 'OpenAI', 'LLM', 'PyTorch', 'TensorFlow', 'NLP', 'RAG'],
    bonusSkills: ['LangChain', 'FastAPI', 'Vector Database', 'Prompt Engineering', 'Docker', 'Scikit-learn', 'Deep Learning'],
    rationale: 'Hands-on capability building LLM applications, ML pipelines, and intelligent automation.',
  },
  {
    roleId: 'data-scientist',
    title: 'Data Scientist',
    category: 'Data & Analytics',
    coreSkills: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SQL', 'Machine Learning', 'Data Visualization'],
    bonusSkills: ['PyTorch', 'TensorFlow', 'Deep Learning', 'NLP', 'AWS', 'Docker'],
    rationale: 'Analytical strength in statistical modeling, feature engineering, and predictive analytics.',
  },
  {
    roleId: 'devops-cloud',
    title: 'DevOps / Cloud Engineer',
    category: 'Infrastructure & SRE',
    coreSkills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'GitHub Actions', 'Linux', 'Terraform'],
    bonusSkills: ['GCP', 'Azure', 'Nginx', 'Monitoring', 'Python', 'Serverless'],
    rationale: 'Experience automating deployments, container orchestration, and cloud infrastructure.',
  },
  {
    roleId: 'ui-ux-engineer',
    title: 'UI / Design Engineer',
    category: 'Design Engineering',
    coreSkills: ['React', 'CSS3', 'HTML5', 'Tailwind CSS', 'Figma', 'Responsive Design', 'Accessibility'],
    bonusSkills: ['Framer Motion', 'WCAG', 'TypeScript', 'Next.js', 'Vite'],
    rationale: 'Bridges visual craft and frontend engineering with accessible, responsive interfaces.',
  },
  {
    roleId: 'qa-automation',
    title: 'QA Automation Engineer',
    category: 'Quality Engineering',
    coreSkills: ['Playwright', 'Cypress', 'Jest', 'Vitest', 'Unit Testing', 'Integration Testing', 'CI/CD'],
    bonusSkills: ['TypeScript', 'JavaScript', 'Python', 'React Testing Library', 'TDD'],
    rationale: 'Focused on automated test coverage, regression prevention, and release reliability.',
  },
  {
    roleId: 'tech-lead',
    title: 'Technical Lead / Engineering Manager',
    category: 'Engineering Leadership',
    coreSkills: ['System Design', 'Architecture', 'Mentoring', 'Code Review', 'Agile', 'Cross-functional'],
    bonusSkills: ['Technical Roadmap', 'Stakeholder Management', 'CI/CD', 'React', 'Node.js', 'AWS'],
    rationale: 'Demonstrates architectural ownership, team mentorship, and cross-functional delivery.',
  },
  {
    roleId: 'product-manager',
    title: 'Technical Product Manager',
    category: 'Product Management',
    coreSkills: ['Agile', 'Scrum', 'Cross-functional', 'Stakeholder Management', 'Technical Roadmap', 'Documentation'],
    bonusSkills: ['SQL', 'Data Visualization', 'Figma', 'REST API', 'Mentoring'],
    rationale: 'Combines product strategy, stakeholder alignment, and technical fluency.',
  },
];

export const WEAK_VERB_REPLACEMENTS = {
  'worked on': 'Engineered',
  'helped with': 'Collaborated to deliver',
  'responsible for': 'Spearheaded',
  'assisted in': 'Contributed to',
  'did': 'Executed',
  'made': 'Architected',
  'handled': 'Managed',
  'was part of': 'Partnered on',
  'participated in': 'Drove',
  'used': 'Leveraged',
  'built': 'Architected and shipped',
  'created': 'Designed and launched',
  'fixed': 'Resolved',
  'improved': 'Optimized',
};

export const SAMPLE_CVS = [
  {
    label: 'Full-Stack React & Node Engineer',
    targetRole: 'Senior Frontend React Engineer',
    text: `Muhammad Furqan
furqan.dev@example.com | +92-300-1234567 | github.com/furqanzubair | linkedin.com/in/muhammad-furqan

SUMMARY
Full-Stack Software Engineer with 4+ years of experience building scalable web applications using React, TypeScript, Node.js, Express, and MongoDB. Passionate about clean UI architecture, performance optimization, and AI-powered developer tools.

EXPERIENCE
Senior Frontend Developer — TechNova Labs (2023 – Present)
- Built a multi-tenant analytics dashboard in React, TypeScript, and Tailwind CSS serving 45,000+ monthly active users.
- Reduced initial bundle size by 38% and improved Lighthouse performance score from 64 to 96 through route-level code splitting and memoization.
- Worked on REST API integration with Node.js, Express, and MongoDB Mongoose schemas.
- Responsible for mentoring 3 junior developers and leading weekly code reviews.

Software Engineer — CloudPulse Solutions (2021 – 2023)
- Created an AI resume screening tool using OpenAI API, React, and Vite.
- Helped with CI/CD pipelines using GitHub Actions and Docker for automated deployments.
- Improved database query latency by 42% by adding compound MongoDB indexes and Redis caching.

SKILLS
Frontend: React, Next.js, TypeScript, JavaScript, Tailwind CSS, Vite, HTML5, CSS3, Redux, Accessibility
Backend: Node.js, Express, REST API, JWT, Python, FastAPI
Database & Cloud: MongoDB, Mongoose, PostgreSQL, Redis, Docker, GitHub Actions, Netlify, AWS
Testing: Jest, React Testing Library, Playwright

EDUCATION
B.S. in Computer Science — FAST National University (2017 – 2021)

PROJECTS
ResumeAI Pro — Open-source ATS resume analyzer with PDF/DOCX parsing, OpenAI rewrites, and MongoDB record storage.`,
  },
  {
    label: 'AI / ML Engineer',
    targetRole: 'AI / ML Engineer',
    text: `Ayesha Khan
ayesha.ml@example.com | github.com/ayeshaml | linkedin.com/in/ayesha-khan

SUMMARY
AI/ML Engineer specializing in LLM applications, RAG pipelines, and production NLP systems using Python, PyTorch, LangChain, and FastAPI.

EXPERIENCE
Machine Learning Engineer — DataMind AI (2022 – Present)
- Engineered a retrieval-augmented generation (RAG) assistant using OpenAI, LangChain, and Vector Database indexing, cutting support ticket resolution time by 51%.
- Fine-tuned transformer models in PyTorch for document classification with 93.4% F1 score.
- Deployed containerized FastAPI inference microservices on AWS using Docker and CI/CD.
- Worked on prompt engineering evaluation harnesses and automated regression tests.

EDUCATION
M.S. in Artificial Intelligence — NUST

SKILLS
Python, PyTorch, TensorFlow, Scikit-learn, LLM, RAG, OpenAI, LangChain, NLP, FastAPI, Docker, AWS, Pandas, NumPy, SQL`,
  },
];
