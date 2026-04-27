const preloader = document.querySelector("[data-preloader]");
if (preloader) {
  document.body.classList.add("is-preloading");
  setTimeout(() => {
    preloader.classList.add("is-hidden");
    document.body.classList.remove("is-preloading");
    setTimeout(() => preloader.remove(), 450);
  }, 1350);
}

const heroVideo = document.querySelector(".hero-bg-video");
if (heroVideo) {
  const tryPlayHero = () => {
    heroVideo.play().catch(() => {});
  };
  heroVideo.addEventListener("loadeddata", tryPlayHero);
  heroVideo.addEventListener("canplay", tryPlayHero);
  tryPlayHero();
  window.addEventListener("pageshow", () => {
    if (heroVideo.paused) tryPlayHero();
  });
}

const optimizeMediaLoading = () => {
  document.querySelectorAll("img").forEach((img) => {
    const isCritical =
      img.closest(".site-preloader") ||
      img.closest(".navbar") ||
      img.closest(".page-hero-bg") ||
      img.closest(".hero-bg-media") ||
      img.closest(".blog-feature-media");

    if (isCritical) {
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
      return;
    }

    if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
    if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
    if (!img.hasAttribute("fetchpriority")) img.setAttribute("fetchpriority", "low");
  });

  document.querySelectorAll("iframe").forEach((iframe) => {
    if (!iframe.hasAttribute("loading")) iframe.setAttribute("loading", "lazy");
  });

  document.querySelectorAll("video").forEach((video) => {
    if (!video.classList.contains("hero-bg-video")) {
      video.setAttribute("preload", "metadata");
      return;
    }

    if (window.matchMedia("(max-width: 768px)").matches) {
      video.setAttribute("preload", "metadata");
    }
  });
};

optimizeMediaLoading();

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");
const mobileToggle = document.querySelector(".mobile-toggle");
const links = document.querySelectorAll(".nav-links a");

const closeMobileMenu = () => {
  if (!mobileToggle || !navLinks) return;
  navLinks.classList.remove("open");
  mobileToggle.classList.remove("is-open");
  mobileToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
};

const openMobileMenu = () => {
  if (!mobileToggle || !navLinks) return;
  navLinks.classList.add("open");
  mobileToggle.classList.add("is-open");
  mobileToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("nav-open");
};

const toggleMobileMenu = () => {
  if (!mobileToggle || !navLinks) return;
  if (navLinks.classList.contains("open")) closeMobileMenu();
  else openMobileMenu();
};

window.addEventListener("scroll", () => {
  if (!navbar) return;
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

if (mobileToggle && navLinks) {
  mobileToggle.setAttribute("role", "button");
  mobileToggle.setAttribute("tabindex", "0");
  mobileToggle.setAttribute("aria-label", "Toggle navigation menu");
  mobileToggle.setAttribute("aria-expanded", "false");
  mobileToggle.setAttribute("aria-controls", "site-navigation");
  navLinks.setAttribute("id", "site-navigation");

  mobileToggle.addEventListener("click", toggleMobileMenu);
  mobileToggle.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleMobileMenu();
    }
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) closeMobileMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (window.innerWidth > 768) return;
    const target = event.target;
    if (!target.closest(".nav-wrap")) closeMobileMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMobileMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileMenu();
  });
}

const headerOffset = () => (navbar?.offsetHeight || 78) + 10;

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const hash = this.getAttribute("href");
    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      const targetTop = target.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: targetTop - headerOffset(),
        behavior: "smooth",
      });
      closeMobileMenu();
    }
  });
});

window.addEventListener("load", () => {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      const targetTop = target.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: targetTop - headerOffset(), behavior: "auto" });
    }
  }
});

const activePath = window.location.pathname.split("/").pop() || "index.html";
links.forEach((link) => {
  const href = link.getAttribute("href");
  if (href === activePath) link.classList.add("active");
});

