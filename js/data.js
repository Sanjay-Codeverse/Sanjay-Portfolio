/* ============================================
   DATA — All Portfolio Content
   ============================================
   To add a project: push a new object to PROJECTS.
   Set featured: true to show on the homepage.
   To add a certification: push to CERTIFICATIONS.
   ============================================ */

const PROFILE = {
  name: "Sanjay A",
  title: "CSE (AI & ML) Engineering Student",
  tagline: "AI, Machine Learning & Software Development",
  description: "Final-year Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Sethu Institute of Technology, Anna University. Passionate about building practical solutions with AI/ML and modern web technologies.",
  email: "a.sanjay2865@gmail.com",
  phone: "+91 9597266801",
  location: "Madurai, Tamil Nadu, India",
  github: "https://github.com/Sanjay-Codeverse",
  linkedin: "https://linkedin.com/in/sanjay-a-518521260",
  resume: "assets/resume/Sanjay_Resume.pdf"
};

const SKILLS = [
  {
    category: "Programming Languages",
    items: ["C", "Python", "Java", "SQL"]
  },
  {
    category: "Web Technologies",
    items: ["HTML", "CSS", "JavaScript"]
  },
  {
    category: "Tools & Platforms",
    items: ["VS Code", "GitHub", "Firebase"]
  },
  {
    category: "Strengths",
    items: ["Problem Solving", "Analytical Thinking", "Project Coordination", "Team Collaboration"]
  }
];

const PROJECTS = [
  {
    title: "Clean Madurai AI",
    description: "AI-powered civic engagement platform for cleaner smart cities.",
    details: "Citizen garbage hotspot reporting, AI-based before/after image verification, improvement score generation, student credit and reward system, achievement badges, leaderboards, real-time garbage hotspot heatmap, and civic participation tracking.",
    technologies: ["React.js", "Firebase", "Google Gemini API", "Google Maps API", "JavaScript", "HTML5", "CSS3"],
    type: "Team Project",
    context: "36-hour GDG Hackathon",
    github: null,
    demo: "https://clean-madurai-698f3.web.app/",
    featured: true
  },
  {
    title: "Remote Healthcare System",
    description: "AI-powered wearable healthcare monitoring system for real-time patient monitoring and remote medical support.",
    details: "Wearable IoT health monitoring tracking heart rate, body temperature, SpO2, blood pressure, and activity level with AI-based health analysis, smart alerts, Firebase cloud storage, and doctor/patient monitoring dashboard.",
    technologies: ["AI", "IoT", "Firebase", "Cloud Computing", "Web Dashboard"],
    type: "Team Project",
    context: "3rd Year PDP Lab Project",
    github: null,
    demo: "https://healthcare128i.netlify.app/",
    featured: true
  },
  {
    title: "Time Table Management System",
    description: "Full-stack Java application for generating and exporting academic timetables as PDF.",
    details: "Timetable generation, PDF export, REST APIs, database-backed timetable management with H2/MySQL support and Docker/Render deployment.",
    technologies: ["Java 17", "Spring Boot", "Spring Data JPA", "Hibernate", "MySQL", "iText 7", "Docker", "Render"],
    type: "Team Project",
    context: "20-day Java Full-Stack Training",
    github: null,
    demo: "https://timetable-system-2.onrender.com/",
    featured: true
  },
  {
    title: "Whack-a-Mole Game",
    description: "Interactive browser game where players test their reflexes by hitting moles before time runs out.",
    details: "Player name input, multiple game durations (15/30/45/60 seconds), live score and statistics, Local Storage high scores, bomb and golden mole mechanics, sound effects, animations, and responsive UI.",
    technologies: ["HTML5", "CSS3", "Vanilla JavaScript"],
    type: "Individual Project",
    context: null,
    github: null,
    demo: "https://sanjay-codeverse.github.io/whack-a-mole/",
    featured: false
  },
  {
    title: "Tic Tac Toe",
    description: "Responsive two-player browser game demonstrating core frontend development and JavaScript logic.",
    details: "Two-player X vs O gameplay, winner and draw detection, restart functionality, scoreboard, responsive design, and smooth animations.",
    technologies: ["HTML5", "CSS3", "Vanilla JavaScript"],
    type: "Individual Project",
    context: null,
    github: null,
    demo: "https://sanjay-codeverse.github.io/Tic-Tac-Toe/",
    featured: false
  }
];

