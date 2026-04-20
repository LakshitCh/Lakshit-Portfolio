// fallback data so the site works before supabase is connected
// once you connect supabase, the app will fetch from the DB instead

export const fallbackProfile = {
  name: "Lakshit Choudhary",
  tagline: "ECE Undergrad @ NIT Jalandhar | Builder & Explorer",
  bio: "First-year engineering student at NIT Jalandhar. Learning C++ and Data Structures & Algorithms, exploring the basics of AI & Machine Learning, and interested in JavaScript and web development. Blending hardware and software — currently learning, experimenting, and building step by step.",
  email: "lakshitch.15@gmail.com",
  linkedin: "https://www.linkedin.com/in/lakshit-choudhary-848057376",
  github: "https://github.com/LakshitCh",
  avatar_url: null,
  resume_url: null,
};

export const fallbackSkills = [
  { name: "C", category: "language" },
  { name: "C++", category: "language" },
  { name: "Python", category: "language" },
  { name: "JavaScript", category: "language" },
  { name: "HTML5", category: "language" },
  { name: "CSS3", category: "language" },
  { name: "React", category: "framework" },
  { name: "Next.js", category: "framework" },
  { name: "Node.js", category: "framework" },
  { name: "Flutter", category: "framework" },
  { name: "PyTorch", category: "framework" },
  { name: "OpenCV", category: "framework" },
  { name: "Pandas", category: "tool" },
  { name: "NumPy", category: "tool" },
  { name: "Matplotlib", category: "tool" },
  { name: "Arduino", category: "hardware" },
  { name: "Git", category: "tool" },
  { name: "Figma", category: "tool" },
  { name: "Vercel", category: "tool" },
  { name: "Netlify", category: "tool" },
];

export const fallbackProjects = [
  {
    id: "1",
    title: "Kinetix-Flow",
    slug: "kinetix-flow",
    description: "An AI-driven mobile fitness application designed to act as your personal virtual trainer using on-device computer vision.",
    long_description: "Kinetix-Flow is a next-generation, AI-driven mobile fitness application designed to act as your personal virtual trainer. By leveraging advanced computer vision and machine learning (Google MediaPipe) directly on your device, it analyzes your body mechanics, tracks your movement flow, and ensures your workout form is precise, safe, and effective. Built with React and Tailwind CSS, and packaged as a standalone Android APK using Capacitor.",
    image_url: null,
    live_url: null,
    github_url: "https://github.com/xmohit01/Kinetix-Flow",
    tech_stack: ["React", "JavaScript", "Tailwind CSS"],
    is_featured: true,
    is_coming_soon: false,
  },
];

export const fallbackActivities = [
  { name: "LADC — Literary and Debating Club", role: "Member" },
  { name: "R-TIST — Robotics Society", role: "Member" },
  { name: "Chess Club", role: "Member" },
];
