/**
 * Portfolio Data File for Arghya Mukherjee
 * 
 * All content for the portfolio is centralized here for easy maintenance.
 * NOTE: For any external URLs that are not yet provided, placeholders ('#') are used.
 * Replace with actual URLs before the interview.
 */

export const personalInfo = {
  name: "Arghya Mukherjee",
  role: "B.Tech CSE Student | AI/ML Enthusiast | 2 Hackathon Finalist",
  badge: "GDG HITK Member",
  college: "Heritage Institute of Technology, Kolkata (HITK)",
  location: "Anandpur, Kolkata, India",
  email: "arghya12oct@gmail.com",
  phone: "+91 8016792488",
  resumePath: "/Arghya_Mukherjee_Resume.pdf",
  // Social links - Updated with Arghya's verified direct profile URLs
  social: {
    linkedin: "https://www.linkedin.com/in/arghya-mukherjee-79595b388",
    email: "https://mail.google.com/mail/?view=cm&fs=1&to=arghya12oct@gmail.com",
    mailto: "mailto:arghya12oct@gmail.com",
    github: "https://github.com/arghya12oct-cpu",
    phone: "tel:+918016792488",
  },
  rolesCycling: [
    "AI/ML Enthusiast",
    "2 Hackathon Finalist",
    "Problem Solving",
    "Interested in Data Analytics",
    "Robotics Enthusiast",
  ],
  bio: "Dedicated and hardworking Computer Science Engineering student at Heritage Institute of Technology, Kolkata (HITK), passionate about AI/ML, Computer Vision, and building hands-on technological solutions. Eager to grow through peer collaboration, continuous learning, and impactful contributions as an active member of GDG On Campus HITK.",
  objective: "Intent to serve GDG HITK Organization as a dedicated & hardworking member, want to do my work with the best of my abilities & with expectation of being in symbiosis. Eager to learn new things, develop new skills & intend to improve myself in every step of activities through GDG HITK.",
  quickFacts: [
    { label: "Location", value: "Anandpur, Kolkata, India" },
    { label: "Education", value: "B.Tech CSE at HITK (Pursuing)" },
    { label: "Languages", value: "English, Bengali, Hindi" },
    { label: "Core Focus", value: "AI/ML, Robotics, Data Analytics, Hackathons" },
  ]
};

export const stats = [
  { value: 8, label: "Hackathons", suffix: "+", desc: "Events & Competitions participated across JU, HITK & Microsoft" },
  { value: 2, label: "Finalist Titles", suffix: "", desc: "Hack-Among-Us (HITK) & HackTonix'26 Finalist" },
  { value: 9.2, label: "Semester 1 SGPA", decimals: 1, suffix: "", desc: "Year 1 YGPA: 8.6 at HITK CSE" },
  { value: 3, label: "Tech Communities", suffix: "", desc: "GDG On Campus HITK, IEEE JU, JGEC Community" },
];

