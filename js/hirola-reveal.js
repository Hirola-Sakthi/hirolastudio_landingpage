(() => {
  document.querySelector("#featured-property")?.remove();
  document.querySelector("section#home.estate-hero-home-b")?.remove();

  const architectureHero = document.querySelector(".arch-home-hero");
  const navbar = document.querySelector(".estate-navbar");
  if (architectureHero && navbar) {
    const bannerShell = document.createElement("div");
    bannerShell.className = "site-architecture hirola-banner-shell";
    bannerShell.id = "home";
    bannerShell.appendChild(architectureHero);
    navbar.insertAdjacentElement("afterend", bannerShell);
  }

  const contactSection = document.querySelector(".hirola-contact");
  const journalSection = document.querySelector("#journal");
  if (contactSection && journalSection) journalSection.replaceWith(contactSection);

  const carouselSection = document.querySelector(".arch-carousel-section");
  if (carouselSection && contactSection) {
    const carouselShell = document.createElement("div");
    carouselShell.className = "site-architecture hirola-cta-carousel-shell";
    carouselShell.appendChild(carouselSection);
    contactSection.insertAdjacentElement("beforebegin", carouselShell);
  }

  const faqSection = document.querySelector(".hirola-faq");
  if (faqSection && contactSection) {
    contactSection.insertAdjacentElement("beforebegin", faqSection);
  }

  const valuesSection = document.querySelector("#values");
  const studioIntroSection = document.querySelector(".arch-home-fill-text")?.closest("section");
  if (studioIntroSection && valuesSection) {
    const studioIntroShell = document.createElement("div");
    studioIntroShell.className = "site-architecture hirola-studio-intro-shell";
    studioIntroShell.appendChild(studioIntroSection);
    valuesSection.insertAdjacentElement("beforebegin", studioIntroShell);
  }

  const servicesSection = document.querySelector(".hirola-services");
  const aboutSection = document.querySelector("#about");
  const propertiesSection = document.querySelector("#properties");
  if (servicesSection && aboutSection) {
    aboutSection.insertAdjacentElement("afterend", servicesSection);
  }
  propertiesSection?.remove();
  const serviceIcons = [
    '<path d="M4 7h16v12H4zM7 4v6M17 4v6M4 11h16"/>',
    '<path d="m4 13 12-6v10L4 13Zm12-2 3-2v6l-3-2M7 14v5"/>',
    '<path d="M8 7h8M7 3h10v18H7zM10 17h4"/>',
    '<path d="m3 11 9-8 9 8M5 10v10h14V10M9 20v-6h6v6"/>',
    '<path d="M4 20h16M6 20v-9h12v9M9 11V7h6v4M4 11h16"/>',
    '<path d="M4 20h16M6 20l2-10h8l2 10M9 10V6h6v4M12 3v3"/>',
    '<path d="M3 12h18M5 12v7h14v-7M6 8h12l2 4H4l2-4Z"/>',
    '<rect x="8" y="3" width="8" height="13" rx="4"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    '<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3"/>',
    '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3"/><circle cx="17" cy="7" r="1"/>',
    '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3V9Z"/>',
    '<path d="M4 5h16v14H4zM8 5v14M16 5v14M4 9h4M16 9h4M4 15h4M16 15h4"/>',
    '<path d="M4 18 9 6l3 7 3-4 5 9H4Z"/><circle cx="17" cy="6" r="2"/>',
    '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5"/>',
    '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5"/>'
  ];
  document.querySelectorAll(".hirola-service-card").forEach((card, index) => {
    const category = card.querySelector(":scope > span");
    if (category) category.textContent = category.textContent.replace(/^\d+\s*·\s*/, "");
    const icon = document.createElement("span");
    icon.className = "hirola-service-icon";
    icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + serviceIcons[index] + "</svg>";
    card.prepend(icon);
  });
  const enquiryForm = document.querySelector("#hirola-enquiry-form");
  const enquiryModal = document.querySelector("#hirola-enquiry-modal");
  const modalFormSlot = enquiryModal?.querySelector(".hirola-modal-form-slot");
  let popupForm = null;
  let modalTrigger = null;
  let modalHasOpened = false;
  let autoModalTimer = null;

  if (enquiryForm && modalFormSlot) {
    popupForm = enquiryForm.cloneNode(true);
    popupForm.id = "hirola-popup-enquiry-form";
    modalFormSlot.appendChild(popupForm);
  }

  const setSelectedService = (service) => {
    if (!service) return;
    document.querySelectorAll('.hirola-enquiry-form select[name="service"]').forEach((select) => {
      select.value = service;
    });
  };

  const openModal = (trigger = null, service = "") => {
    if (!enquiryModal) return;
    if (autoModalTimer) {
      clearTimeout(autoModalTimer);
      autoModalTimer = null;
    }
    modalTrigger = trigger;
    modalHasOpened = true;
    setSelectedService(service);
    enquiryModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("hirola-modal-open");
    requestAnimationFrame(() => enquiryModal.classList.add("is-open"));
    setTimeout(() => {
      enquiryModal.querySelector('input[name="fullname"]')?.focus();
    }, 360);
  };

  const closeModal = () => {
    if (!enquiryModal) return;
    enquiryModal.classList.remove("is-open");
    enquiryModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("hirola-modal-open");
    modalTrigger?.focus();
    autoModalTimer = setTimeout(() => openModal(), 40000);
  };

  const popupTriggers = [
    "[data-modal-trigger]",
    'a[href="#contact"]',
    'a[href="#hirola-enquiry-form"]',
    "a.ui-button",
    "a.estate-link-arrow",
    "a.hirola-contact-cta",
    ".hirola-service-card a",
    "a.arch-button-circle-lottie",
    "a.arch-circle-button"
  ].join(",");

  document.querySelectorAll(popupTriggers).forEach((link) => {
    if (link.hasAttribute("data-contact-nav")) {
      link.addEventListener("click", () => clearTimeout(autoModalTimer));
      return;
    }
    if (link.tagName === "A") {
      link.removeAttribute("href");
      link.setAttribute("role", "button");
      link.setAttribute("tabindex", "0");
    }
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openModal(link, link.dataset.service || "");
    });
    link.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openModal(link, link.dataset.service || "");
    });
  });

  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => setSelectedService(link.dataset.service));
  });

  enquiryModal?.querySelectorAll("[data-modal-close]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && enquiryModal?.classList.contains("is-open")) closeModal();
  });

  autoModalTimer = setTimeout(() => {
    if (!modalHasOpened) openModal();
  }, 3000);

  const section = document.querySelector(".hirola-reveal");
  if (!section) return;
  const originalVideoSection = document.querySelector(".arch-circle-home-design");
  if (originalVideoSection) originalVideoSection.replaceWith(section);
  const video = section.querySelector(".hirola-reveal-video");
  const control = section.querySelector(".hirola-reveal-control");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let videoStarted = false;
  let ticking = false;

  const update = () => {
    const rect = section.getBoundingClientRect();
    const distance = Math.max(1, section.offsetHeight - innerHeight);
    const raw = Math.min(1, Math.max(0, -rect.top / distance));
    const progress = raw < .12 ? 0 : raw > .72 ? 1 : (raw - .12) / .6;
    // Keep the panels closed while the video still shows the same poster.
    section.style.setProperty("--reveal-progress", videoStarted ? progress.toFixed(4) : "0");
    if (progress > 0 && !reducedMotion && video.paused) video.play().catch(() => {});
    if (progress === 0 && !video.paused) video.pause();
    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  video.addEventListener("playing", () => {
    videoStarted = true;
    requestUpdate();
  }, { once: true });
  addEventListener("scroll", requestUpdate, { passive: true });
  addEventListener("resize", requestUpdate);
  control?.addEventListener("click", () => {
    if (video.paused) {
      video.play();
      control.textContent = "Ⅱ";
      control.setAttribute("aria-label", "Pause video");
    } else {
      video.pause();
      control.textContent = "▶";
      control.setAttribute("aria-label", "Play video");
    }
  });
  update();
})();

