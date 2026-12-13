/* ============================================================
   Pallav Pradhan — Portfolio · motion & interaction v2.0
   ============================================================ */
(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Year ──
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Mobile Menu ──
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function openMenu() {
    mobileMenu.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    mobileMenu.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    // Focus first link
    const firstLink = mobileMenu.querySelector(".mobile-nav-link");
    if (firstLink) firstLink.focus();
  }

  function closeMenu() {
    mobileMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    menuToggle.focus();
  }

  menuToggle?.addEventListener("click", () => {
    mobileMenu.classList.contains("is-open") ? closeMenu() : openMenu();
  });

  // Close on link click
  mobileMenu.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("is-open")) {
      closeMenu();
    }
  });

  // ── Active Section Highlight ──
  const sections = [...document.querySelectorAll("section[id]")];
  const navLinks = document.querySelectorAll(".nav-link[data-section]");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove("active"));
          const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
          if (active) active.classList.add("active");
        }
      });
    },
    {
      rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-height"))}px 0px -60% 0px`,
      threshold: 0,
    }
  );

  sections.forEach((s) => sectionObserver.observe(s));

  // ── Counter Animation ──
  const statValues = document.querySelectorAll(".stat-value[data-count]");
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  const statsSection = document.querySelector(".stats-section");
  if (statsSection) counterObserver.observe(statsSection);

  function animateCounters() {
    if (prefersReduced) {
      statValues.forEach((el) => {
        el.textContent = el.dataset.count;
      });
      return;
    }
    statValues.forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1500;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + "+";
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // ── Insights: Filter + Search ──
  const searchInput = document.getElementById("insight-search");
  const filterChips = document.querySelectorAll(".filter-chip");
  const insightCards = document.querySelectorAll(".insight-card");
  const emptyState = document.getElementById("insights-empty");

  let activeFilter = "all";

  function filterInsights() {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;

    insightCards.forEach((card) => {
      const categories = (card.dataset.category || "").toLowerCase();
      const title = card.querySelector(".insight-title")?.textContent.toLowerCase() || "";
      const excerpt = card.querySelector(".insight-excerpt")?.textContent.toLowerCase() || "";

      const matchesFilter = activeFilter === "all" || categories.includes(activeFilter);
      const matchesSearch =
        !query ||
        title.includes(query) ||
        excerpt.includes(query) ||
        categories.includes(query);

      card.hidden = !(matchesFilter && matchesSearch);
      if (!card.hidden) visible++;
    });

    emptyState.hidden = visible > 0;
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      filterInsights();
    });
  });

  searchInput?.addEventListener("input", filterInsights);

  // ── Contact Form ──
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("form-status");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.style.display = "none";
    formStatus.className = "form-status";

    const name = contactForm.querySelector("#contact-name")?.value.trim();
    const email = contactForm.querySelector("#contact-email")?.value.trim();
    const subject = contactForm.querySelector("#contact-subject")?.value.trim();
    const message = contactForm.querySelector("#contact-message")?.value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = "Please fill in all required fields.";
      formStatus.classList.add("error");
      formStatus.style.display = "block";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.classList.add("error");
      formStatus.style.display = "block";
      return;
    }

    // Since Web3Forms/backend is not configured, show email fallback
    formStatus.innerHTML = 'Form submission requires backend integration. Please email directly at <a href="mailto:pallavpradhan7@gmail.com">pallavpradhan7@gmail.com</a>.';
    formStatus.classList.add("error");
    formStatus.style.display = "block";
  });

  // ── Scroll Reveal (subtle) ──
  if (!prefersReduced) {
    const revealEls = document.querySelectorAll(
      ".timeline-card, .expertise-card, .project-card, .research-card, .credential-card, .education-card, .contact-info-card, .contact-form-card, .insight-card"
    );

    revealEls.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }
})();
