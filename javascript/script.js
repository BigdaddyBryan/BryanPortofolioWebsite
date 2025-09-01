document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");
  const navLinkItems = document.querySelectorAll(".nav-links li a");
  const header = document.querySelector("header");
  let headerHeight = header ? header.offsetHeight : 80; // Default if header not found immediately

  // Function to update headerHeight, useful if it changes dynamically
  function updateHeaderHeight() {
    headerHeight = header ? header.offsetHeight : 80;
  }

  // Update header height on load and resize
  updateHeaderHeight();
  window.addEventListener("resize", updateHeaderHeight);

  // --- Navbar Scroll Behavior ---
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    updateActiveNavLink(); // Update active link on scroll
  });

  // --- Mobile Navigation Toggle ---
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      hamburger.classList.toggle("active");
    });
  }

  // --- Close Mobile Nav When Link Is Clicked & Smooth Scroll ---
  navLinkItems.forEach((link) => {
    link.addEventListener("click", function (e) {
      // Smooth scroll part
      const targetId = this.getAttribute("href");
      if (targetId.startsWith("#") && targetId.length > 1) {
        e.preventDefault(); // Prevent default jump only for valid fragment identifiers
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition =
            elementPosition + window.pageYOffset - headerHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      } else if (targetId === "#") {
        // Handle href="#" to scroll to top
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      // Close mobile nav part
      if (navLinks && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        if (hamburger) hamburger.classList.remove("active");
      }
    });
  });

  // --- Scroll Animations (Intersection Observer) ---
  const animatedElements = document.querySelectorAll(".animate-on-scroll");
  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // observer.unobserve(entry.target); // Uncomment to animate only once
          } else {
            // entry.target.classList.remove('visible'); // Uncomment to re-animate
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1, // 10% of element visible
      }
    );
    animatedElements.forEach((el) => observer.observe(el));
  }

  // --- Basic Contact Form Handling ---
  // This part is no longer needed as Netlify will handle the form submission.
  // The JavaScript for form status can be removed to avoid conflicts.
  const contactForm = document.querySelector('form[name="contact"]');
  if (contactForm) {
    contactForm.addEventListener("submit", () => {
      // Optional: You can add a simple "sending" message here if you want,
      // but Netlify's redirection to a thank-you page is usually sufficient.
      const submitButton = contactForm.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.textContent = "Versturen...";
        submitButton.disabled = true;
      }
    });
  }

  // --- Update Active Nav Link on Scroll ---
  const sections = document.querySelectorAll("main section[id]");
  function updateActiveNavLink() {
    let currentSectionId = "";
    const scrollPosition = window.pageYOffset;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      // Consider headerHeight for accurate activation
      const sectionTriggerPoint = sectionTop - headerHeight - 50; // 50px buffer

      if (scrollPosition >= sectionTriggerPoint) {
        currentSectionId = section.getAttribute("id");
      }
    });

    // If near bottom of page, activate last section
    if (
      window.innerHeight + scrollPosition >= document.body.offsetHeight - 100 &&
      sections.length > 0
    ) {
      currentSectionId = sections[sections.length - 1].getAttribute("id");
    }

    navLinkItems.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });

    // Special case for the very top ("hero" section)
    if (
      sections.length > 0 &&
      scrollPosition < sections[0].offsetTop - headerHeight * 1.5
    ) {
      navLinkItems.forEach((link) => link.classList.remove("active"));
      const homeLink = document.querySelector('.nav-links li a[href="#hero"]');
      if (homeLink) homeLink.classList.add("active");
    } else if (sections.length === 0 && scrollPosition < 100) {
      // Fallback if no sections
      navLinkItems.forEach((link) => link.classList.remove("active"));
      const homeLink = document.querySelector('.nav-links li a[href="#hero"]');
      if (homeLink) homeLink.classList.add("active");
    }
  }

  // Initial check for active link
  updateActiveNavLink();
}); // End DOMContentLoaded
