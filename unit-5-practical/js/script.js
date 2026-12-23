// Practical 5 – Personal Portfolio Interactive Script

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navAnchors = Array.from(navLinks.querySelectorAll("a"));
const sections = Array.from(document.querySelectorAll("main section[id]"));
const yearEl = document.getElementById("year");

// Auto-update footer year
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Mobile menu toggle
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navAnchors.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Highlight active navigation link on scroll
function updateActiveNav() {
  const scrollPos = window.scrollY + 120;
  let currentId = sections[0]?.id || "";

  sections.forEach((section) => {
    if (scrollPos >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navAnchors.forEach((link) => {
    const matches = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", matches);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

// Project detail modal
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalStack = document.getElementById("modal-stack");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.getElementById("modal-close");
const modalDone = document.getElementById("modal-done");
const projectButtons = document.querySelectorAll(".project-btn");

function openModal(button) {
  modalTitle.textContent = button.dataset.title || "Project Details";
  modalStack.textContent = button.dataset.stack || "";
  modalDesc.textContent = button.dataset.desc || "";
  modal.hidden = false;
  modalDone.focus();
}

function closeModal() {
  modal.hidden = true;
}

projectButtons.forEach((button) => {
  button.addEventListener("click", () => openModal(button));
});

modalClose.addEventListener("click", closeModal);
modalDone.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});

// Contact form validation & feedback
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || message.length < 5) {
      formStatus.textContent = "Please enter your name, a valid email, and a message (at least 5 characters).";
      formStatus.className = "form-status error";
      return;
    }

    formStatus.textContent = `Thanks, ${name}! Your message has been validated and prepared for sending.`;
    formStatus.className = "form-status success";
    contactForm.reset();
  });
}
