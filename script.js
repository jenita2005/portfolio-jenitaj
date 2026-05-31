/* ============================================
   JENITA J PORTFOLIO — MAIN.JS
============================================ */

/* --- TYPED TITLE EFFECT --- */
const titles = [
  "Software Developer",
  "Frontend Developer",
  "AI / ML Enthusiast",
  "React.js Developer"
];
let tIdx = 0, cIdx = 0, isDeleting = false;
const titleEl = document.getElementById("typedTitle");

function typeEffect() {
  const current = titles[tIdx];
  if (isDeleting) {
    titleEl.innerHTML = current.slice(0, --cIdx) + '<span class="cursor"></span>';
    if (cIdx === 0) { isDeleting = false; tIdx = (tIdx + 1) % titles.length; setTimeout(typeEffect, 400); return; }
    setTimeout(typeEffect, 50);
  } else {
    titleEl.innerHTML = current.slice(0, ++cIdx) + '<span class="cursor"></span>';
    if (cIdx === current.length) { isDeleting = true; setTimeout(typeEffect, 2000); return; }
    setTimeout(typeEffect, 90);
  }
}
typeEffect();

/* --- NAVBAR SCROLL --- */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* --- HAMBURGER MENU --- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* --- SCROLL REVEAL --- */
const observerOptions = { threshold: 0.12, rootMargin: "0px 0px -60px 0px" };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); } });
}, observerOptions);

// Add animation classes to elements
const animElements = {
  ".section-label":    "fade-in",
  ".about-text":       "slide-left",
  ".about-edu":        "slide-right",
  ".stat-card":        "fade-in",
  ".skill-category":   "fade-in",
  ".project-card":     "fade-in",
  ".timeline-item":    "slide-left",
  ".cert-card":        "fade-in",
  ".award-card":       "fade-in",
  ".contact-item":     "slide-left",
  ".contact-form":     "slide-right",
};

Object.entries(animElements).forEach(([sel, cls]) => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add(cls);
    if (i < 5) el.classList.add(`delay-${i + 1}`);
    observer.observe(el);
  });
});

/* --- ACTIVE NAV LINK ON SCROLL --- */
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute("id");
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute("href") === `#${current}` ? "var(--maroon)" : "";
  });
});

/* --- CONTACT FORM --- */
function handleForm(e) {
  e.preventDefault();
  const note = document.getElementById("formNote");
  note.textContent = "✅ Message sent! I'll get back to you soon.";
  e.target.reset();
  setTimeout(() => note.textContent = "", 5000);
}

/* --- SMOOTH SCROLL for older browsers --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