const INTERNSHIPS = [
  {
    role: "Machine Learning Intern",
    company: "CodeAlpha",
    type: "1 Month Online Internship",
    duration: "Jul 2026",
    issueDate: "31 Jul 2026",
    description: "Machine Learning Virtual Internship"
  }
];

const CERTIFICATIONS = [
  {
    name: "Human Computer Interaction",
    issuer: "NPTEL",
    date: "Jan–Apr 2026",
    details: "12-week course · 98% · Elite · Top 5% · 4 credits recommended",
    certificate: null,
    featured: true
  },
  {
    name: "Introduction to Industry 4.0 and Industrial Internet of Things",
    issuer: "NPTEL",
    date: "Jul–Oct 2025",
    details: "12-week course · 71% · Elite",
    certificate: null,
    featured: true
  },
  {
    name: "Generative AI in Action",
    issuer: "IBM",
    date: null,
    details: "Prompt engineering, foundation models, transformers, AI-assisted programming",
    certificate: null,
    featured: true
  },
  {
    name: "AI Achiever — Certificate of Achievement",
    issuer: "CodeVibez Learning Hub",
    date: "30 Apr 2025",
    details: null,
    certificate: null,
    featured: false
  },
  {
    name: "Create Your Own AI Workshop",
    issuer: "CodeVibez Learning Hub",
    date: "26 Apr 2025",
    details: "1-day workshop",
    certificate: null,
    featured: false
  },
  {
    name: "Project-Based Robotic Training",
    issuer: "e-Yantra / IIT Bombay",
    date: null,
    details: "e-Yantra Lab Setup Initiative (eLSI) · IoT-level training",
    certificate: null,
    featured: false
  },
  {
    name: "NextGen Quantum Workshop",
    issuer: "KPR FIESTAA'25",
    date: "2025",
    details: null,
    certificate: null,
    featured: false
  },
  {
    name: "Mind and Machines: AI Quiz",
    issuer: "KPR FIESTAA'25",
    date: "2025",
    details: null,
    certificate: null,
    featured: false
  },
  {
    name: "Multiverse of Matters",
    issuer: "NPR Yuvasakthi 2K25",
    date: "2025",
    details: null,
    certificate: null,
    featured: false
  },
  {
    name: "Code Unraveled",
    issuer: "NPR Yuvasakthi 2K25",
    date: "2025",
    details: null,
    certificate: null,
    featured: false
  },
  {
    name: "Blockchain Technology Workshop",
    issuer: "NPR Yuvasakthi 2K25",
    date: "2025",
    details: null,
    certificate: null,
    featured: false
  }
];

const ACHIEVEMENTS = [
  {
    icon: "trophy",
    title: "GDG Hackathon Finalist",
    description: "Selected among the Top 15 finalist teams out of 150+ teams in a 36-hour GDG Hackathon"
  },
  {
    icon: "zap",
    title: "ZenAI Hackathon Competitor",
    description: "Competed in a ZenAI 24-hour hackathon conducted by SIET Coimbatore"
  },
  {
    icon: "award",
    title: "NPTEL HCI — Top 5%",
    description: "Scored 98%, Elite + Gold certification in Human Computer Interaction"
  },
  {
    icon: "book-open",
    title: "NPTEL Industry 4.0 — Elite",
    description: "Scored 71%, Elite certification in Introduction to Industry 4.0 and Industrial IoT"
  }
];

const EDUCATION = [
  {
    degree: "B.E. CSE (AI & ML)",
    institution: "Sethu Institute of Technology",
    university: "Anna University",
    period: "2023–2027",
    result: "CGPA: 7.416 (up to 6th semester)"
  },
  {
    degree: "Class XII",
    institution: "Mahatma Montessori Higher Secondary School",
    university: null,
    period: "2023",
    result: "74.8%"
  },
  {
    degree: "Class X (CBSE)",
    institution: "K.L.N. Vidyalaya",
    university: null,
    period: "2021",
    result: "87.8%"
  }
];

const ACTIVITIES = [
  { name: "IEI Club — Member", icon: "users" },
  { name: "Rotaract Club (SIT) — Member", icon: "heart" }
];
