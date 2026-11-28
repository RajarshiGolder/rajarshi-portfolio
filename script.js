const body = document.body;
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const navLinks = [...document.querySelectorAll(".nav-link")];

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("footerYear").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.forEach(link => link.addEventListener("click", () => {
  navLinks.forEach(item => item.classList.remove("active"));
  link.classList.add("active");
  sidebar.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

function applyTheme(isDark) {
  body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}
let storedTheme = null;
try { storedTheme = localStorage.getItem("portfolioTheme"); } catch (error) { storedTheme = null; }
applyTheme(storedTheme === "dark");
themeToggle.addEventListener("click", () => {
  const isDark = !body.classList.contains("dark");
  applyTheme(isDark);
  try { localStorage.setItem("portfolioTheme", isDark ? "dark" : "light"); } catch (error) { /* theme just won't be remembered */ }
});

const sections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));

const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element && value) element.textContent = value;
}

function renderCards(containerId, items, template) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items.map(template).join("");
}

const saved = loadPortfolioData();
setText("#brandName", saved.brandName);
setText(".script-name", saved.name);
setText(".hero-copy h1 .accent", saved.role);
setText(".intro", saved.intro);
setText("#aboutHeading", saved.aboutHeading);
setText("#footerName", saved.name);
setText("#aboutTextPrimary", saved.aboutText);
document.getElementById("projectStat").textContent = saved.projects.length;
document.getElementById("interestStat").textContent = saved.services.length;
document.getElementById("skillStat").textContent = saved.skills.length;
document.getElementById("certificationStat").textContent = saved.certifications.length;

setText("#servicesLead", saved.servicesLead);
renderCards("serviceGrid", saved.services, service =>
  `<article class="info-card"><span class="card-icon">${escapeHtml(service.icon || "✦")}</span><h3>${escapeHtml(service.title)}</h3><p>${escapeHtml(service.description)}</p></article>`);

renderCards("educationGrid", saved.education, item =>
  `<article class="info-card education-card"><span class="card-label">${escapeHtml(item.level)}</span><h3>${escapeHtml(item.institution)}</h3><p>${escapeHtml(item.study)}</p><div class="education-meta"><strong>${escapeHtml(item.result)}</strong><span>${escapeHtml(item.year)}</span></div></article>`);

setText("#portfolioLead", saved.portfolioLead);
const portfolioGrid = document.querySelector(".portfolio-grid");
if (portfolioGrid) {
  portfolioGrid.innerHTML = "";
  saved.projects.forEach((project, index) => {
    const card = document.createElement(project.link ? "a" : "article");
    card.className = `project-card ${["project-one", "project-two", "project-three"][index % 3]}`;
    if (project.link) {
      card.href = project.link;
      card.target = "_blank";
      card.rel = "noopener";
    }
    card.innerHTML = `<span>${String(index + 1).padStart(2, "0")} / ${escapeHtml(project.category || "Project")}</span><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p>`;
    if (project.image) {
      card.style.background = `linear-gradient(0deg, rgba(0,0,0,.72), rgba(0,0,0,.18)), url("${project.image}") center/cover`;
    }
    portfolioGrid.appendChild(card);
  });
}

renderCards("skillGrid", saved.skills, skill => {
  const tags = String(skill.items || "").split(",").map(tag => tag.trim()).filter(Boolean);
  return `<article class="info-card skill-card"><h3>${escapeHtml(skill.title)}</h3><div class="skill-tags">${tags.map(tag => `<span class="skill-tag">${escapeHtml(tag)}</span>`).join("")}</div></article>`;
});

renderCards("certificationList", saved.certifications, cert =>
  `<article class="cert-card"><div class="cert-badge">${escapeHtml(cert.score)}</div><div class="cert-body"><h3>${escapeHtml(cert.title)}</h3><p>${escapeHtml(cert.issuer)}</p></div><span class="cert-date">${escapeHtml(cert.date)}</span></article>`);

setText("#hobbiesLead", saved.hobbiesLead);
renderCards("hobbyGrid", saved.hobbies, hobby =>
  `<article class="info-card"><span class="card-icon">${escapeHtml(hobby.icon || "✦")}</span><h3>${escapeHtml(hobby.title)}</h3><p>${escapeHtml(hobby.description)}</p></article>`);

const portrait = document.querySelector(".portrait");
if (portrait && saved.portrait) {
  portrait.src = saved.portrait;
  portrait.alt = `Portrait of ${saved.name}`;
}

const homepageLinks = document.getElementById("homepageLinks");
function getLinkIcon(url, label) {
  const value = `${label || ""} ${url || ""}`.toLowerCase();
  if (value.includes("facebook") || value.includes("fb.com")) return "f";
  if (value.includes("linkedin")) return "in";
  if (value.includes("github")) return "gh";
  if (value.includes("instagram") || value.includes("instagr.am")) return "◎";
  if (value.includes("twitter") || value.includes("x.com") || value.includes("t.co")) return "x";
  if (value.includes("youtube") || value.includes("youtu.be")) return "▶";
  return "↗";
}
if (homepageLinks) {
  homepageLinks.innerHTML = "";
  if (Array.isArray(saved.socialLinks)) {
    saved.socialLinks.forEach(link => {
      if (!link.url) return;
      const anchor = document.createElement("a");
      anchor.className = "homepage-link";
      anchor.href = link.url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.title = link.label || "Profile link";
      anchor.setAttribute("aria-label", link.label || "Profile link");
      anchor.textContent = getLinkIcon(link.url, link.label);
      homepageLinks.appendChild(anchor);
    });
  }
}
