// Shared navigation, page interactions, and demo form behavior.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");

  // Mobile navigation expands on request and closes with Escape or navigation.
  if (menuToggle && siteNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      siteNav.classList.toggle("is-open", !isExpanded);
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Mark the current page in the shared navigation.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a[href]").forEach((link) => {
    const linkPage = link.getAttribute("href").split("#")[0];
    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  // Keep the copyright year current without requiring edits each year.
  document.querySelectorAll(".current-year").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });

  // Testimonial slider intentionally has no autoplay.
  const quote = document.querySelector("#testimonial-quote");
  const author = document.querySelector("#testimonial-author");
  const previousButton = document.querySelector("#testimonial-previous");
  const nextButton = document.querySelector("#testimonial-next");
  if (quote && author && previousButton && nextButton) {
    const testimonials = [
      { quote: "“My home feels completely refreshed. The service was excellent!”", author: "Sarah M." },
      { quote: "“Professional, reliable, and incredibly easy to work with.”", author: "Daniel R." },
      { quote: "“I love coming home to a clean and organized space.”", author: "Emily T." }
    ];
    let activeTestimonial = 0;
    const showTestimonial = (index) => {
      activeTestimonial = (index + testimonials.length) % testimonials.length;
      quote.textContent = testimonials[activeTestimonial].quote;
      author.textContent = testimonials[activeTestimonial].author;
    };

    previousButton.addEventListener("click", () => showTestimonial(activeTestimonial - 1));
    nextButton.addEventListener("click", () => showTestimonial(activeTestimonial + 1));
  }

  // FAQ buttons expose their answer state to assistive technology.
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const answerId = button.getAttribute("aria-controls");
      const answer = answerId ? document.getElementById(answerId) : null;
      if (!answer) return;

      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      answer.hidden = isExpanded;
      const indicator = button.querySelector("span");
      if (indicator) indicator.textContent = isExpanded ? "+" : "−";
    });
  });

  // The inquiry form validates locally and never sends or stores submitted data.
  const form = document.querySelector("#inquiry-form");
  if (form instanceof HTMLFormElement) {
    const status = document.querySelector("#form-status");
    const fields = {
      name: form.elements.namedItem("name"),
      email: form.elements.namedItem("email"),
      phone: form.elements.namedItem("phone"),
      service: form.elements.namedItem("service"),
      message: form.elements.namedItem("message")
    };
    const errorIds = {
      name: "name-error",
      email: "email-error",
      phone: "phone-error",
      service: "service-error",
      message: "message-error"
    };

    const clearErrors = () => {
      Object.keys(fields).forEach((key) => {
        const field = fields[key];
        const error = document.getElementById(errorIds[key]);
        if (field instanceof HTMLElement) field.removeAttribute("aria-invalid");
        if (error) error.textContent = "";
      });
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();
      if (status) status.textContent = "";

      const errors = {};
      if (!(fields.name instanceof HTMLInputElement) || !fields.name.value.trim()) {
        errors.name = "Please enter your name.";
      }
      if (!(fields.email instanceof HTMLInputElement) || !fields.email.value.trim()) {
        errors.email = "Please enter your email address.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) {
        errors.email = "Please enter a valid email address.";
      }
      if (!(fields.service instanceof HTMLSelectElement) || !fields.service.value) {
        errors.service = "Please choose a service or select that you're not sure.";
      }
      if (!(fields.message instanceof HTMLTextAreaElement) || !fields.message.value.trim()) {
        errors.message = "Please tell us briefly how we can help.";
      }

      const firstInvalidField = Object.keys(errors)[0];
      Object.keys(errors).forEach((key) => {
        const field = fields[key];
        const error = document.getElementById(errorIds[key]);
        if (field instanceof HTMLElement) field.setAttribute("aria-invalid", "true");
        if (error) error.textContent = errors[key];
      });

      if (firstInvalidField) {
        if (fields[firstInvalidField] instanceof HTMLElement) fields[firstInvalidField].focus();
        if (status) status.textContent = "Please review the fields marked below.";
        return;
      }

      if (status) status.textContent = "This is a demo form. Nothing was sent or stored. Thank you for trying it.";
      form.reset();
    });
  }
});
