export const portfolioData = {
  person: {
    name: 'Chandni Rawat',
    initials: 'CR',
    typedRoles: [
      'Full Stack Developer',
      'AI Engineer',
      'CS Engineering Student',
    ],
    subtitle:
      'B.Tech Computer Science Engineering student at GLA University, Mathura (Aug 2024 – May 2028), passionate about full-stack web development, real-time systems, and AI engineering.',
    roleLine: 'Computer Science Engineering Student | Full Stack Developer | AI Engineer',
    email: 'chandnirawat73@gmail.com',
    phone: '+91 9792039968',
    resumeUrl: '/Chandni_Rawat_Resume.pdf',
    education: [
      {
        institution: 'GLA University, Mathura',
        degree: 'B.Tech in Computer Science and Engineering',
        period: 'Aug 2024 – May 2028',
        score: 'CPI: 7.9',
      },
      {
        institution: "Bhavan's KDK Vidya Mandir",
        degree: 'Senior Secondary (CBSE)',
        period: '2024 · Sonebhadra, UP',
        score: '84.4%',
      },
      {
        institution: "Bhavan's KDK Vidya Mandir",
        degree: 'Secondary (CBSE)',
        period: '2022 · Sonebhadra, UP',
        score: '91%',
      },
    ],
    bio: [
      'I am a Computer Science and Engineering undergraduate at GLA University, Mathura (CPI: 7.9), focused on Full Stack Development, real-time backend systems, and AI Engineering.',
      'I build production-ready web platforms with React.js, Node.js, Express.js, MongoDB, and Redis, alongside stateful AI workflows powered by Python, FastAPI, LangGraph, and Google Gemini.',
    ],
    achievements: [
      'Secured Rank 13 among the Top 20 finalists in Deviathon Hackathon.',
      'Solved 300+ Data Structures and Algorithms problems on LeetCode.',
      'Certified in Python (Basic) by HackerRank.',
    ],
    leadership: {
      role: 'Content Team Head – CodeBusters',
      org: 'Technical Club · GLA University',
      points: [
        'Lead content planning and coordination for technical events and club activities.',
        'Organized Byte Battle 3.0, a competitive coding event at the university.',
      ],
    },
    socials: [
      {
        label: 'GitHub',
        href: 'https://github.com/Chandni123-rawat',
        handle: 'github.com/Chandni123-rawat',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/chandni-rawat-4b1a8b307/',
        handle: 'in/chandni-rawat-4b1a8b307',
      },
      {
        label: 'LeetCode',
        href: 'https://leetcode.com/u/Chandni_rawat77/',
        handle: 'leetcode.com/u/Chandni_rawat77',
      },
    ],
  },

  skills: [
    {
      category: 'Programming Languages',
      items: ['Java', 'JavaScript (ES6+)', 'Python'],
    },
    {
      category: 'Frontend',
      items: ['React.js', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3', 'React Hooks', 'React Router', 'Context API'],
    },
    {
      category: 'Backend & Real-Time',
      items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Server-Sent Events (SSE)', 'Socket.IO', 'Web Push', 'JWT Authentication'],
    },
    {
      category: 'AI & LLM',
      items: ['LangGraph', 'Google Gemini API', 'Pydantic', 'PyMuPDF'],
    },
    {
      category: 'Databases & Caching',
      items: ['MongoDB', 'Mongoose', 'Redis'],
    },
    {
      category: 'Core CS & Tools',
      items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Docker', 'Docker Compose', 'Git', 'GitHub', 'Vercel', 'Render', 'Postman'],
    },
  ],

  projects: [
    {
      title: 'ProjIQ – AI Interview Prep Platform',
      description:
        'Turn your resume projects into interview-ready knowledge with in-memory PDF extraction, LangGraph routing, and live AI question streaming.',
      highlights: [
        'Three-service platform (React, Express, FastAPI + Docker) with RAM-only PyMuPDF parsing and SSE streaming.',
        'LangGraph + Gemini pipeline with Pydantic v2 validation, conditional routing, retry handling, and fallback.',
        'Redis Lua-script rate limiting, httpOnly JWT auth with Redis token revocation, and HMAC service auth.',
      ],
      tags: ['React.js', 'Express.js', 'FastAPI', 'LangGraph', 'MongoDB', 'Redis', 'Docker', 'Gemini'],
      category: 'AI / GenAI',
      liveUrl: 'https://proj-iq.vercel.app',
      repoUrl: 'https://github.com/Chandni123-rawat/ProjIQ',
    },
    {
      title: 'RaktSetu – Real-Time Blood Donation Platform',
      description:
        'Real-time blood donation & emergency response platform (MERN + Socket.IO + Web Push) connecting hospitals with eligible blood donors within 50 km using MongoDB 2dsphere geospatial matching and privacy-gated contact sharing.',
      highlights: [
        '5–50 km donor matching via MongoDB 2dsphere $near queries, 90-day eligibility checks, and 3-step location fallback.',
        'Two-layer real-time notifications with JWT-authenticated Socket.IO rooms and Service Worker Web Push.',
        'Role-based JWT auth, privacy-gated contact sharing, and atomic findOneAndUpdate locking.',
      ],
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Web Push', 'JWT'],
      category: 'Full Stack',
      liveUrl: 'https://rakt-setu-one.vercel.app/',
      repoUrl: 'https://github.com/Chandni123-rawat/RaktSetu',
    },
  ],

  engineeringLab: [
    {
      title: 'Full Stack Web Systems',
      tag: 'MERN Stack',
      description:
        'Designing responsive React.js interfaces backed by RESTful Node.js, Express.js, and MongoDB services.',
    },
    {
      title: 'Backend APIs & Real-Time',
      tag: 'Socket.IO & Redis',
      description:
        'Building low-latency notifications, geospatial queries, atomic locking, and Redis-backed rate limiting.',
    },
    {
      title: 'Agentic AI Workflows',
      tag: 'GenAI & LangGraph',
      description:
        'Orchestrating multi-step AI pipelines with Python, FastAPI, LangGraph, Pydantic v2, and Google Gemini.',
    },
  ],
};
