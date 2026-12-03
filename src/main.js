// ============================================
// Subodh Kumar Portfolio — Interactions & Dynamics
// Modeled directly on the Anujith R.P Interaction Engine
// ============================================
(function() {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ---------- Navbar scroll state ---------- */
  const nav = document.getElementById("nav");
  const scrollCue = document.querySelector(".scroll-cue");
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
    if (scrollCue) scrollCue.style.opacity = window.scrollY > 80 ? "0" : "1";
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("navMobile");
  const closeMobile = () => {
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("open");
    document.body.style.overflow = "";
  };
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      burger.classList.toggle("open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMobile));
  }

  /* ---------- Active section highlighting ---------- */
  const sectionIds = ["home", "about", "skills", "services", "work", "process", "contact"];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = document.querySelectorAll(".nav-link, .nav-mobile-link");

  const setActive = (id) => {
    navLinks.forEach(link => {
      link.classList.toggle("active", link.dataset.section === id);
    });
  };

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });
    sections.forEach(s => sectionObserver.observe(s));
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(el => el.classList.add("in-view"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const siblings = Array.from(el.parentElement.children).filter(c => c.classList.contains("reveal"));
          const idx = siblings.indexOf(el);
          setTimeout(() => el.classList.add("in-view"), Math.min(idx, 4) * 80);
          revealObserver.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ---------- Custom Cursor (desktop only with spring physics) ---------- */
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  const cursorLabel = document.getElementById("cursorLabel");

  if (isTouch) {
    document.body.classList.add("no-cursor");
  } else if (cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = mouseX + "px";
      cursorDot.style.top = mouseY + "px";
    });

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = ringX + "px";
      cursorRing.style.top = ringY + "px";
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    const hoverables = document.querySelectorAll("a, button, .project, input, select, textarea, .tag");
    hoverables.forEach(el => {
      el.addEventListener("mouseenter", () => {
        cursorRing.classList.add("hovering");
        const label = el.getAttribute("data-cursor");
        if (cursorLabel) cursorLabel.textContent = label || "";
        if (label) cursorRing.classList.add("on-accent");
      });
      el.addEventListener("mouseleave", () => {
        cursorRing.classList.remove("hovering");
        cursorRing.classList.remove("on-accent");
        if (cursorLabel) cursorLabel.textContent = "";
      });
    });
  }

  /* ---------- Magnetic Elements ---------- */
  if (!isTouch && !reducedMotion) {
    document.querySelectorAll(".magnetic").forEach(el => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.28}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "translate(0,0)";
      });
    });
  }

  /* ---------- Hero Parallax Physics ---------- */
  const heroVisual = document.getElementById("heroVisual");
  const parallaxPhoto = document.getElementById("parallaxPhoto");
  const floatFigma = document.getElementById("floatFigma");
  const floatCode = document.getElementById("floatCode");
  const floatTag = document.getElementById("floatTag");

  if (heroVisual && !isTouch && !reducedMotion) {
    heroVisual.addEventListener("mousemove", (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;

      if (parallaxPhoto) parallaxPhoto.style.transform = `translate(${px * 12}px, ${py * 12}px)`;
      if (floatFigma) floatFigma.style.transform = `translate(${px * -24}px, ${py * -20}px)`;
      if (floatCode) floatCode.style.transform = `translate(${px * 28}px, ${py * 22}px)`;
      if (floatTag) floatTag.style.transform = `translate(${px * -18}px, ${py * 16}px)`;
    });
    heroVisual.addEventListener("mouseleave", () => {
      [parallaxPhoto, floatFigma, floatCode, floatTag].forEach(el => {
        if (el) el.style.transform = "translate(0,0)";
      });
    });
  }

  /* ---------- Interactive Project Modal ---------- */
  const projectDetails = {
    "marketsphere": {
      title: "MarketSphere — Multi-Vendor E-Commerce Marketplace",
      cat: "Multi-Vendor E-Commerce · Java & Full-Stack",
      desc: "Developed a full-stack multi-vendor marketplace where vendors manage their own stores and products, translating business rules (vendor approval, role-based access) into backend workflows.",
      tools: "Java · Spring Boot · Spring Security · JWT · Hibernate · Spring Data JPA · MySQL · React.js · Maven · Postman",
      notes: "Implemented JWT authentication and RBAC for Admin, Vendor, and Customer roles; designed Controller-Service-Repository RESTful APIs with Hibernate/JPA entity relationships, MySQL pagination/sorting, React.js integration, and Postman verification.",
      github: "https://github.com/Subodh-Kumar-tech",
      demo: null
    },
    "wallet-ledger": {
      title: "High-Performance Fintech Digital Wallet Ledger System",
      cat: "Fintech Backend · Java 17 & Concurrency",
      desc: "Engineered a thread-safe wallet ledger API using Java concurrency utilities and BigDecimal for secure fund transfers and atomic balance updates without precision loss.",
      tools: "Java 17 · Spring Boot · Spring Data JPA · PostgreSQL · Spring Security (JWT) · JUnit 5 · Mockito",
      notes: "Enforced strict transaction boundaries with @Transactional and row-level locking to handle rollbacks and prevent race conditions under concurrent requests; designed normalized User-to-Wallet PostgreSQL schemas and wrote unit/integration tests with JUnit 5 & Mockito.",
      github: "https://github.com/Subodh-Kumar-tech",
      demo: null
    },
    "urban-pulse": {
      title: "Urban Pulse — Smart City Problem Reporting System",
      cat: "Civic Tech Platform · Full-Stack Web App",
      desc: "A comprehensive civic issue reporting system built to enable citizens to report, geo-tag, and track local urban infrastructure problems with real-time complaint tracking and municipal admin triage.",
      tools: "HTML5 · CSS3 · JavaScript · Bootstrap · Node.js · Express.js · MongoDB Atlas",
      notes: "Features end-to-end complaint lifecycle management, secure JWT authentication, image upload integration, location tagging, and an administrative dashboard for department routing and resolution.",
      github: "https://github.com/Subodh-Kumar-tech",
      demo: null
    },
    "student-management": {
      title: "Student Management System",
      cat: "Desktop CRUD Application · Java & Relational DB",
      desc: "A desktop-grade student record system engineered using pure Object-Oriented Programming (OOP) in Java, backed by MySQL via JDBC for reliable transactional persistence.",
      tools: "Java · JDBC · MySQL · OOP Architecture · PreparedStatements",
      notes: "Built with defensive input validation, structured exception handling, and JDBC PreparedStatements to prevent SQL injection vulnerabilities.",
      github: "https://github.com/Subodh-Kumar-tech",
      demo: null
    },
    "weather-generator": {
      title: "Govt. Analytics, Groq AI & Bilingual Report Utility",
      cat: "Government Internship · Python, SQL & Groq API",
      desc: "Engineered during the DSTTE internship at Planning & Development Dept., Govt. of Bihar (Dec 2025 – Jan 2026). Cleaned, transformed, and analyzed large-scale government datasets using SQL and PostgreSQL for state monitoring systems.",
      tools: "Python · SQL · PostgreSQL · Groq API · Third-Party API Integration",
      notes: "Built backend chatbot integration prototypes using the Groq API (payload handling) and developed a Python utility converting structured CSV reports into bilingual (English and Hindi) analytics sheets with cross-functional government stakeholders.",
      github: "https://github.com/Subodh-Kumar-tech",
      demo: null
    }
  };

  const overlay = document.getElementById("modalOverlay");
  const modalCat = document.getElementById("modalCat");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalTools = document.getElementById("modalTools");
  const modalNotes = document.getElementById("modalNotes");
  const modalActions = document.getElementById("modalActions");

  function openModal(item) {
    if (!overlay) return;
    if (modalCat) modalCat.textContent = item.cat || "";
    if (modalTitle) modalTitle.textContent = item.title || "";
    if (modalDesc) modalDesc.textContent = item.desc || "";
    if (modalTools) modalTools.textContent = item.tools || "";
    if (modalNotes) modalNotes.textContent = item.notes || "";
    
    if (modalActions) {
      modalActions.innerHTML = `
        <a href="${item.github || 'https://github.com/Subodh-Kumar-tech'}" target="_blank" rel="noopener noreferrer" class="btn btn-primary magnetic">
          View on GitHub <span class="arrow">↗</span>
        </a>
        <a href="#contact" class="btn btn-secondary magnetic" onclick="document.getElementById('modalOverlay').classList.remove('open')">
          Discuss This Project
        </a>
      `;
    }

    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  const modalClose = document.getElementById("modalClose");
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.querySelectorAll(".project").forEach(card => {
    card.addEventListener("click", () => {
      const pid = card.getAttribute("data-project-id");
      if (pid && projectDetails[pid]) {
        openModal(projectDetails[pid]);
      } else {
        openModal({
          title: card.querySelector("h3").textContent,
          cat: card.querySelector(".project-cat").textContent,
          desc: card.querySelector("p").textContent,
          tools: card.querySelector(".project-tools").textContent,
          notes: "Engineered by Subodh Kumar using industry-standard engineering practices."
        });
      }
    });
  });

  /* ---------- Contact Form Handling ---------- */
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.querySelector("#name")?.value || "";
      const email = contactForm.querySelector("#email")?.value || "";
      const type = contactForm.querySelector("#projectType")?.value || "Inquiry";
      const message = contactForm.querySelector("#message")?.value || "";

      const subject = encodeURIComponent(`[${type}] Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nSender: ${name} (${email})`);
      window.location.href = `mailto:subodhkumar31122002@gmail.com?subject=${subject}&body=${body}`;

      if (formNote) {
        formNote.textContent = "Thank you! Your default email client has been prepared. Looking forward to speaking!";
      }
      contactForm.reset();
    });
  }

})();