export const educationList = [
  {
    institution: "Heritage Institute of Technology, Kolkata (HITK)",
    degree: "B.Tech in Computer Science and Engineering",
    duration: "2025 - Present (Pursuing)",
    status: "Current",
    isCurrent: true,
    gradeHighlight: "Semester 1 SGPA: 9.2 | YGPA: 8.6",
    percentage: 92,
    academicMetrics: [
      {
        label: "Semester 1 SGPA",
        value: "9.2",
        scale: "/ 10.0",
        tag: "High Distinction",
        desc: "First semester examination performance"
      },
      {
        label: "Year 1 YGPA",
        value: "8.6",
        scale: "/ 10.0",
        tag: "Yearly Standing",
        desc: "Cumulative yearly grade point average"
      },
      {
        label: "Academic Focus",
        value: "Data Structures & Algorithms in C++",
        scale: "",
        tag: "Core CSE",
        desc: "DSA in C++, C Programming & Computer Science Foundations"
      }
    ],
    highlights: [
      "Passed Semester 1 with SGPA of 9.2 and cumulative YGPA of 8.6.",
      "Learned academic knowledge in core subjects: Data Structures & Algorithms, C Programming, and Problem Solving.",
      "Active participant representing HITK in collegiate hackathons (Hack-Among-Us Finalist, HackTonix'26 Finalist).",
      "Engaged member in student tech chapters: GDG On Campus HITK, IEEE JU, and JGEC Student Community."
    ]
  },
  {
    institution: "Higher Secondary Examination (H.S.)",
    degree: "Class XII — Science Stream (WBCHSE / State Board)",
    duration: "Completed",
    status: "Completed",
    isCurrent: false,
    gradeHighlight: "89.2% Marks",
    percentage: 89.2,
    academicMetrics: [
      {
        label: "Aggregate Score",
        value: "89.2%",
        scale: "PCM Focus",
        tag: "First Division",
        desc: "Rigorous science stream curriculum"
      }
    ],
    highlights: [
      "Secured 89.2% aggregate marks with strong foundation in Physics, Chemistry, and Mathematics.",
      "Consistently achieved top-percentile ranking and analytical excellence."
    ]
  },
  {
    institution: "Madhyamik Examination",
    degree: "Class X — Secondary Board Examination (WBBSE)",
    duration: "Completed",
    status: "Completed",
    isCurrent: false,
    gradeHighlight: "92.14% Marks",
    percentage: 92.14,
    academicMetrics: [
      {
        label: "Aggregate Score",
        value: "92.14%",
        scale: "Distinction",
        tag: "Top Percentile",
        desc: "State secondary board examination"
      }
    ],
    highlights: [
      "Graduated with high distinction (92.14% marks).",
      "Demonstrated early academic excellence, logical reasoning, and passion for mathematics."
    ]
  }
];

export const projects = [
  {
    id: "satellite-analysis",
    title: "Semantic Retrieval & Multi-Temporal Change Analysis of Satellite Imagery",
    category: "AI/ML & Computer Vision",
    subtitle: "Built for ISRO Hackathon; also presented at Hack2Skills & Hack Heritage 2026",
    description: "An advanced remote sensing AI solution that performs semantic querying and automated multi-temporal change detection from satellite captures taken across differing time variations and Kaggle datasets.",
    longDescription: "Developed for the ISRO Hackathon problem statement and subsequently demonstrated at Hack2Skills and Hack Heritage 2026. The pipeline addresses two major challenges in satellite imagery: atmospheric cloud obstruction and fine-grained temporal change detection. By integrating OmniCloudMask for cloud filtering, RemoteCLIP & GeoRS-CLIP for multimodal semantic retrieval, and Meta's DINOv3 self-supervised vision transformer for change detection, the system provides high-fidelity geospatial intelligence.",
    modelsUsed: [
      { name: "RemoteCLIP", purpose: "Remote sensing image-text multimodal representation & retrieval" },
      { name: "OmniCloudMask", purpose: "Automated cloud removal & atmospheric mask filtering" },
      { name: "DINOv3 (Meta)", purpose: "Self-supervised vision transformer for multi-temporal change detection" },
      { name: "Olmo-Earth & GeoRS-CLIP", purpose: "Geospatial embedding models for feature mapping" }
    ],
    pipelineSteps: [
      { step: "01", name: "Satellite Images", desc: "Multi-temporal captures & Kaggle datasets" },
      { step: "02", name: "Cloud Filtering", desc: "OmniCloudMask filtering & noise elimination" },
      { step: "03", name: "Semantic Retrieval", desc: "RemoteCLIP & GeoRS-CLIP embedding query" },
      { step: "04", name: "Change Detection", desc: "DINOv3 vision transformer temporal delta" }
    ],
    tags: [
      "Python",
      "Machine Learning",
      "Computer Vision",
      "Remote Sensing",
      "Vision Transformers",
      "Satellite Imagery"
    ],
    links: {
      github: "#", // PLACEHOLDER: Replace with project repository URL
      demo: "#",   // PLACEHOLDER: Replace with presentation / demo link
    },
    featured: true,
    visualType: "pipeline"
  },
  {
    id: "voice-ai-assistant",
    title: "Voice-Controlled AI Assistant (Hult Prize Startup)",
    category: "AI & Desktop Automation",
    subtitle: "Team-developed Entrepreneurship Project for Hult Prize",
    description: "A Python desktop application integrating the Google Gemini API and voice intelligence to automate PC operations, execute system tasks, answer user queries, and speak explanations interactively.",
    longDescription: "Engineered by Arghya's team for the international Hult Prize entrepreneurship event. The application bridges natural spoken commands with desktop operating system tasks and conversational AI. Users can command their computer hands-free to launch browsers, browse specific websites, open native software, query knowledge points, and listen to synthesized auditory breakdowns explained step-by-step.",
    keyCapabilities: [
      "Hands-Free PC Control: Execute voice commands to open websites, browser tabs, and desktop software.",
      "Conversational Gemini API Integration: Real-time contextual problem solving and assistant capabilities.",
      "Interactive Speech Synthesis: Vocalizes and explains answers out loud for a rich audio-first experience.",
      "Entrepreneurship-Driven: Tailored for accessibility, student productivity, and multitasking workflows."
    ],
    tags: [
      "Python",
      "Gemini API",
      "Voice Commands",
      "AI Assistant",
      "Speech",
      "Automation"
    ],
    links: {
      github: "#", // PLACEHOLDER: Replace with project repository URL
      demo: "#",   // PLACEHOLDER: Replace with video / slide deck link
    },
    featured: true,
    visualType: "audio-wave"
  }
];

