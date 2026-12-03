export const PROFILE = {
  initials: 'RA',
  firstName: 'Riya',
  lastName: 'Arora',
  eyebrow: 'Bennett University · B.Tech CSE',
  rolePrefix: 'Web Developer',
  roleSuffix: 'CSE Student',
  intro:
    'Computer Science Engineering student passionate about software development, problem-solving, and building practical technology solutions. Experienced in developing full-stack web applications and exploring AI/ML and cybersecurity.',
  portrait: '/img/riya.jpg',
  portraitAlt: 'Portrait of Riya Arora',
  email: 'riyariarora@gmail.com',
  github: 'https://github.com/riyariarora-bit',
  githubLabel: 'github.com/riyariarora-bit',
  linkedin: 'https://linkedin.com/in/riya-arora-457277343',
  location: 'Greater Noida, India',
  availability: 'Open to SWE & Web Dev Internships',
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT = {
  background:
    "I went to school in New Delhi, then completed Classes 11 and 12 under the IB programme at Blindern High School in Norway. Studying in two countries taught me to adapt quickly and learn in different ways. Today I'm pursuing B.Tech in Computer Science & Engineering at Bennett University, where I build web projects and explore AI/ML and cybersecurity.",
  interests: ['Singing', 'Drawing', 'Making projects'],
};

export const TOOLKIT = [
  { group: 'Languages', items: ['C++', 'Python', 'Java', 'JavaScript', 'SQL'] },
  { group: 'Web & Frameworks', items: ['HTML', 'CSS', 'React', 'Flask', 'FastAPI', 'Node.js'] },
  { group: 'Databases', items: ['MySQL', 'SQLite'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Linux'] },
  { group: 'AI tools', items: ['Claude', 'Cursor', 'Antigravity', 'Gemini API'] },
  { group: 'Concepts', items: ['DSA', 'DBMS', 'Operating Systems', 'Computer Networks'] },
  { group: 'Soft skills', items: ['Problem-solving', 'Quick learner', 'Adaptable', 'Time management'] },
];

export const PROJECT_FILTERS = ['All', 'AI & ML', 'Security', 'Web Apps'];

export const PROJECTS = [
  {
    name: 'VoiceShield',
    tag: 'AI / Security',
    categories: ['AI & ML', 'Security'],
    year: '2026',
    desc: 'Voice deepfake detection and call-screening system that determines whether an audio recording contains genuine human speech (bonafide) or AI-generated synthetic/voice-converted speech (spoof).',
    highlights: [
      'React frontend paired with a FastAPI inference backend for real-time audio risk scoring',
      'Raw-waveform preprocessing with WavLM / XLS-R feature extraction and graph-attention classification',
    ],
    stack: ['Python', 'FastAPI', 'React', 'Machine Learning'],
    href: 'https://github.com/riyariarora-bit',
  },
  {
    name: 'AI Resume Generator',
    tag: 'Web App / AI',
    categories: ['AI & ML', 'Web Apps'],
    year: '2026',
    desc: 'Flask-based resume builder featuring ATS compatibility scoring, AI-generated professional summaries via Gemini, multi-format import, and PDF export.',
    highlights: [
      'Supports importing existing resume details from PDF, DOCX, JSON, or plain text',
      'SQLite-backed user authentication, draft saving, and versioned resume storage',
    ],
    stack: ['Python', 'Flask', 'Gemini API', 'SQLite'],
    href: 'https://github.com/riyariarora-bit',
  },
  {
    name: 'DFA-NFA String Visualizer',
    tag: 'Automata Theory',
    categories: ['Web Apps'],
    year: '2026',
    desc: 'Interactive automata theory simulator for constructing and visualizing deterministic (DFA) and nondeterministic (NFA) finite automata and tracing string acceptance.',
    highlights: [
      'Step-by-step state transition visualization for custom regular languages',
      'Pure browser-based interactive canvas with zero external dependencies',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    href: 'https://github.com/riyariarora-bit',
  },
  {
    name: 'Care4U',
    tag: 'Healthcare',
    categories: ['Web Apps'],
    year: '2025',
    desc: 'Smart healthcare management system built in a 3-member team, featuring patient and doctor dashboards, symptom tracking, reminders, and structured medical views.',
    highlights: [
      'Designed responsive multi-page templates for appointments, medical history, and hospital lookup',
      'Focused on clear information hierarchy and accessible everyday usability',
    ],
    stack: ['HTML', 'CSS', 'Python', 'Flask'],
    href: 'https://github.com/riyariarora-bit/Care4U',
  },
  {
    name: 'Placement Management System',
    tag: 'Full-Stack Web',
    categories: ['Web Apps'],
    year: '2026',
    desc: 'Campus placement portal managing student profiles, protected PDF resume uploads, company drives, and administrative workflows.',
    highlights: [
      'Role-based access controls with secure session handling and protected file download routes',
      'Includes automated unittest coverage for core placement workflows',
    ],
    stack: ['Python', 'Flask', 'SQLite', 'HTML / CSS'],
    href: 'https://github.com/riyariarora-bit',
  },
  {
    name: 'SMS 2FA Auth Demo',
    tag: 'Security',
    categories: ['Security', 'Web Apps'],
    year: '2026',
    desc: 'Real SMS-based two-factor authentication demonstration powered by Twilio OTP delivery with a deterministic local demo fallback mode.',
    highlights: [
      'Implements phone verification, OTP generation, and time-bound code validation',
      'Graceful mock fallback mode for offline and local development testing',
    ],
    stack: ['Node.js', 'Express', 'Twilio', 'JavaScript'],
    href: 'https://github.com/riyariarora-bit',
  },
  {
    name: 'Zero-Day Vulnerability Project',
    tag: 'Security',
    categories: ['Security'],
    year: '2025',
    desc: 'Web application interface designed to present vulnerability metrics, severity breakdowns, and security incident tracking information.',
    highlights: [
      'Structured dashboard views for tracking advisories and risk levels',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    href: 'https://github.com/riyariarora-bit/Zero-Day-Vulnerability-Project',
  },
  {
    name: 'Smart Tourist Safety App',
    tag: 'Travel / Safety',
    categories: ['Web Apps'],
    year: '2025',
    desc: 'Responsive tourist safety interface built for quick access to emergency resources, local alerts, and intuitive travel guidance.',
    highlights: [
      'Mobile-first layout designed for high readability under urgent scenarios',
    ],
    stack: ['HTML', 'CSS'],
    href: 'https://github.com/riyariarora-bit/smart-tourist-safety-app',
  },
  {
    name: 'Letter Tracker',
    tag: 'Productivity',
    categories: ['Web Apps'],
    year: '2025',
    desc: 'Interactive web utility to log, monitor, and organise correspondence and letter records cleanly.',
    highlights: [
      'Fast client-side filtering and record status organization',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    href: 'https://github.com/riyariarora-bit/Letter-Tracker',
  },
];

export const EDUCATION_PRIMARY = [
  {
    when: '2024 — 2028',
    what: 'B.Tech, Computer Science & Engineering',
    where: 'Bennett University, Greater Noida',
    note: 'CGPA 6.4',
  },
];

export const EDUCATION_SECONDARY = [
  {
    when: 'Classes 11–12',
    what: 'IB Board · Blindern High School, Norway',
    note: '63%',
  },
  {
    when: 'Classes 9–10',
    what: 'CBSE · VVDAV Public School, New Delhi',
    note: '72%',
  },
];

export const CREDENTIALS = [
  { year: '2026', title: 'Apna College Delta — Web Development', issuer: 'Apna College' },
  { year: '2026', title: 'Operating Systems Fundamentals', issuer: 'Coursera' },
  { year: '2025', title: 'Core Java', issuer: 'Infosys' },
  { year: '2025', title: 'Programming Revisited', issuer: 'Infosys' },
  { year: '2024', title: 'Python Fundamentals', issuer: 'Infosys' },
  { year: '2024', title: 'Introduction to Symbolic Math', issuer: 'MATLAB' },
];
