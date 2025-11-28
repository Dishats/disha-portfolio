/* ./files/script.js - Final Complete JavaScript */

/*========= Dark/Light Mode Toggle =========*/
document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;

  const savedTheme = localStorage.getItem("theme") || "light";
  root.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener("click", function () {
    const currentTheme = root.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    root.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector("i");
    icon.className = theme === "light" ? "bx bx-moon" : "bx bx-sun";
  }
});

/*========= Navbar Scroll Effect =========*/
document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.getElementById("header");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
});

/*========== Active Navbar Link on Scroll =========*/
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNavLink);

/*========== Typing Animation =========*/
var typed = new Typed(".text", {
  strings: ["Programming", "Web Development", "Designing", "Full Stack Development"],
  typeSpeed: 80,
  backSpeed: 60,
  backDelay: 1500,
  loop: true,
  loopCount: Infinity,
});

/*========== Scroll to Top Button =========*/
document.addEventListener("DOMContentLoaded", function () {
  const scrollTopBtn = document.querySelector(".scroll-top");

  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 500) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });

  scrollTopBtn.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});

/*========== Scroll Reveal Animation =========*/
document.addEventListener("DOMContentLoaded", function () {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll(".reveal");
  revealElements.forEach((el) => observer.observe(el));
});

/*========== Mobile Menu Toggle (CSS-driven) =========*/
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.querySelector(".navbar");

  // Close mobile menu when a nav link is clicked (only affects mobile)
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (menuToggle && menuToggle.checked) {
        menuToggle.checked = false;
      }
    });
  });

  // Ensure no inline display style breaks desktop layout
  if (navbar) {
    navbar.style.display = "";
  }
});

/*========== Smooth Scroll for All Links =========*/
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

/*========== Navbar Link Active on Page Load =========*/
window.addEventListener("load", updateActiveNavLink);

/*========== Performance Optimization for Scroll =========*/
let ticking = false;
function requestTick() {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateActiveNavLink();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener("scroll", requestTick, { passive: true });