const journeyConfigs = [
  {
    paths: ["index.html", "about.html", "blog.html"],
    step: 1,
    title: "Start here",
    text: "Learn how Stackly works, then review the service lines that match your delivery bottleneck before opening a scope conversation.",
    primary: { href: "services.html", label: "Next: Review Services" },
    secondary: { href: "contact.html#contact-form", label: "Talk to Stackly" },
  },
  {
    paths: [
      "services.html",
      "service-details-development.html",
      "service-details-modernization.html",
      "service-details-devops.html",
      "service-details-design.html",
      "service-details-data.html",
      "service-details-support.html",
    ],
    step: 2,
    title: "Choose the right service mix",
    text: "Compare service options, confirm where the delivery risk lives, and send a short brief so we can recommend the right engagement shape.",
    primary: { href: "contact.html#contact-form", label: "Next: Start a Scope Thread" },
    secondary: { href: "pricing.html", label: "See Plans" },
  },
  {
    paths: ["pricing.html"],
    step: 2,
    title: "Validate budget, then confirm scope",
    text: "Use pricing to narrow the engagement model, then contact us with timeline, stack, and goals for a practical next step.",
    primary: { href: "contact.html#contact-form", label: "Next: Contact Sales" },
    secondary: { href: "services.html", label: "Review Services" },
  },
  {
    paths: ["contact.html"],
    step: 3,
    title: "Final step: send your brief",
    text: "Share your goals, timeline, and constraints. We respond within one business day with a concrete next step.",
    primary: { href: "#contact-form", label: "Go to Contact Form" },
    secondary: { href: "services.html", label: "Back to Services" },
  },
];

const enhanceConversionJourney = () => {
  const config = journeyConfigs.find((entry) => entry.paths.includes(activePath));
  if (!config) return;

  const heroSection =
    document.querySelector(".hero") || document.querySelector(".page-hero");
  if (!heroSection || document.querySelector(".conversion-strip")) return;

  const steps = [
    { num: "01", label: "Landing" },
    { num: "02", label: "Services" },
    { num: "03", label: "Contact" },
  ];

  const strip = document.createElement("section");
  strip.className = "conversion-strip";
  strip.innerHTML = `
    <div class="container">
      <div class="conversion-panel glass reveal show">
        <div class="conversion-copy">
          <span class="conversion-kicker">Conversion path</span>
          <h2>${config.title}</h2>
          <p>${config.text}</p>
        </div>
        <ol class="conversion-steps" aria-label="Website journey">
          ${steps
            .map((step, index) => {
              const stepNo = index + 1;
              const stateClass =
                stepNo < config.step
                  ? "is-complete"
                  : stepNo === config.step
                    ? "is-active"
                    : "";
              return `
                <li class="conversion-step ${stateClass}">
                  <span class="conversion-step-num">${step.num}</span>
                  <span class="conversion-step-label">${step.label}</span>
                </li>
              `;
            })
            .join("")}
        </ol>
        <div class="hero-actions conversion-actions">
          <a class="btn btn-primary btn-cta-strong" href="${config.primary.href}">${config.primary.label}</a>
          <a class="btn btn-outline" href="${config.secondary.href}">${config.secondary.label}</a>
        </div>
      </div>
    </div>
  `;

  heroSection.insertAdjacentElement("afterend", strip);
};

const enhancePrimaryCtas = () => {
  const selectors = [
    ".hero .btn-primary",
    ".page-hero .btn-primary",
    ".about-cta .btn-primary",
    ".pricing-cta-panel .btn-primary",
    ".services-cta-panel .btn-primary",
    ".contact-form-submit",
  ];

  selectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((button) => {
      button.classList.add("btn-cta-strong");
    });
  });
};

const enhanceFooter = () => {
  const footer = document.querySelector("footer");
  if (!footer) return;

  const container = footer.querySelector(".container");
  const copyright = footer.querySelector(".copyright");
  const socialFallbacks = {
    Instagram: "https://www.instagram.com/",
    Twitter: "https://x.com/",
    LinkedIn: "https://www.linkedin.com/",
    Facebook: "https://www.facebook.com/",
  };

  footer.querySelectorAll(".social-link").forEach((link) => {
    const label = link.getAttribute("aria-label");
    if (link.getAttribute("href") === "404.html" && socialFallbacks[label]) {
      link.setAttribute("href", socialFallbacks[label]);
    }
  });

  if (container && !footer.querySelector(".footer-meta")) {
    const meta = document.createElement("div");
    meta.className = "footer-meta";
    meta.innerHTML = `
      <div class="footer-meta-contact">
        <a href="mailto:info@stackly.com">info@stackly.com</a>
        <span aria-hidden="true">•</span>
        <a href="tel:+919876543210">+91-9876543210</a>
      </div>
      <div class="footer-legal" aria-label="Legal links">
        <a href="privacy.html">Privacy Policy</a>
        <a href="terms.html">Terms &amp; Conditions</a>
      </div>
    `;

    if (copyright) container.insertBefore(meta, copyright);
    else container.appendChild(meta);
  }

  if (copyright) {
    copyright.innerHTML = `&copy; ${new Date().getFullYear()} Stackly IT Solutions. All rights reserved.`;
  }
};

enhanceConversionJourney();
enhancePrimaryCtas();
enhanceFooter();