export const skillsCategories = [
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "DSA in C++", level: "Proficient", note: "Core Problem Solving & Algorithms" },
      { name: "Python Programming", level: "Proficient", note: "AI/ML, Automation, Gemini API" },
      { name: "C Programming", level: "Foundational", note: "System Fundamentals & Memory" },
      { name: "HTML", level: "Foundational", note: "Web Markup & Interface Structure" }
    ]
  },
  {
    title: "Data & Databases",
    icon: "Database",
    skills: [
      { name: "DBMS", level: "Intermediate", note: "Relational Concepts & Normalization" },
      { name: "SQL", level: "Intermediate", note: "Queries, Joins, Aggregations" },
      { name: "Microsoft Excel", level: "Certified", note: "Data Analysis, Formulas, Charts" }
    ]
  },
  {
    title: "AI & Machine Learning",
    icon: "Cpu",
    skills: [
      { name: "Machine Learning", level: "Applied", note: "Model Evaluation, Pipeline Design" },
      { name: "Computer Vision", level: "Applied", note: "Vision Transformers, Remote Sensing" },
      { name: "Gemini API", level: "Applied", note: "LLM Integration, Prompting & Apps" }
    ]
  },
  {
    title: "Soft Skills & Languages",
    icon: "Sparkles",
    skills: [
      { name: "Teamwork & Collaboration", level: "Demonstrated", note: "Hackathons & Group Projects" },
      { name: "Quick Learner", level: "Core Trait", note: "Fast Adoption of Emerging Tools" },
      { name: "Languages: English, Bengali, Hindi", level: "Trilingual", note: "Clear Verbal & Written Communication" }
    ]
  }
];

export const certifications = [
  {
    title: "Microsoft Certified Data Analyst Course",
    issuer: "Microsoft",
    status: "Completed",
    isCompleted: true,
    credentialUrl: "#", // PLACEHOLDER: Replace with verification URL
    skillsCovered: "Data Analysis, Excel, Business Analytics, Reporting"
  },
  {
    title: "Google AI Essentials Professional Certificate",
    issuer: "Coursera / Google",
    status: "Completed",
    isCompleted: true,
    credentialUrl: "#", // PLACEHOLDER: Replace with Coursera certificate URL
    skillsCovered: "Generative AI, Prompting, AI Ethics, Productivity Tools"
  },
  {
    title: "Google AI / ML Courses",
    issuer: "Google",
    status: "In Progress",
    isCompleted: false,
    credentialUrl: "#", // PLACEHOLDER: Replace with verification / course URL
    skillsCovered: "Deep Learning Foundations, ML Engineering, Model Training"
  },
  {
    title: "Google Data Analyst Professional Certificate",
    issuer: "Coursera / Google",
    status: "In Progress",
    isCompleted: false,
    credentialUrl: "#", // PLACEHOLDER: Replace with Coursera link
    skillsCovered: "Data Cleaning, SQL, R/Spreadsheets, Visualizations"
  }
];