// Page each strip by the number of cards visible at this breakpoint.
document.querySelectorAll(".gallery-controls [data-step]").forEach((button) => {
  const strip = document.getElementById(button.getAttribute("aria-controls"));
  if (!strip || strip.children.length < 2) return;

  button.addEventListener("click", () => {
    const [first, second] = strip.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const columns = Number(getComputedStyle(strip).getPropertyValue("--columns"));
    const pages = Math.ceil(strip.children.length / columns);
    const pageWidth = step * columns;
    const current = Math.round(strip.scrollLeft / pageWidth);
    const next = (current + Number(button.dataset.step) + pages) % pages;
    const wrap = Math.abs(next - current) > 1;
    strip.scrollTo({ left: next * pageWidth, behavior: wrap ? "instant" : "auto" });
  });
});

// Rotate visible testimonials, leaving the gallery manual.
(() => {
  const reviews = document.getElementById("client-reviews");
  if (!reviews || reviews.children.length < 2) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let timer;

  const navigation = document.querySelector(".review-dots");
  const cards = Array.from(reviews.children);
  const dots = cards.map((card, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Show testimonial from " + card.querySelector("figcaption span").firstChild.textContent);
    dot.setAttribute("aria-controls", reviews.id);
    dot.addEventListener("click", () => {
      show(index);
      schedule();
    });
    navigation.append(dot);
    return dot;
  });

  function currentIndex() {
    return Math.round(reviews.scrollLeft / (cards[1].offsetLeft - cards[0].offsetLeft));
  }

  function show(index) {
    reviews.scrollTo({
      left: cards[index].offsetLeft - cards[0].offsetLeft,
      behavior: Math.abs(index - currentIndex()) > 1 ? "instant" : "auto"
    });
  }

  function updateDots() {
    const active = currentIndex();
    dots.forEach((dot, index) => dot.setAttribute("aria-current", String(index === active)));
  }
  reviews.addEventListener("scroll", updateDots);
  updateDots();

  function advance() {
    show((currentIndex() + 1) % cards.length);
  }

  function schedule() {
    clearInterval(timer);
    if (visible && !document.hidden && !motion.matches && !reviews.matches(":hover, :focus-within")) {
      timer = setInterval(advance, 3000);
    }
  }

  motion.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  for (const event of ["mouseenter", "mouseleave", "focus", "blur"]) {
    reviews.addEventListener(event, schedule);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(reviews);
})();