const counters = document.querySelectorAll("[data-counter]");
if (counters.length) {
  const runCounter = (el) => {
    const max = Number(el.dataset.counter);
    const suffix = el.dataset.suffix || "";
    let n = 0;
    const step = Math.ceil(max / 80);
    const timer = setInterval(() => {
      n += step;
      if (n >= max) {
        n = max;
        clearInterval(timer);
      }
      el.textContent = `${n.toLocaleString()}${suffix}`;
    }, 20);
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

const testimonialItems = document.querySelectorAll(
  ".testimonial-wrap:not(.is-grid) .testimonial"
);
let testimonialIndex = 0;
if (testimonialItems.length) {
  testimonialItems[0].classList.add("active");
  setInterval(() => {
    testimonialItems[testimonialIndex].classList.remove("active");
    testimonialIndex = (testimonialIndex + 1) % testimonialItems.length;
    testimonialItems[testimonialIndex].classList.add("active");
  }, 4500);
}

const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

const getToastContainer = () => {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  return container;
};

const showToast = (message, type = "success") => {
  const container = getToastContainer();
  const toast = document.createElement("div");
  toast.className = `toast-message toast-message--${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add("toast-message--hide");
    window.setTimeout(() => toast.remove(), 300);
  }, 3600);
};

const forms = document.querySelectorAll("[data-validate-form]");
forms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    let valid = true;
    let firstInvalidField = null;

    form.querySelectorAll("[data-required]").forEach((field) => {
      const wrap = field.closest(".contact-field, .field-wrap") || field.parentElement;
      const errorEl = wrap?.querySelector(".error");
      let fieldValid = true;
      let msg = "";
      const value = field.value ? field.value.trim() : "";

      if (field.type === "checkbox") {
        if (!field.checked) {
          fieldValid = false;
          msg = field.dataset.requiredMsg || "This field is required.";
        }
      } else if (field.type === "radio") {
        const group = form.querySelectorAll(
          `input[type="radio"][name="${field.name}"]`
        );
        if (field !== group[0]) return;
        const checked = form.querySelector(
          `input[type="radio"][name="${field.name}"]:checked`
        );
        if (!checked) {
          fieldValid = false;
          msg = field.dataset.requiredMsg || "Please make a selection.";
        }
      } else if (!value) {
        fieldValid = false;
        msg = field.dataset.requiredMsg || "This field is required.";
      } else if (field.type === "email") {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        if (!emailOk) {
          fieldValid = false;
          msg = field.dataset.requiredMsg || "Please enter a valid email.";
        }
      } else if (field.dataset.minlength) {
        const minLength = Number(field.dataset.minlength);
        if (value.length < minLength) {
          fieldValid = false;
          msg = field.dataset.minlengthMsg || `Minimum ${minLength} characters required.`;
        }
      }

      if (fieldValid && field.dataset.match) {
        const other = form.querySelector(field.dataset.match);
        if (!other || value !== other.value.trim()) {
          fieldValid = false;
          msg = field.dataset.matchMsg || "Values do not match.";
        }
      }

      field.setAttribute("aria-invalid", !fieldValid);
      field.classList.toggle("input-invalid", !fieldValid);

      if (!fieldValid) {
        valid = false;
        if (!firstInvalidField) firstInvalidField = field;
        if (errorEl) errorEl.textContent = msg;
      } else if (errorEl) {
        errorEl.textContent = "";
      }
    });

    if (!valid) {
      e.preventDefault();
      if (firstInvalidField && typeof firstInvalidField.focus === "function") {
        firstInvalidField.focus();
      }
    }
  });
});

const loginForm = document.querySelector("#loginForm");
if (loginForm) {
  const getLoginStatusEl = () => {
    let statusEl = loginForm.querySelector(".auth-form-status");
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.className = "auth-form-status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      const submitBtn = loginForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.insertAdjacentElement("afterend", statusEl);
      else loginForm.appendChild(statusEl);
    }
    return statusEl;
  };

  const showLoginStatus = (message, state) => {
    const statusEl = getLoginStatusEl();
    statusEl.textContent = message;
    statusEl.style.marginTop = "12px";
    statusEl.style.fontSize = "0.95rem";
    statusEl.style.color = state === "success" ? "#34d399" : "#fda4af";
  };

  loginForm.addEventListener("submit", (e) => {
    if (e.defaultPrevented) {
      showLoginStatus(
        "Login failed. Please correct the highlighted fields.",
        "error"
      );
      return;
    }

    e.preventDefault();
    const role = loginForm.querySelector('input[name="role"]:checked')?.value;
    showLoginStatus("Login successful. Redirecting...", "success");
    setTimeout(() => {
      if (role === "admin") window.location.href = "admin-dashboard.html";
      else window.location.href = "customer-dashboard.html";
    }, 2000);
  });
}

const registerForm = document.querySelector("#registerForm");
if (registerForm) {
  const getRegisterStatusEl = () => {
    let statusEl = registerForm.querySelector(".auth-form-status");
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.className = "auth-form-status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      const submitBtn = registerForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.insertAdjacentElement("afterend", statusEl);
      else registerForm.appendChild(statusEl);
    }
    return statusEl;
  };

  const showRegisterStatus = (message, state) => {
    const statusEl = getRegisterStatusEl();
    statusEl.textContent = message;
    statusEl.style.marginTop = "12px";
    statusEl.style.fontSize = "0.95rem";
    statusEl.style.color =
      state === "success" ? "#34d399" : "#fda4af";
  };

  registerForm.addEventListener("submit", (e) => {
    if (e.defaultPrevented) {
      showRegisterStatus(
        "Registration failed. Please correct the highlighted fields.",
        "error"
      );
      return;
    }

    e.preventDefault();
    const role =
      registerForm.querySelector('input[name="registerRole"]:checked')?.value ||
      "customer";
    showRegisterStatus(
      "Registration successful. Redirecting...",
      "success"
    );
    setTimeout(() => {
      if (role === "admin") window.location.href = "admin-dashboard.html";
      else window.location.href = "customer-dashboard.html";
    }, 2000);
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const getContactStatusEl = () => {
    let statusEl = contactForm.querySelector(".contact-form-status");
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.className = "contact-form-status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.insertAdjacentElement("afterend", statusEl);
      else contactForm.appendChild(statusEl);
    }
    return statusEl;
  };

  const showContactStatus = (message, state) => {
    const statusEl = getContactStatusEl();
    statusEl.textContent = message;
    statusEl.style.marginTop = "12px";
    statusEl.style.fontSize = "0.95rem";
    statusEl.style.color = state === "success" ? "#34d399" : "#fda4af";
    if (state === "success") showToast(message, "success");
  };

  contactForm.addEventListener("submit", (e) => {
    if (e.defaultPrevented) {
      showContactStatus(
        "Request failed. Please correct the highlighted fields.",
        "error"
      );
      return;
    }

    e.preventDefault();
    showContactStatus("Request sent successfully. We'll be in touch within one business day.", "success");
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;
    }
    setTimeout(() => {
      contactForm.reset();
      if (submitBtn) {
        submitBtn.textContent = "Send request";
        submitBtn.disabled = false;
      }
    }, 2000);
  });
}

const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
  let newsletterStatusTimer;

  const getNewsletterStatusEl = () => {
    let statusEl = newsletterForm.querySelector(".newsletter-form-status");
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.className = "newsletter-form-status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      newsletterForm.insertAdjacentElement("afterbegin", statusEl);
    }
    return statusEl;
  };

  const showNewsletterStatus = (message, state) => {
    const statusEl = getNewsletterStatusEl();
    if (newsletterStatusTimer) {
      clearTimeout(newsletterStatusTimer);
      newsletterStatusTimer = undefined;
    }

    statusEl.style.display = "block";
    statusEl.textContent = message;
    statusEl.style.marginTop = "12px";
    statusEl.style.fontSize = "0.95rem";
    statusEl.style.color = state === "success" ? "#34d399" : "#fda4af";
    if (state === "success") showToast(message, "success");

    if (state === "success") {
      newsletterStatusTimer = setTimeout(() => {
        statusEl.textContent = "";
        statusEl.style.display = "none";
      }, 2000);
    }
  };

  newsletterForm.addEventListener("submit", (e) => {
    if (e.defaultPrevented) {
      showNewsletterStatus(
        "Subscription failed. Please enter a valid email.",
        "error"
      );
      return;
    }

    e.preventDefault();
    showNewsletterStatus("Subscription successful. Thank you!", "success");
    newsletterForm.reset();
  });
}

const reduceMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll("[data-tech-marquee] .tech-track").forEach((track) => {
  if (track.dataset.cloned === "true") return;
  if (!reduceMotionMq.matches) {
    const items = Array.from(track.children);
    items.forEach((item) => track.appendChild(item.cloneNode(true)));
  }
  track.dataset.cloned = "true";
});

document.querySelectorAll("[data-faq] .faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest("[data-faq]");
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

// Initialize AOS (Animate On Scroll)
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    mirror: false,
    offset: 100,
    delay: 0
  });
}
