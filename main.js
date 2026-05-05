/* ============================================================
   K. VISHALI — PORTFOLIO SCRIPT
   Pre-loaded with resume data • localStorage persistence
   ============================================================ */

// ─── DEFAULT DATA (from resume) ────────────────────────────

const DEFAULTS = {
  profile: {
    name:     "K. Vishali",
    role:     "B.E. CSE – AI & ML Student",
    tagline:  "2nd Year · Muthayammal Engineering College · Aspiring AI/ML Engineer",
    email:    "vishalikannan707@gmail.com",
    phone:    "+91 7397095874",
    location: "Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/vishali-kannan-142b2a310",
    github:   "https://github.com/vishalikannan707-ux",
    leetcode: "",
    college:  "Muthayammal Engineering College, Rasipuram",
    cgpa:     "8.59",
    about1:   "2nd-year B.E. CSE (AI & ML) undergraduate with foundational programming skills in Python, JavaScript, HTML/CSS, SQL, and C/C++. Built two self-developed projects from scratch, demonstrating initiative and real problem-solving ability.",
    about2:   "Seeking a stipend-based internship in AI/ML or Data Science to grow technical depth through hands-on professional experience. Currently learning NumPy, Pandas, scikit-learn, and Machine Learning Fundamentals.",
    photo:    "https://via.placeholder.com/180x180/0a0a0a/c0c8d0?text=KV"
  },

  skills: [
    { name: "Python",          icon: "fab fa-python"   },
    { name: "JavaScript",      icon: "fab fa-js"       },
    { name: "C / C++",         icon: "fas fa-code"     },
    { name: "SQL",             icon: "fas fa-database" },
    { name: "HTML5",           icon: "fab fa-html5"    },
    { name: "CSS3",            icon: "fab fa-css3-alt" },
    { name: "Git & GitHub",    icon: "fab fa-github"   },
    { name: "Jupyter Notebook",icon: "fas fa-book"     },
    { name: "VS Code",         icon: "fas fa-laptop-code" },
    { name: "Data Structures", icon: "fas fa-sitemap"  },
    { name: "OOP",             icon: "fas fa-cubes"    },
    { name: "RDBMS",           icon: "fas fa-table"    },
    { name: "Cybersecurity",   icon: "fas fa-shield-alt" },
    { name: "NumPy (Learning)", icon: "fas fa-chart-bar" },
    { name: "Pandas (Learning)",icon: "fas fa-filter"  },
    { name: "scikit-learn (Learning)", icon: "fas fa-brain" }
  ],

  projects: [
    {
      title:  "Cyber Incident Portal",
      desc:   "A full-stack web portal for reporting, tracking, and managing cybersecurity incidents within an organization. Features secure user authentication, role-based access control (RBAC), and a relational database schema for incident records and resolution status.",
      tech:   ["HTML/CSS", "JavaScript", "Python", "SQL"],
      github: "https://github.com/vishalikannan707-ux/cyberportal",
      demo:   "",
      img:    ""
    },
    {
      title:  "Emergency Crowd Management System",
      desc:   "A crowd density monitoring system using ML models to detect and predict overcrowding situations. Includes automated alert mechanisms for authorities and data visualization dashboards for crowd flow analysis and emergency decision-making.",
      tech:   ["Python", "Machine Learning", "Data Analysis"],
      github: "https://github.com/vishalikannan707-ux/crowd-management-system",
      demo:   "",
      img:    ""
    }
  ],

  certs: [
    {
      title:  "Deloitte – Data Analytics Job Simulation",
      issuer: "Forage",
      date:   "Aug 2025",
      link:   ""
    },
    {
      title:  "Tata – GenAI Powered Data Analytics Simulation",
      issuer: "Forage",
      date:   "Aug 2025",
      link:   ""
    },
    {
      title:  "Google Play Academy – Store Listing Certificate",
      issuer: "Google / ULSA",
      date:   "Sep 2025",
      link:   ""
    }
  ],

  experience: [],

  education: [
    {
      degree: "B.E. – CSE (AI & ML)",
      school: "Muthayammal Engineering College, Rasipuram",
      year:   "2024 – 2028",
      grade:  "8.59 CGPA"
    },
    {
      degree: "HSC – Class XII",
      school: "Little Flower Mat. Hr. Sec. School, Karur",
      year:   "2023 – 2024",
      grade:  ""
    }
  ]
};

// ─── STATE ──────────────────────────────────────────────────

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