export const hackathons = [
  {
    title: "Hack-Among-Us (at HITK)",
    role: "Finalist",
    isFinalist: true,
    venue: "Heritage Institute of Technology, Kolkata",
    highlight: "Selected as Finalist among competitive collegiate engineering teams."
  },
  {
    title: "HackTonix'26",
    role: "Finalist",
    isFinalist: true,
    venue: "HackTonix Hackathon",
    highlight: "Earned Finalist honors for technical innovation and execution."
  },
  {
    title: "ISRO Hackathon",
    role: "AI/ML Project Presenter",
    isFinalist: false,
    venue: "National ISRO Problem Statement",
    highlight: "Developed Satellite Imagery Semantic Retrieval & Change Detection pipeline."
  },
  {
    title: "Hack2Skills & Hack Heritage 2026",
    role: "Project Competitor",
    isFinalist: false,
    venue: "Hack2Skills & HITK",
    highlight: "Showcased remote sensing vision transformer architecture."
  },
  {
    title: "Hult Prize Entrepreneurship Event",
    role: "Startup Team Innovator",
    isFinalist: false,
    venue: "Global Entrepreneurship Challenge",
    highlight: "Built and pitched the Voice-Controlled Gemini AI Assistant."
  },
  {
    title: "Automate India Hackathon",
    role: "Participant",
    isFinalist: false,
    venue: "Organized at Microsoft Office",
    highlight: "Explored enterprise automation, cloud tooling, and software workflows."
  },
  {
    title: "Double Slash 2026",
    role: "Participant",
    isFinalist: false,
    venue: "Jadavpur University Hackathon",
    highlight: "Competed in high-intensity software development and algorithm challenges."
  },
  {
    title: "Synchronicity S2.0",
    role: "Participant",
    isFinalist: false,
    venue: "Jadavpur University Hackathon",
    highlight: "Engineered innovative tech solutions in a collaborative collegiate setting."
  }
];

export const coCurricular = [
  {
    title: "Chandrayaan-3 Moon Rover Model",
    event: "District-Level Robotics Competition at Science Museum",
    badge: "District Level",
    description: "Built a functional remote-controlled model of the Pragyan rover landed on the Moon by Chandrayaan-3, simulating terrain mobility and remote controls."
  },
  {
    title: "Science Museum Robotics Workshop",
    event: "Science Museum Technical Training",
    badge: "Workshop",
    description: "Engaged in hands-on robotics engineering, circuit fabrication, motor drivers, and embedded micro-controller logic."
  },
  {
    title: "Dakshh-2026 Robotics Events",
    event: "HITK Annual Tech Fest (Dakshh-2026)",
    badge: "HITK Dakshh",
    description: "Participated in competitive robotics events, navigating dynamic obstacle arenas and engineering challenges."
  }
];

export const memberships = [
  {
    organization: "GDG On Campus HITK",
    role: "Active Member",
    desc: "Enthusiastic participant contributing to developer initiatives, peer workshops, and campus community tech projects."
  },
  {
    organization: "IEEE - Jadavpur University Student Branch",
    role: "Student Member",
    desc: "Active in IEEE seminars, technical discussions, and cross-institutional student engineering engagements."
  },
  {
    organization: "JGEC Student Community",
    role: "Community Member",
    desc: "Collaborative member networking with tech-minded engineering undergraduates across West Bengal."
  }
];

export const whyGDG = {
  headline: "Why GDG On Campus HITK?",
  quote: "Intent to serve GDG HITK Organization as a dedicated & hardworking member, want to do my work with the best of my abilities & with expectation of being in symbiosis. Eager to learn new things, develop new skills & intend to improve myself in every step of activities through GDG HITK.",
  pillars: [
    {
      title: "Learn & Upskill",
      icon: "BookOpen",
      desc: "Deepen expertise in Google technologies, the Gemini API ecosystem, Cloud fundamentals, and scalable modern software development alongside like-minded peers and supportive mentors."
    },
    {
      title: "Build & Innovate",
      icon: "Code2",
      desc: "Collaborate in team hackathons, Google Solution Challenges, and open-source campus products—translating research in AI/ML and computer vision into tangible, user-friendly solutions."
    },
    {
      title: "Contribute & Empower",
      icon: "Users",
      desc: "Give back to HITK by actively organizing technical sessions, helping fellow students get started with coding, and putting in hard work to make every GDG initiative a resounding success."
    }
  ]
};

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Startup", href: "#startup" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Why GDG?", href: "#why-gdg" },
  { label: "Contact", href: "#contact" },
];
