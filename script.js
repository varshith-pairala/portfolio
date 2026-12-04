// =========================================
// 1. Dynamic Year in Footer
// =========================================
document.getElementById("year").textContent = new Date().getFullYear();

// =========================================
// 2. Dark / Light Theme Toggle
// =========================================
const themeToggleBtn = document.getElementById("theme-toggle");
const htmlEl = document.documentElement;
const themeIcon = themeToggleBtn.querySelector("i");

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = htmlEl.getAttribute("data-theme");
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  if (theme === "light") {
    themeIcon.classList.replace("fa-sun", "fa-moon");
  } else {
    themeIcon.classList.replace("fa-moon", "fa-sun");
  }
}

// =========================================
// 3. Mobile Hamburger Menu
// =========================================
const hamburgerBtn = document.getElementById("hamburger");
const navLinksContainer = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

hamburgerBtn.addEventListener("click", () => {
  navLinksContainer.classList.toggle("open");
  const icon = hamburgerBtn.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("open");
    const icon = hamburgerBtn.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

// =========================================
// 4. Typing Animation in Hero Section
// =========================================
const roles = [
  "CSE (Data Science) Student",
  "Data Analytics Enthusiast",
  "Python & SQL Developer",
  "Java & Web Developer"
];

const typingEl = document.getElementById("typing-text");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typingEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1600; // Pause at full word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 350;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// =========================================
// 5. Scroll Reveal Animation
// =========================================
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// =========================================
// 6. Active Navbar Link on Scroll
// =========================================
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 110;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navItems.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
});

// =========================================
// 7. Contact Form Handler (Mailto + Toast)
// =========================================
const contactForm = document.getElementById("contact-form");
const toastEl = document.getElementById("toast");

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => {
    toastEl.classList.remove("show");
  }, 4000);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    showToast("Please fill out all fields.");
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

  window.location.href = `mailto:pairalavarshith@gmail.com?subject=${subject}&body=${body}`;
  showToast("Opening your email app to send the message!");
  contactForm.reset();
});