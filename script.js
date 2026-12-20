const translations = {
  en: {
    navAbout: "About", navSkills: "Skills", navEducation: "Education", navCertification: "Certification", navContact: "Contact",
    eyebrow: "DATA ANALYST & DATABASE ADMINISTRATOR",
    heroTitle: 'I <span class="word-manage">manage</span>, <span class="word-analyze">analyze</span> and <span class="word-transform">transform</span><br><span class="gradient-text">raw data</span> into clear<br>business insights',
    factDegree: "Informatics Graduate", factTools: "Core Tools", factCert: "Certified Database Administrator",
    contactCta: "Get in touch", discover: "Discover more",
    aboutEyebrow: "INTRODUCTION",
    aboutTitle: 'About <span class="gradient-text">me</span>',
    aboutText: "An Informatics graduate of Universitas Multi Data Palembang focused on Data Analysis and Database Administration, with an understanding of data processing, analysis, and visualization as well as database management. Skilled in SQL, Python, Microsoft Excel, and Tableau to process data, identify business trends and patterns, and build reports and dashboards that support decision-making. Analytical, detail-oriented, and committed to growing a career in data to help organizations make better, data-driven decisions.",
    skillsEyebrow: "CORE SKILLS", skillsTitle: "Skills",
    skillDataTitle: "Data & Analytics",
    skillDataText: "Data processing, analysis, visualization, reporting, and dashboards.",
    skillDbTitle: "Database Administration",
    skillDb1: "Database Management", skillDb2: "Data Management System",
    skillDbText: "Certified by BNSP as a Database Administrator.",
    gpaLabel: "GPA", thesisLabel: "Final Project",
    thesisTitle: "Potato Leaf Disease Classification Using MobileNetV3 Architecture with Adam and SGD Optimizers",
    certEyebrow: "CERTIFICATION", certTitle: "Certification",
    certName: "Database Administrator",
    certDetail: "Certificate of Competence in Data Management System, issued by the Indonesian Professional Certification Authority (BNSP), valid for three years.",
    certView: "View certificate",
    educationEyebrow: "BACKGROUND", educationTitle: "Education",
    degreeLabel: "FIELD OF STUDY", degree: "Informatics",
    contactEyebrow: "LET'S CONNECT",
    contactTitle: 'Have a<br>conversation<span class="accent-dot">.</span>',
    footerText: "Personal portfolio"
  },
  id: {
    navAbout: "Tentang", navSkills: "Keahlian", navEducation: "Pendidikan", navCertification: "Sertifikasi", navContact: "Kontak",
    eyebrow: "DATA ANALYST & DATABASE ADMINISTRATOR",
    heroTitle: 'Saya <span class="word-manage">mengelola</span>, <span class="word-analyze">menganalisis</span>, dan <span class="word-transform">mengubah</span><br><span class="gradient-text">data mentah</span> menjadi insight<br>bisnis yang jelas',
    factDegree: "Lulusan Informatika", factTools: "Tools Utama", factCert: "Administrator Basis Data Bersertifikat",
    contactCta: "Hubungi saya", discover: "Lihat selengkapnya",
    aboutEyebrow: "PERKENALAN",
    aboutTitle: 'Tentang <span class="gradient-text">saya</span>',
    aboutText: "Lulusan S1 Informatika Universitas Multi Data Palembang yang berfokus pada bidang Data Analyst dan Database Administration, dengan pemahaman dalam pengolahan, analisis, dan visualisasi data serta pengelolaan basis data. Terampil menggunakan SQL, Python, Microsoft Excel, dan Tableau untuk mengolah data, mengidentifikasi tren dan pola bisnis, serta menyusun laporan dan dashboard yang mendukung pengambilan keputusan. Memiliki kemampuan berpikir analitis, pemecahan masalah, dan ketelitian dalam menyajikan informasi, serta berkomitmen mengembangkan karier di bidang data untuk membantu organisasi mengambil keputusan yang lebih tepat berbasis data.",
    skillsEyebrow: "KEAHLIAN UTAMA", skillsTitle: "Keahlian",
    skillDataTitle: "Data & Analitik",
    skillDataText: "Pengolahan, analisis, dan visualisasi data, serta penyusunan laporan dan dashboard.",
    skillDbTitle: "Administrasi Basis Data",
    skillDb1: "Pengelolaan Basis Data", skillDb2: "Sistem Manajemen Data",
    skillDbText: "Bersertifikat BNSP sebagai Administrator Basis Data.",
    gpaLabel: "IPK", thesisLabel: "Tugas Akhir",
    thesisTitle: "Klasifikasi Penyakit Daun Kentang Menggunakan Arsitektur MobileNetV3 dengan Optimizer Adam dan SGD",
    certEyebrow: "SERTIFIKASI", certTitle: "Sertifikasi",
    certName: "Administrator Basis Data",
    certDetail: "Sertifikat Kompetensi bidang Sistem Manajemen Data dari Badan Nasional Sertifikasi Profesi (BNSP), berlaku selama tiga tahun.",
    certView: "Lihat sertifikat",
    educationEyebrow: "LATAR BELAKANG", educationTitle: "Pendidikan",
    degreeLabel: "BIDANG STUDI", degree: "Informatika",
    contactEyebrow: "MARI TERHUBUNG",
    contactTitle: 'Mari<br>berbincang<span class="accent-dot">.</span>',
    footerText: "Portofolio pribadi"
  }
};

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const languageToggle = document.getElementById("languageToggle");
const themeIcon = document.querySelector(".theme-icon");
let currentLanguage = localStorage.getItem("portfolio-lang") || "en";

function setTheme(theme) {
  root.dataset.theme = theme;
  themeIcon.textContent = theme === "dark" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "dark" ? "#070d1a" : "#f4f7fb");
  localStorage.setItem("portfolio-theme", theme);
}

function setLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[lang][key]) element.textContent = translations[lang][key];
  });
  // Headings that contain styled spans need innerHTML so the gradient/dot survives switching.
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (translations[lang][key]) element.innerHTML = translations[lang][key];
  });
  languageToggle.textContent = lang === "en" ? "ID" : "EN";
  localStorage.setItem("portfolio-lang", lang);
}

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "id" : "en");
});

// Respect saved theme, otherwise follow the visitor's system preference.
const savedTheme = localStorage.getItem("portfolio-theme");
setTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
setLanguage(currentLanguage);

document.getElementById("year").textContent = new Date().getFullYear();

// Fade sections in as they enter the viewport.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Highlight the nav link for the section currently on screen.
const navLinks = document.querySelectorAll(".nav-links a");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) =>
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

// Thin gradient progress bar at the very top.
const progressBar = document.querySelector(".scroll-progress");
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