let profile    = load("pf_profile",    DEFAULTS.profile);
let skills     = load("pf_skills",     DEFAULTS.skills);
let projects   = load("pf_projects",   DEFAULTS.projects);
let certs      = load("pf_certs",      DEFAULTS.certs);
let experience = load("pf_experience", DEFAULTS.experience);
let education  = load("pf_education",  DEFAULTS.education);
let messages   = load("pf_messages",   []);
let emailCfg   = load("pf_emailcfg",   { pubkey: "", serviceid: "", templateid: "" });

// ─── INIT ────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  applyProfile();
  renderSkills();
  renderProjects();
  renderCerts();
  renderExperience();
  renderEducation();
  renderMessages();
  populateEditFields();
  document.getElementById("footer_year").textContent = new Date().getFullYear();

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 20);
  });

  // EmailJS init if configured
  if (emailCfg.pubkey) {
    try { emailjs.init(emailCfg.pubkey); } catch {}
  }
});

// ─── PROFILE ────────────────────────────────────────────────

function applyProfile() {
  setText("hero_name",      profile.name);
  setText("hero_role",      profile.role);
  setText("hero_tagline",   profile.tagline);
  setText("nav_name",       profile.name);
  setText("footer_name",    profile.name);
  setText("about_p1",       profile.about1);
  setText("about_p2",       profile.about2);
  setText("about_college",  profile.college);
  setText("about_cgpa",     profile.cgpa);
  setText("about_phone",    profile.phone);
  setText("c_email_display",profile.email);
  setText("c_phone_display",profile.phone);
  setText("c_location_display", profile.location);

  setAttr("about_email",    "href",  "mailto:" + profile.email);
  setAttr("about_email",    "text",  profile.email);
  document.getElementById("about_email").textContent = profile.email;

  setAttr("about_linkedin", "href", profile.linkedin);
  setAttr("hero_github",    "href", profile.github);
  setAttr("hero_linkedin",  "href", profile.linkedin);
  setAttr("hero_email_link","href", "mailto:" + profile.email);
  setAttr("c_github",       "href", profile.github);
  setAttr("c_linkedin",     "href", profile.linkedin);

  const photo = document.getElementById("hero_photo");
  if (photo) photo.src = profile.photo || "https://via.placeholder.com/180x180/0a0a0a/c0c8d0?text=KV";

  const loc = document.getElementById("about_location");
  if (loc) loc.textContent = profile.location;
}

function saveProfile() {
  profile = {
    name:     val("e_name"),
    role:     val("e_role"),
    tagline:  val("e_tagline"),
    email:    val("e_email"),
    phone:    val("e_phone"),
    location: val("e_location"),
    linkedin: val("e_linkedin"),
    github:   val("e_github"),
    leetcode: val("e_leetcode"),
    college:  val("e_college"),
    cgpa:     val("e_cgpa"),
    about1:   val("e_about1"),
    about2:   val("e_about2"),
    photo:    val("e_photo")
  };
  save("pf_profile", profile);
  applyProfile();
  toast("✅ Profile updated!");
}

function populateEditFields() {
  setVal("e_name",     profile.name);
  setVal("e_role",     profile.role);
  setVal("e_tagline",  profile.tagline);
  setVal("e_email",    profile.email);
  setVal("e_phone",    profile.phone);
  setVal("e_location", profile.location);
  setVal("e_linkedin", profile.linkedin);
  setVal("e_github",   profile.github);
  setVal("e_leetcode", profile.leetcode || "");
  setVal("e_college",  profile.college);
  setVal("e_cgpa",     profile.cgpa);
  setVal("e_about1",   profile.about1);
  setVal("e_about2",   profile.about2);
  setVal("e_photo",    profile.photo || "");
  setVal("setup_pubkey",    emailCfg.pubkey);
  setVal("setup_serviceid", emailCfg.serviceid);
  setVal("setup_templateid",emailCfg.templateid);
  renderEditList("skills_list",    skills,     renderSkillItem);
  renderEditList("projects_list",  projects,   renderProjectItem);
  renderEditList("certs_list",     certs,      renderCertItem);
  renderEditList("experience_list",experience, renderExperienceItem);
  renderEditList("education_list", education,  renderEducationItem);
}

// ─── SKILLS ─────────────────────────────────────────────────

