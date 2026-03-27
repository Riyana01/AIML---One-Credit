const typewriterEl = document.getElementById("typewriter");
const lines = [
  "Designing intelligent software with elegance.",
  "Building future-ready web and AI experiences.",
  "Turning ideas into refined digital products."
];

let lineIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = lines[lineIndex];

  if (!deleting) {
    typewriterEl.textContent = current.slice(0, charIndex++);
    if (charIndex > current.length + 8) deleting = true;
  } else {
    typewriterEl.textContent = current.slice(0, charIndex--);
    if (charIndex < 0) {
      deleting = false;
      lineIndex = (lineIndex + 1) % lines.length;
    }
  }

  setTimeout(typeLoop, deleting ? 40 : 90);
}
typeLoop();

const revealEls = document.querySelectorAll(".reveal");
const progressBars = document.querySelectorAll(".bar-fill");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("show");

    if (entry.target.id === "about") {
      progressBars.forEach((bar) => {
        bar.style.width = bar.getAttribute("data-width");
      });
    }
  });
}, { threshold: 0.18 });

revealEls.forEach((el) => observer.observe(el));

const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll(".nav-links a");

function updateNavState() {
  if (window.scrollY > 12) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");

  let currentId = "";
  sections.forEach((sec) => {
    const offsetTop = sec.offsetTop - 130;
    if (window.scrollY >= offsetTop) currentId = sec.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}

window.addEventListener("scroll", updateNavState);
updateNavState();

const particleLayer = document.getElementById("particles");
for (let i = 0; i < 44; i++) {
  const p = document.createElement("span");
  p.className = "particle";
  p.style.left = Math.random() * 100 + "%";
  p.style.top = Math.random() * 100 + "%";
  p.style.animationDuration = (4 + Math.random() * 8) + "s";
  p.style.animationDelay = (Math.random() * 6) + "s";
  p.style.opacity = (0.25 + Math.random() * 0.6).toString();
  particleLayer.appendChild(p);
}

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navLinks");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
