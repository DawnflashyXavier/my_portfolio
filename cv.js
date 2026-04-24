// ── NAVBAR TOGGLE ──
function toggleMenu() {
  const nav = document.getElementById("nav-links");
  const icon = document.getElementById("menuIcon");
  nav.classList.toggle("active");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
}

document.querySelectorAll("#nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("nav-links").classList.remove("active");
    const icon = document.getElementById("menuIcon");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

// ── NAVBAR SCROLL SHADOW ──
window.addEventListener("scroll", () => {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 50);
});

// ── TYPING ANIMATION ──
const roles = ["Web Developer", "Frontend Designer", "Creative Coder"];
let roleIndex = 0,
  charIndex = 0,
  isDeleting = false;

function typeLoop() {
  const el = document.querySelector(".typing-text");
  if (!el) return;
  const current = roles[roleIndex];
  el.textContent = isDeleting
    ? current.slice(0, charIndex--)
    : current.slice(0, charIndex++);

  if (!isDeleting && charIndex > current.length) {
    isDeleting = true;
    return setTimeout(typeLoop, 1800);
  }
  if (isDeleting && charIndex < 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    return setTimeout(typeLoop, 400);
  }
  setTimeout(typeLoop, isDeleting ? 60 : 110);
}
typeLoop();

// ── SCROLL-TRIGGERED SKILL BARS ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
          bar.style.width = bar.dataset.width + "%";
        });
      }
    });
  },
  { threshold: 0.3 },
);

const skillsSection = document.querySelector(".skills-section");
if (skillsSection) observer.observe(skillsSection);

// ── SCROLL-TRIGGERED TIMELINE ──
const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.2 },
);

document
  .querySelectorAll(".timeline-item")
  .forEach((el) => timelineObserver.observe(el));

// ── EMAILJS SETUP ──
const EMAILJS_PUBLIC_KEY  = "U4VioOfaqhawllZjq";
const EMAILJS_SERVICE_ID  = "service_y2hu9li";
const EMAILJS_TEMPLATE_ID = "template_fbswe0u";

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

// ── FORM SUBMIT ──
function handleSubmit(e) {
  e.preventDefault();
  const form    = e.target;
  const btn     = form.querySelector("button[type='submit']");
  const success = document.getElementById("form-success");
  const error   = document.getElementById("form-error");

  success.style.display = "none";
  error.style.display   = "none";
  btn.disabled          = true;
  btn.innerHTML         = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';

  emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
    .then(() => {
      success.style.display = "block";
      form.reset();
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
      btn.disabled  = false;
      setTimeout(() => (success.style.display = "none"), 6000);
    })
    .catch((err) => {
      console.error("EmailJS error:", err);
      error.style.display = "block";
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
      btn.disabled  = false;
    });
}