export type AccentTone = "primary" | "secondary";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "email";
  isPlaceholder?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "code" | "layers";
  accent: AccentTone;
  skills: string[];
}

export interface ToolItem {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: "vscode" | "git" | "github";
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  highlights: string[];
  techStack: string[];
  accent: AccentTone;
  githubUrl: string;
  liveUrl?: string;
  isLinkPlaceholder?: boolean;
  status: string;
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  status: string;
  focusAreas: string[];
  description: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  timeframe: string;
  location?: string;
  status?: string;
  category: "Hackathon" | "Achievement" | "Milestone";
  summary: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  date?: string;
  previewUrl: string;
  previewType: "image" | "pdf" | "verification";
  certificateUrl: string;
  verificationUrl?: string;
}

export interface ProblemSolvingProfile {
  id: string;
  platform: "LeetCode" | "HackerRank" | "GitHub";
  username: string;
  url: string;
  description: string;
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: "cpu" | "code2" | "sparkles";
  accent: AccentTone;
}

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONTENT
 * Update any text, links, projects, skills, or achievements in this file.
 * To add your real photo: place it in `public/images/` (e.g. `profile.jpg`)
 * and update `profile.avatarUrl` below to `"/images/profile.jpg"`.
 * ============================================================================
 */
export const portfolioData = {
  seo: {
    title: "Devansh Yadav | B.Tech CSE (AI & ML) Student",
    description:
      "Personal portfolio of Devansh Yadav — B.Tech CSE (AI & ML) student at Bansal Institute of Science and Technology, Bhopal, passionate about Python, AI, Machine Learning, and software development.",
  },

  navItems: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Certificates", href: "#certificates", id: "certificates" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Hackathons", href: "#hackathons", id: "hackathons" },
    { label: "Problem-Solving", href: "#problem-solving", id: "problem-solving" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] satisfies NavItem[],

  profile: {
    name: "Devansh Yadav",
    initials: "DY",
    role: "B.Tech CSE (AI & ML) Student",
    degreeLine: "B.Tech CSE (AI & ML) Student",
    institution: "Bansal Institute of Science and Technology, Bhopal",
    location: "Bhopal, India",
    availability: "Open to AI/ML & Software Development Internships",
    heroHeadline: "Aspiring AI/ML Engineer & Software Developer.",
    heroIntro:
      "I am a B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning at Bansal Institute of Science and Technology, Bhopal—passionate about AI, Machine Learning, Python programming, and building practical software.",
    avatarUrl: "/images/profile-placeholder.svg",
    avatarAlt: "Devansh Yadav profile photo placeholder",
    isAvatarPlaceholder: true,
  },

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Devanshyadav731-creator",
      handle: "github.com/Devanshyadav731-creator",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/devansh-yadav-5a30b1381/",
      handle: "linkedin.com/in/devansh-yadav-5a30b1381",
      platform: "linkedin",
    },
    {
      label: "Gmail",
      href: "mailto:yadavdevansh731@gmail.com",
      handle: "yadavdevansh731@gmail.com",
      platform: "email",
    },
  ] satisfies SocialLink[],

  about: {
    eyebrow: "About Me",
    title: "Focused on AI, Machine Learning, and clean software fundamentals.",
    paragraphs: [
      "I am a B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning at Bansal Institute of Science and Technology, Bhopal.",
      "I am interested in Artificial Intelligence, Machine Learning, Python programming and software development.",
      "I am continuously improving my programming and problem-solving skills by practicing coding and building practical projects.",
    ],
    highlights: [
      {
        title: "AI & Machine Learning",
        description:
          "Exploring intelligent systems, natural language processing, and real-time computer vision applications.",
        icon: "cpu",
        accent: "primary",
      },
      {
        title: "Python & Software Development",
        description:
          "Applying Python, C++, and object-oriented programming principles to write structured, maintainable code.",
        icon: "code2",
        accent: "secondary",
      },
      {
        title: "Problem-Solving & Projects",
        description:
          "Strengthening algorithmic thinking through regular coding practice and hands-on project development.",
        icon: "sparkles",
        accent: "primary",
      },
    ] satisfies AboutHighlight[],
  },

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      description: "Core languages I use for problem solving and software development.",
      icon: "code",
      accent: "primary",
      skills: ["Python", "C++"],
    },
    {
      id: "core-concepts",
      title: "Core Concepts",
      description: "Foundational software design principles for clean, modular code.",
      icon: "layers",
      accent: "secondary",
      skills: ["Object-Oriented Programming (OOP)"],
    },
  ] satisfies SkillCategory[],

  developerTools: [
    {
      id: "vscode",
      name: "Visual Studio Code",
      role: "Code Editor",
      description: "Primary IDE for writing, debugging, and organizing code.",
      icon: "vscode",
    },
    {
      id: "git",
      name: "Git",
      role: "Version Control",
      description: "Tracking code changes, branching, and managing project history.",
      icon: "git",
    },
    {
      id: "github",
      name: "GitHub",
      role: "Code Hosting",
      description: "Hosting repositories, collaborating, and showcasing projects.",
      icon: "github",
    },
  ] satisfies ToolItem[],

  projects: [
    {
      id: "resolveiq",
      title: "ResolveIQ",
      tagline: "Automated NLP Complaint Categorization System",
      category: "Natural Language Processing",
      description:
        "An NLP-driven text classification project designed to automatically categorize user or customer complaints into structured departments so issues can be triaged faster and more consistently.",
      highlights: [
        "Implements text cleaning, tokenization, and TF-IDF feature extraction to convert raw complaint text into numerical representations.",
        "Trains a Logistic Regression classifier to predict complaint categories with interpretable linear weights.",
        "Structured for easy integration into support ticketing or grievance-redressal workflows.",
      ],
      techStack: ["Python", "NLP", "TF-IDF", "Logistic Regression", "Text Classification"],
      accent: "primary",
      githubUrl: "https://github.com/Devanshyadav731-creator/ResolveIQ",
      liveUrl: "",
      status: "Featured Project",
    },
    {
      id: "fire-detection",
      title: "Real-Time Fire Detection and Alert System",
      tagline: "Live Monitoring & Automated Safety Notification Pipeline",
      category: "Computer Vision & Real-Time Systems",
      description:
        "A real-time safety monitoring project focused on detecting potential fire events from live visual input and triggering timely alerts to enable rapid response.",
      highlights: [
        "Processes continuous video frames in real time to identify visual fire indicators.",
        "Triggers automated alert notifications when a potential fire event is detected.",
        "Designed with modular detection and alerting components for maintainability and extension.",
      ],
      techStack: ["Python", "Computer Vision", "Real-Time Processing", "Alert System"],
      accent: "secondary",
      githubUrl: "https://github.com/Devanshyadav731-creator/AI-Fire-Detection-System",
      liveUrl: "",
      status: "Featured Project",
    },
  ] satisfies ProjectItem[],

  certificates: [
    {
      id: "cs101-introduction-to-programming",
      title: "CS101: Introduction to Programming I",
      organization: "Saylor Academy",
      date: "24 September 2025",
      previewUrl: "/certificates/cs101-introduction-to-programming-i.jpeg",
      previewType: "image",
      certificateUrl: "/certificates/cs101-introduction-to-programming-i.jpeg",
    },
    {
      id: "prdv102-resume-writing",
      title: "PRDV102: Resume Writing",
      organization: "Saylor Academy",
      date: "4 November 2025",
      previewUrl: "/certificates/prdv102-resume-writing.png",
      previewType: "image",
      certificateUrl: "/certificates/prdv102-resume-writing.png",
    },
    {
      id: "prdv228-decision-making",
      title: "PRDV228: Decision-Making",
      organization: "Saylor University",
      date: "15 April 2026",
      previewUrl: "/certificates/prdv228-decision-making.png",
      previewType: "image",
      certificateUrl: "/certificates/prdv228-decision-making.png",
    },
    {
      id: "prdv008-presentations",
      title: "PRDV008: Preparing and Delivering Presentations",
      organization: "Saylor University",
      date: "21 April 2026",
      previewUrl: "/certificates/prdv008-preparing-presentations.png",
      previewType: "image",
      certificateUrl: "/certificates/prdv008-preparing-presentations.png",
    },
    {
      id: "scaler-logic-building",
      title: "Coding Essentials: Learn Logic Building for Beginners",
      organization: "Scaler Topics",
      date: "22 April 2026",
      previewUrl: "/certificates/scaler-logic-building.jpeg",
      previewType: "image",
      certificateUrl: "/certificates/scaler-logic-building.jpeg",
    },
    {
      id: "cs50-python",
      title: "CS50's Introduction to Programming with Python",
      organization: "Harvard University (CS50)",
      date: "2026",
      previewUrl: "/certificates/cs50-python-certificate.pdf",
      previewType: "pdf",
      certificateUrl: "/certificates/cs50-python-certificate.pdf",
      verificationUrl:
        "https://cs50.harvard.edu/certificates/8b429738-55ab-4d42-ad9d-01bbe9a11d43",
    },
    {
      id: "hackerrank-python-basic",
      title: "Python (Basic)",
      organization: "HackerRank",
      previewUrl: "https://www.hackerrank.com/certificates/78236da67322",
      previewType: "verification",
      certificateUrl: "https://www.hackerrank.com/certificates/78236da67322",
    },
    {
      id: "promptwars-devlinkhub",
      title: "Certificate of Participation",
      organization: "PromptWars × DevLinkHub",
      date: "1 December 2026",
      previewUrl: "/certificates/promptwars-devlinkhub.pdf",
      previewType: "pdf",
      certificateUrl: "/certificates/promptwars-devlinkhub.pdf",
    },
  ] satisfies CertificateItem[],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      specialization: "Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
      institution: "Bansal Institute of Science and Technology",
      location: "Bhopal, Madhya Pradesh",
      status: "Currently Pursuing",
      description:
        "Building a strong academic foundation in computer science fundamentals alongside specialized coursework in Artificial Intelligence, Machine Learning, and software engineering.",
      focusAreas: [
        "Artificial Intelligence",
        "Machine Learning",
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Python Programming",
        "Software Engineering",
      ],
    },
  ] satisfies EducationItem[],

  /**
   * Verified hackathon participation and technical milestones.
   */
  hackathonsAndAchievements: [
    {
      id: "promptwars-devlinkhub",
      title: "PromptWars × DevLinkHub",
      organization: "PromptWars × DevLinkHub",
      timeframe: "1 December 2026",
      location: "BGI Kokta Campus, Bhopal",
      status: "Participant",
      category: "Hackathon",
      summary: "AI-powered building challenge.",
      tags: ["AI-Powered Building Challenge", "Hackathon"],
    },
  ] satisfies AchievementItem[],

  problemSolvingProfiles: [
    {
      id: "leetcode",
      platform: "LeetCode",
      username: "devanshyadav1205",
      url: "https://leetcode.com/u/devanshyadav1205/",
      description:
        "Practicing data structures, algorithms, and structured coding challenges.",
    },
    {
      id: "hackerrank",
      platform: "HackerRank",
      username: "devanshyadav731",
      url: "https://www.hackerrank.com/profile/devanshyadav731",
      description:
        "Sharpening problem-solving skills in Python, C++, and core programming logic.",
    },
    {
      id: "github",
      platform: "GitHub",
      username: "devanyadav731-creator",
      url: "https://github.com/devanyadav731-creator",
      description:
        "Publishing code repositories, practical projects, and ongoing engineering work.",
    },
  ] satisfies ProblemSolvingProfile[],

  contact: {
    eyebrow: "Contact",
    title: "Let's connect and build something meaningful.",
    description:
      "Whether you have an internship opportunity, a project collaboration in AI/ML, or simply want to connect, feel free to reach out.",
    email: "yadavdevansh731@gmail.com",
  },
};