function renderSkills() {
  const el = document.getElementById("skills_display");
  if (!el) return;
  el.innerHTML = skills.length
    ? skills.map(s => `
        <div class="skill-chip">
          <i class="${s.icon || 'fas fa-code'}"></i> ${esc(s.name)}
        </div>`).join("")
    : `<div class="empty-state"><i class="fas fa-bolt"></i>No skills yet — add some!</div>`;
}

function addSkill() {
  const name = val("new_skill").trim();
  const icon = val("new_skill_icon").trim() || "fas fa-code";
  if (!name) return toast("Enter a skill name");
  skills.push({ name, icon });
  setVal("new_skill", ""); setVal("new_skill_icon", "");
  renderEditList("skills_list", skills, renderSkillItem);
  toast("Skill added");
}

function renderSkillItem(s, i) {
  return `<i class="${s.icon || 'fas fa-code'}" style="color:var(--silver-dim)"></i> ${esc(s.name)}`;
}

function saveSection(key) {
  const map = { skills, projects, certs, education };
  save("pf_" + key, map[key]);
  if (key === "skills")    renderSkills();
  if (key === "projects")  renderProjects();
  if (key === "certs")     renderCerts();
  if (key === "education") renderEducation();
  toast("✅ Saved!");
}

// ─── PROJECTS ────────────────────────────────────────────────

