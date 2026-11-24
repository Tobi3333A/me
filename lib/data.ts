export const site = {
  name: "Emmanuel Adejumo",
  role: "Engineer & Builder",
  location: "Building from wherever the wifi is good",
  email: "amma.adejumo3333@gmail.com",
  socials: [
    { label: "X", href: "https://x.com/emmanuel3ykd" },
    { label: "GitHub", href: "https://github.com/Tobi3333A" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/emmanuel-adejumo-194473271/" },
    { label: "Email", href: "mailto:emma.adejumo3333@gmail.com" },
  ],
  bio: "I build things I think people need.",
  focus:
    "Right now I'm learning more about systems and AI.",
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
  href?: string;
};

export const education = {
  school: "Xavier University of Louisiana",
  field: "Computer Science and Mathematics",
  href: "https://www.xula.edu",
};

export const currentRole = {
  company: education.school,
  role: "Research Assistant",
  period: "2025 — Present",
  description: "Researching ways to improve air quality.",
  href: education.href,
} satisfies Experience;

export const experiences: Experience[] = [
  {
    company: "Klawric (Formerly Chadashiel)",
    role: "Developer",
    period: "2025 — 2026",
    description:
      "Building The AI Workspace for Learning.",
    href: "https://klawric.com",
  },
  currentRole,
];

export type Involvement = {
  org: string;
  role: string;
  period: string;
  href: string
};

export const involvements: Involvement[] = [
  {
    org: "NVIDIA Summer Bridge Experience",
    role: "Participant",
    period: "2026",
    href: "https://www.nvidia.com/en-us/"
  },
  {
    org: "National Society of Black Engineers",
    role: "Member",
    period: "2025 — Present",
    href: 'https://nsbe.org/'
  },
  {
    org: "ColorStack",
    role: "Member",
    period: "2025 — Present",
    href: 'https://www.colorstack.org/'
  },
  {
    org: "Summer Bridge Experience, Morehouse College",
    role: "Participant",
    period: "2025",
    href: "https://morehouse.edu/"
  }
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
};

export const currentBuild = {
  title: "Klawric",
  description: "An AI workspace for learning.",
  tags: ["AI SDK", "Next.js", "Supabase"],
  href: "https://klawric.com",
} satisfies Project;

export const featuredProjects: Project[] = [
  {
    title: "Edu SDK",
    description: "TypeScript SDK for AI-powered learning.",
    tags: ["AI SDK", "React", "Zod", "Vitest"],
    href: "https://github.com/Klawrodev/edu-sdk",
  },
  {
    title: "Tensorbench",
    description: "Toolkit for benchmarking AI models across hardware and inference backends.",
    tags: ["Python", "PyTorch", "ONNX Runtime"],
    href: "https://github.com/Tobi3333A/tensorbench",
  },
];

export const projects: Project[] = [
  currentBuild,
  ...featuredProjects,
  {
    title: 'Trackpilot',
    description: 'Computer visions system for tracking and autonomous target following.',
    tags: ['OpenCV', 'YOLO', 'ByteTrack'],
    href: 'https://github.com/Tobi3333A/trackpilot'
  },
  {
    title: "ChadPlace",
    description:
      "Marketplace & Chatting for Students.",
    tags: ["Expo", "Next.js", "Supabase Realtime"],
    href: "https://chadplace.vercel.app",
  },
  {
    title: "CS-Ready",
    description:
      "A readiness tracker & guider for CS students.",
    tags: ["Next.js", "OpenAI", "PostgreSQL"],
    href: "https://cs-ready.vercel.app",
  },
  {
    title: "ChadConnect",
    description:
      "Share rides & housing with other students during hackathons, conferences, and more.",
    tags: ["Expo", "React Native", "Supabase"],
    href: "https://github.com/Tobi3333A/chad-connect",
  },
  {
    title: "Emmanuel",
    description:
      "Learn the scriptures with AI explanations right in the Bible App.",
    tags: ["Expo", "SQLite", "Gemini"],
    href: "https://github.com/Tobi3333A/emmanuel",
  }
];

export const honors = {
  entries: [
    { title: "3rd Place, BE Smart Hackathon", year: 2026 },
    { title: "1st Place in Louisiana, ICPC (International Collegiate Programming Contest)", year: 2026 },
    // { title: "Dell Success Scholarship Recipient", year: 2026 },
  ],
};

export type Philosophy = {
  id: string;
  title: string;
  description: string;
  date: string;
  content: string
};

export type Philosophies = Philosophy[] | undefined;
