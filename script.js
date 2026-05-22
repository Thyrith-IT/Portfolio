// ========== JavaScript — An Sothyrith Portfolio ==========

// Show current year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile menu toggle
const menuBtn = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", function () {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      menuBtn.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

// Highlight active nav link on scroll
const sections = document.querySelectorAll("main section[id]");

if (sections.length && navLinks.length) {
  window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach(function (section) {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });
}

// Fade-in sections when they enter the viewport
const fadeSections = document.querySelectorAll(".section");

const fadeObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 }
);

fadeSections.forEach(function (section) {
  section.style.opacity = "0";
  section.style.transition = "opacity 0.4s ease";
  fadeObserver.observe(section);
});