function renderProjects() {
  const el = document.getElementById("projects_display");
  if (!el) return;
  if (!projects.length) {
    el.innerHTML = `<div class="empty-state"><i class="fas fa-folder-open"></i>No projects yet</div>`;
    return;
  }
  el.innerHTML = projects.map(p => `
    <div class="project-card">
      ${p.img
        ? `<img class="project-img" src="${esc(p.img)}" alt="${esc(p.title)}" onerror="this.style.display='none'">`
        : `<div class="project-img-placeholder"><i class="fas fa-laptop-code"></i></div>`}
      <div class="project-body">
        <div class="project-title">${esc(p.title)}</div>
        <div class="project-desc">${esc(p.desc)}</div>
        <div class="project-tags">
          ${(p.tech || []).map(t => `<span class="project-tag">${esc(t)}</span>`).join("")}
        </div>
        <div class="project-links">
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" class="link-github"><i class="fab fa-github"></i> Code</a>` : ""}
          ${p.demo   ? `<a href="${esc(p.demo)}"   target="_blank" class="link-demo"><i class="fas fa-external-link-alt"></i> Demo</a>` : ""}
        </div>
      </div>
    </div>`).join("");
}

function addProject() {
  const title = val("p_title").trim();
  if (!title) return toast("Enter project title");
  projects.push({
    title,
    desc:   val("p_desc").trim(),
    tech:   val("p_tech").split(",").map(t => t.trim()).filter(Boolean),
    github: val("p_github").trim(),
    demo:   val("p_demo").trim(),
    img:    val("p_img").trim()
  });
  ["p_title","p_desc","p_tech","p_github","p_demo","p_img"].forEach(id => setVal(id, ""));
  renderEditList("projects_list", projects, renderProjectItem);
  toast("Project added");
}

function renderProjectItem(p) {
  return `${esc(p.title)} <small style="color:var(--muted)">${(p.tech||[]).join(", ")}</small>`;
}

// ─── CERTS ───────────────────────────────────────────────────

function renderCerts() {
  const el = document.getElementById("certs_display");
  if (!el) return;
  if (!certs.length) {
    el.innerHTML = `<div class="empty-state"><i class="fas fa-certificate"></i>No certifications yet</div>`;
    return;
  }
  el.innerHTML = certs.map(c => `
    <div class="cert-card">
      <div class="cert-icon"><i class="fas fa-certificate"></i></div>
      <div>
        <div class="cert-title">${esc(c.title)}</div>
        <div class="cert-issuer">${esc(c.issuer)}</div>
        <div class="cert-date">${esc(c.date)}</div>
        ${c.link ? `<a href="${esc(c.link)}" target="_blank" class="cert-link">View Certificate ↗</a>` : ""}
      </div>
    </div>`).join("");
}

function addCert() {
  const title = val("c_title").trim();
  if (!title) return toast("Enter certification title");
  certs.push({
    title,
    issuer: val("c_issuer").trim(),
    date:   val("c_date").trim(),
    link:   val("c_link").trim()
  });
  ["c_title","c_issuer","c_date","c_link"].forEach(id => setVal(id, ""));
  renderEditList("certs_list", certs, renderCertItem);
  toast("Cert added");
}

function renderCertItem(c) {
  return `${esc(c.title)} <small style="color:var(--muted)">${esc(c.issuer)} · ${esc(c.date)}</small>`;
}

// ─── EXPERIENCE ──────────────────────────────────────────────

function renderExperience() {
  const el = document.getElementById("experience_display");
  if (!el) return;
  if (!experience.length) {
    el.innerHTML = `<div class="empty-state"><i class="fas fa-briefcase"></i>No experience added yet — add internships, hackathons, or achievements!</div>`;
    return;
  }
  el.innerHTML = experience.map(e => `
    <div class="timeline-item">
      <div class="timeline-card">
        <div class="timeline-role">${esc(e.role)}</div>
        <div class="timeline-company">${esc(e.company)}</div>
        <div class="timeline-meta">
          <span><i class="fas fa-calendar-alt"></i> ${esc(e.duration)}</span>
          ${e.type ? `<span><i class="fas fa-tag"></i> ${esc(e.type)}</span>` : ""}
        </div>
        ${e.desc ? `<div class="timeline-desc">${esc(e.desc)}</div>` : ""}
      </div>
    </div>`).join("");
}

function addExperience() {
  const role = val("ex_role").trim();
  if (!role) return toast("Enter role/position");
  experience.push({
    role,
    company:  val("ex_company").trim(),
    duration: val("ex_duration").trim(),
    type:     val("ex_type").trim(),
    desc:     val("ex_desc").trim()
  });
  ["ex_role","ex_company","ex_duration","ex_type","ex_desc"].forEach(id => setVal(id, ""));
  renderEditList("experience_list", experience, renderExperienceItem);
  toast("Experience added");
}

function saveExperience() {
  save("pf_experience", experience);
  renderExperience();
  toast("✅ Experience saved!");
}

function renderExperienceItem(e) {
  return `${esc(e.role)} <small style="color:var(--muted)">${esc(e.company)}</small>`;
}

// ─── EDUCATION ───────────────────────────────────────────────

function renderEducation() {
  const el = document.getElementById("education_display");
  if (!el) return;
  el.innerHTML = education.map(e => `
    <div class="timeline-item">
      <div class="timeline-card">
        <div class="timeline-role">${esc(e.degree)}</div>
        <div class="timeline-company">${esc(e.school)}</div>
        <div class="timeline-meta">
          <span><i class="fas fa-calendar-alt"></i> ${esc(e.year)}</span>
          ${e.grade ? `<span><i class="fas fa-star"></i> ${esc(e.grade)}</span>` : ""}
        </div>
      </div>
    </div>`).join("");
}

function addEducation() {
  const degree = val("edu_degree").trim();
  if (!degree) return toast("Enter degree");
  education.push({
    degree,
    school: val("edu_school").trim(),
    year:   val("edu_year").trim(),
    grade:  val("edu_grade").trim()
  });
  ["edu_degree","edu_school","edu_year","edu_grade"].forEach(id => setVal(id, ""));
  renderEditList("education_list", education, renderEducationItem);
  toast("Education added");
}

function renderEducationItem(e) {
  return `${esc(e.degree)} <small style="color:var(--muted)">${esc(e.school)} · ${esc(e.year)}</small>`;
}

// ─── EDIT LIST RENDERER ──────────────────────────────────────

function renderEditList(containerId, arr, itemFn) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = arr.length
    ? arr.map((item, i) => `
        <div class="edit-list-item">
          <span>${itemFn(item, i)}</span>
          <button class="del-btn" onclick="deleteItem('${containerId}',${i})">🗑</button>
        </div>`).join("")
    : `<div style="color:var(--muted);font-size:.82rem;text-align:center;padding:.8rem 0">Nothing added yet</div>`;
}

function deleteItem(containerId, index) {
  const map = {
    skills_list:     [skills,     "skills"],
    projects_list:   [projects,   "projects"],
    certs_list:      [certs,      "certs"],
    experience_list: [experience, "experience"],
    education_list:  [education,  "education"]
  };
  const [arr, key] = map[containerId] || [];
  if (!arr) return;
  arr.splice(index, 1);
  renderEditList(containerId, arr, {
    skills_list:     renderSkillItem,
    projects_list:   renderProjectItem,
    certs_list:      renderCertItem,
    experience_list: renderExperienceItem,
    education_list:  renderEducationItem
  }[containerId]);
  toast("Deleted");
}

// ─── MESSAGES ────────────────────────────────────────────────

function renderMessages() {
  const el = document.getElementById("messages_list");
  if (!el) return;
  el.innerHTML = messages.length
    ? messages.slice().reverse().map(m => `
        <div class="msg-card">
          <div class="msg-meta">${esc(m.date)} · ${esc(m.email)} · ${esc(m.phone || "—")}</div>
          <div class="msg-subject">${esc(m.subject)}</div>
          <div class="msg-body">${esc(m.message)}</div>
        </div>`).join("")
    : `<div class="no-msgs">📭 No messages yet</div>`;
}

function clearMessages() {
  if (!confirm("Clear all messages?")) return;
  messages = [];
  save("pf_messages", messages);
  renderMessages();
  toast("Messages cleared");
}

// ─── CONTACT FORM ────────────────────────────────────────────

async function sendMessage() {
  const name    = val("f_name").trim();
  const email   = val("f_email").trim();
  const phone   = val("f_phone_form").trim();
  const subject = val("f_subject").trim();
  const message = val("f_message").trim();

  hide("form_success"); hide("form_error");
  if (!name || !email || !subject || !message) {
    showError("Please fill in all required fields.");
    return;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    showError("Please enter a valid email address.");
    return;
  }

  const btn = document.getElementById("send_btn");
  btn.disabled = true;
  btn.textContent = "Sending…";

  const entry = {
    name, email, phone, subject, message,
    date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
  };

  // Save locally
  messages.push(entry);
  save("pf_messages", messages);
  renderMessages();

  // Try EmailJS
  if (emailCfg.pubkey && emailCfg.serviceid && emailCfg.templateid) {
    try {
      await emailjs.send(emailCfg.serviceid, emailCfg.templateid, {
        from_name:  name,
        from_email: email,
        phone,
        subject,
        message
      });
    } catch (err) {
      console.warn("EmailJS error:", err);
    }
  }

  document.getElementById("form_success").style.display = "block";
  ["f_name","f_email","f_phone_form","f_subject","f_message"].forEach(id => setVal(id, ""));
  btn.disabled = false;
  btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
}

function showError(msg) {
  const el = document.getElementById("form_error");
  if (el) { el.textContent = msg; el.style.display = "block"; }
}

// ─── EMAIL CONFIG ────────────────────────────────────────────

function saveEmailConfig() {
  emailCfg = {
    pubkey:     val("setup_pubkey").trim(),
    serviceid:  val("setup_serviceid").trim(),
    templateid: val("setup_templateid").trim()
  };
  save("pf_emailcfg", emailCfg);
  if (emailCfg.pubkey) {
    try { emailjs.init(emailCfg.pubkey); } catch {}
  }
  toast("✅ Email config saved!");
}

// ─── RESUME DOWNLOAD ─────────────────────────────────────────

function downloadResume() {
  // Opens GitHub profile — replace with direct PDF link once available
  const url = profile.github || "https://github.com/vishalikannan707-ux";
  window.open(url, "_blank");
}

// ─── PANEL CONTROLS ──────────────────────────────────────────

function togglePanel() {
  const panel   = document.getElementById("editPanel");
  const overlay = document.getElementById("panelOverlay");
  const isOpen  = panel.classList.contains("open");
  isOpen ? closePanel() : openPanel();
}

function openPanel() {
  populateEditFields();
  document.getElementById("editPanel").classList.add("open");
  document.getElementById("panelOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closePanel() {
  document.getElementById("editPanel").classList.remove("open");
  document.getElementById("panelOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function switchTab(name) {
  document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(el => el.classList.remove("active"));
  const tab = document.getElementById("tab-" + name);
  if (tab) tab.classList.add("active");
  const btns = document.querySelectorAll(".tab-btn");
  btns.forEach(b => { if (b.getAttribute("onclick") === `switchTab('${name}')`) b.classList.add("active"); });
  if (name === "messages") renderMessages();
}

// ─── TOAST ───────────────────────────────────────────────────

let toastTimer;
function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.style.opacity = "1";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.opacity = "0"; }, 2400);
}

// ─── UTILS ───────────────────────────────────────────────────

function val(id)          { const el = document.getElementById(id); return el ? el.value : ""; }
function setVal(id, v)    { const el = document.getElementById(id); if (el) el.value = v; }
function setText(id, v)   { const el = document.getElementById(id); if (el) el.textContent = v; }
function setAttr(id, a, v){ const el = document.getElementById(id); if (el) el.setAttribute(a, v); }
function hide(id)         { const el = document.getElementById(id); if (el) el.style.display = "none"; }
function esc(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}