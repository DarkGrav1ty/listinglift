// script.js
// Simple, error-free helper for nav + footer year

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }

  // Footer year
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    const year = new Date().getFullYear();
    yearSpan.textContent = year.toString();
  }
});

// Web3Forms success + error handling
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    status.textContent = "Sending...";
    status.style.color = "#c77dff";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        status.textContent = "Message sent successfully!";
        status.style.color = "#00ff9d";
        form.reset();
      } else {
        status.textContent = "Something went wrong. Try again.";
        status.style.color = "#ff4d6d";
      }
    } catch (error) {
      status.textContent = "Network error — check your connection.";
      status.style.color = "#ff4d6d";
    }
  });
});