// Default portfolio content. Shared by the public page (script.js) and the editor (editor.js).
const portfolioDefaults = {
  name: "Rajarshi Golder",
  brandName: "Rajarshi",
  role: "computer science student",
  intro: "I am passionate about learning, data-driven exploration, and building impactful digital solutions that solve real-world problems.",
  portrait: "Rajarshi_Golder.png",
  aboutHeading: "I'm Rajarshi Golder, a Computer Science & Engineering student at Daffodil International University.",
  aboutText: "I am aspiring to solve real-world problems through technology. I enjoy learning new concepts, exploring data, and turning ideas into practical digital solutions.",
  socialLinks: [],
  servicesLead: "Areas I enjoy exploring and developing.",
  services: [
    { title: "Frontend & UI", icon: "✦", description: "Creating clear, usable interfaces for command-line and graphical applications." },
    { title: "Software Development", icon: "⌘", description: "Building practical prototypes with C and Java to solve structured problems." },
    { title: "Research & Problem Solving", icon: "◇", description: "Studying real-world systems, organizing requirements, and improving application flows." }
  ],
  education: [
    { level: "SSC", institution: "S. M. Model Govt. High School", study: "Secondary School Certificate · Science", result: "GPA 5.00 / 5", year: "Dhaka Board, 2017" },
    { level: "HSC", institution: "Dhaka City College", study: "Higher Secondary Certificate · Science", result: "GPA 4.33 / 5", year: "Dhaka Board, 2019" },
    { level: "University", institution: "Daffodil International University", study: "B.Sc. in Computer Science & Engineering", result: "CGPA 3.37 / 4", year: "2023 – Present" }
  ],
  portfolioLead: "Two versions of Ho.M.E.S., developed as functional hotel management prototypes.",
  projects: [
    { title: "Ho.M.E.S.", category: "C · CLI", description: "Hotel Management and Economy System — a command-line prototype for room booking, customer information, and billing simulation.", image: "", link: "" },
    { title: "Ho.M.E.S. 2.0", category: "Java · Swing", description: "An upgraded graphical hotel management prototype with a user-friendly Java Swing interface and structured data handling.", image: "", link: "" }
  ],
  skills: [
    { title: "Operating Systems", items: "Windows, Linux" },
    { title: "Office Tools", items: "MS Word, MS Excel, MS PowerPoint" },
    { title: "Languages", items: "English, Bangla" }
  ],
  certifications: [
    { title: "IELTS", issuer: "International English Language Testing System", score: "Band 6.5", date: "August 2022" }
  ],
  hobbiesLead: "What I enjoy doing in my free time.",
  hobbies: [
    { icon: "◉", title: "Cinematography", description: "Planning shots and telling stories through moving pictures." },
    { icon: "▶", title: "Gaming", description: "Enjoying games that test strategy, teamwork, and quick thinking." },
    { icon: "◐", title: "Photography", description: "Capturing moments, light, and everyday details through the lens." }
  ]
};

// Saved editor changes override the defaults; any section missing from older saves falls back to the default.
function loadPortfolioData() {
  let stored = null;
  try { stored = JSON.parse(localStorage.getItem("portfolioData") || "null"); } catch (error) { stored = null; }
  const data = { ...structuredClone(portfolioDefaults), ...(stored || {}) };
  Object.keys(portfolioDefaults).forEach(key => {
    if (Array.isArray(portfolioDefaults[key]) && !Array.isArray(data[key])) data[key] = structuredClone(portfolioDefaults[key]);
  });
  return data;
}
