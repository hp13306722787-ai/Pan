const statusElement = document.getElementById("siteStatus");
const rootElement = document.getElementById("siteRoot");

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const colorValue = (entry) => (typeof entry === "string" ? entry : entry?.value);

function hexToRgb(hex) {
  const clean = String(hex || "").replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
  return [0, 2, 4].map((offset) => Number.parseInt(clean.slice(offset, offset + 2), 16));
}

function rgba(hex, alpha) {
  const rgb = hexToRgb(hex);
  return rgb ? `rgba(${rgb.join(", ")}, ${alpha})` : hex;
}

function applyTheme(theme) {
  Object.entries(theme?.colors || {}).forEach(([name, entry]) => {
    if (name.startsWith("_")) return;
    const value = colorValue(entry);
    if (!value) return;
    document.documentElement.style.setProperty(`--${name}`, value);
    const rgb = hexToRgb(value);
    if (rgb) document.documentElement.style.setProperty(`--${name}-rgb`, rgb.join(", "));
  });
}

function renderHeader(content) {
  const links = content.links
    .map((link) => `<a href="#${escapeHtml(link.target)}">${escapeHtml(link.label)}</a>`)
    .join("");

  return `
    <header class="site-header" data-nav-shell>
      <a class="brand-mark" href="#hero" aria-label="${escapeHtml(content.brandAriaLabel)}">
        <span></span>
        <strong data-active-label>${escapeHtml(content.links[0]?.label || "Home")}</strong>
      </a>
      <button class="menu-toggle" type="button" aria-label="${escapeHtml(content.menuOpenLabel)}" aria-expanded="false" data-nav-toggle>
        <span></span><span></span><span></span>
      </button>
      <nav class="section-nav" aria-label="${escapeHtml(content.primaryLabel)}">
        ${links}
        <a class="nav-project-link" href="#${escapeHtml(content.cta.target)}">${escapeHtml(content.cta.label)}</a>
      </nav>
      <a class="header-cta" href="#${escapeHtml(content.cta.target)}">${escapeHtml(content.cta.label)}</a>
    </header>`;
}

function renderHero(content) {
  const actions = content.actions
    .map(
      (action) =>
        `<a class="button ${escapeHtml(action.style)}" href="#${escapeHtml(action.target)}">${escapeHtml(action.label)}</a>`
    )
    .join("");
  return `
    <section class="hero" id="hero" data-section="${escapeHtml(content.sectionLabel)}">
      <canvas class="data-canvas" id="dataCanvas" aria-hidden="true"></canvas>
      <div class="hero-scanline" aria-hidden="true"></div>
      <h1 class="hero-title" aria-label="${escapeHtml(content.title)}">
        <span class="typing-measure" aria-hidden="true">${escapeHtml(content.title)}</span>
        <span class="typing-line" aria-hidden="true"><span id="typeHero"></span></span>
      </h1>
      <div class="hero-stage">
        <div class="hero-copy">
          <p class="hero-role">
            <span class="role-desktop">${escapeHtml(content.role)}</span>
            <span class="role-mobile">${content.mobileRoleLines.lines
              .map((line) => `<span>${escapeHtml(line)}</span>`)
              .join("")}</span>
          </p>
        </div>
        <div class="hero-center" aria-label="${escapeHtml(content.portrait.ariaLabel)}">
          <div class="portrait-glow" aria-hidden="true"></div>
          <img class="hero-portrait" src="${escapeHtml(content.portrait.path)}" alt="${escapeHtml(content.portrait.alt)}" />
        </div>
        <div class="hero-actions">${actions}</div>
      </div>
    </section>`;
}

function renderServices(content) {
  const items = content.items
    .map(
      (item) => `
        <article>
          <span>${escapeHtml(item.number)}</span>
          <div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></div>
        </article>`
    )
    .join("");
  return `
    <section class="services" id="services" data-section="${escapeHtml(content.sectionLabel)}">
      <h2 class="services-title">${escapeHtml(content.title)}</h2>
      <div class="service-list">${items}</div>
    </section>`;
}

function renderWorkPreview(content) {
  const cards = content.items
    .map(
      (item) => `
        <button class="case-card glass-card" type="button" data-project-card="${Number(item.projectIndex)}">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
          <span>${escapeHtml(item.title)}</span>
        </button>`
    )
    .join("");
  const dots = content.items.map((_, index) => `<span class="${index === 0 ? "active" : ""}"></span>`).join("");

  return `
    <section class="case-strip" aria-label="${escapeHtml(content.ariaLabel)}">
      <div class="case-label"><span>${escapeHtml(content.label)}</span><strong>${escapeHtml(content.category)}</strong></div>
      <div class="case-track" id="caseTrack">${cards}</div>
      <div class="case-dots" aria-hidden="true">${dots}</div>
    </section>`;
}

function renderProjectVisual(project, labels) {
  if (project.visualType === "carousel") {
    const slides = project.images
      .map(
        (image) => `
          <figure class="carousel-slide">
            <img src="${escapeHtml(image.path)}" alt="${escapeHtml(image.alt)}" loading="lazy" />
            <figcaption>${escapeHtml(image.caption || project.title)}</figcaption>
          </figure>`
      )
      .join("");
    const thumbs = project.images
      .map(
        (image, index) => `
          <button type="button" class="${index === 0 ? "active" : ""}" aria-label="Show ${escapeHtml(
            image.caption || project.title
          )} image">
            <img src="${escapeHtml(image.path)}" alt="" loading="lazy" />
          </button>`
      )
      .join("");

    return `
      <div class="case-carousel" data-carousel>
        <div class="carousel-viewport">
          <div class="carousel-track">${slides}</div>
          <button class="carousel-button prev" type="button" aria-label="${escapeHtml(labels.previousImage)}">&#8249;</button>
          <button class="carousel-button next" type="button" aria-label="${escapeHtml(labels.nextImage)}">&#8250;</button>
        </div>
        <div class="carousel-thumbs" aria-label="${escapeHtml(labels.imageSelector)}">${thumbs}</div>
      </div>`;
  }

  const images = project.images
    .map(
      (image) =>
        `<img class="${image.large ? "large" : ""}" src="${escapeHtml(image.path)}" alt="${escapeHtml(
          image.alt
        )}" loading="lazy" />`
    )
    .join("");
  return `<div class="project-visual-grid">${images}</div>`;
}

function renderProjectSlide(project, labels) {
  const tags = project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
  const responsibilities = project.responsibilities
    .map((item) => {
      if (typeof item === "string") return `<li>${escapeHtml(item)}</li>`;
      return `<li><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.description)}</span></li>`;
    })
    .join("");
  const metrics = (project.metrics || [])
    .map((metric) => `<div><strong>${escapeHtml(metric.value)}</strong><span>${escapeHtml(metric.label)}</span></div>`)
    .join("");
  const metricsMarkup = metrics ? `<div class="project-metrics">${metrics}</div>` : "";

  return `
    <article class="project-slide">
      <div class="project-feature">
        <div class="case-image-panel">${renderProjectVisual(project, labels)}</div>
        <div class="project-copy">
          <p class="eyebrow">${escapeHtml(project.eyebrow)}</p>
          <h3>${escapeHtml(project.title)}</h3>
          <div class="tag-row">${tags}</div>
          <p>${escapeHtml(project.description)}</p>
          <div class="project-role">
            <p>${escapeHtml(project.roleTitle)}</p>
            <ul>${responsibilities}</ul>
          </div>
          ${metricsMarkup}
        </div>
      </div>
    </article>`;
}

function renderProjects(content) {
  const items = [...content.items].sort(
    (first, second) => (first.order ?? first.index) - (second.order ?? second.index)
  );
  const tabs = items
    .map(
      (project, index) =>
        `<button class="${index === 0 ? "active" : ""}" type="button" data-project-tab="${index}">${escapeHtml(
          project.tabLabel
        )}</button>`
    )
    .join("");
  const slides = items.map((project) => renderProjectSlide(project, content.labels)).join("");
  const cards = items
    .map(
      (project, index) => `
        <button class="project-card-button ${index === 0 ? "active" : ""}" type="button" data-project-card="${index}">
          <span class="project-card-icon">${String(index + 1).padStart(2, "0")}</span>
          <span><strong>${escapeHtml(project.title)}</strong><small>${escapeHtml(project.navSubtitle)}</small></span>
        </button>`
    )
    .join("");

  return `
    <section class="projects" id="projects" data-section="${escapeHtml(content.sectionLabel)}">
      <div class="project-shell">
        <div class="section-heading center project-heading">
          <h2>${escapeHtml(content.title)}</h2>
          <span class="project-heading-mark" aria-hidden="true"></span>
          <p>${escapeHtml(content.subtitle)}</p>
        </div>
        <div class="project-carousel" data-project-carousel>
          <div class="project-carousel-controls">
            <button class="project-nav prev" type="button" aria-label="${escapeHtml(content.labels.previousProject)}">&#8249;</button>
            <div class="project-tabs" aria-label="${escapeHtml(content.labels.projectSelector)}">${tabs}</div>
            <button class="project-nav next" type="button" aria-label="${escapeHtml(content.labels.nextProject)}">&#8250;</button>
          </div>
          <div class="project-carousel-viewport"><div class="project-carousel-track">${slides}</div></div>
          <div class="project-carousel-footer" aria-label="${escapeHtml(content.labels.carouselNavigation)}">
            <div class="project-progress">
              <button class="project-nav prev" type="button" aria-label="${escapeHtml(content.labels.previousProject)}">&#8249;</button>
              <div class="project-progress-center">
                <p><span data-project-current>01</span><span>/</span><span data-project-total>${String(
                  items.length
                ).padStart(2, "0")}</span></p>
                <div class="project-progress-bar" aria-hidden="true"><span data-project-progress></span></div>
              </div>
              <button class="project-nav next" type="button" aria-label="${escapeHtml(content.labels.nextProject)}">&#8250;</button>
            </div>
            <div class="project-card-nav">${cards}</div>
          </div>
        </div>
      </div>
    </section>`;
}

function renderAbout(content) {
  const paragraphs = content.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
  const capabilities = content.capabilities.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const capabilityList = capabilities ? `<ul class="capability-list">${capabilities}</ul>` : "";
  const cta = content.cta
    ? `<div class="about-actions"><a class="button primary" href="#${escapeHtml(content.cta.target)}">${escapeHtml(
        content.cta.label
      )}</a></div>`
    : "";
  return `
    <section class="about" id="about" data-section="${escapeHtml(content.sectionLabel)}">
      <div class="about-layout">
        <div class="about-heading"><h2 class="about-title">${escapeHtml(content.title)}</h2></div>
        <div class="about-copy">${paragraphs}${capabilityList}</div>
        ${cta}
      </div>
    </section>`;
}

function renderContactIcon(name) {
  const icons = {
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92z"></path>',
  };
  if (!icons[name]) return "";
  return `<svg class="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function renderContact(content) {
  const links = content.links
    .map(
      (link) =>
        `<a class="button ${escapeHtml(link.style)}" href="${escapeHtml(link.href)}">${renderContactIcon(
          link.icon
        )}<span>${escapeHtml(link.label)}</span></a>`
    )
    .join("");
  return `
    <footer id="contact" class="contact" data-section="${escapeHtml(content.sectionLabel)}">
      <div class="contact-card">
        <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
        <h2>${escapeHtml(content.title)}</h2>
        <div class="contact-actions">${links}</div>
      </div>
    </footer>`;
}

function renderSite(content) {
  document.documentElement.lang = content.site.language || "en";
  document.title = content.site.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", content.site.description);
  applyTheme(content.theme);

  rootElement.innerHTML = `
    <a class="skip-link" href="#main">${escapeHtml(content.site.skipLink)}</a>
    ${renderHeader(content.navigation)}
    <main id="main">
      ${renderHero(content.hero)}
      ${renderWorkPreview(content.workPreview)}
      ${renderAbout(content.about)}
      ${renderServices(content.services)}
      ${renderProjects(content.projects)}
    </main>
    ${renderContact(content.contact)}`;
}

function initNavigation() {
  const sections = [...document.querySelectorAll("[data-section]")];
  const navLinks = [...document.querySelectorAll(".section-nav a")];
  const navShell = document.querySelector("[data-nav-shell]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const activeLabel = document.querySelector("[data-active-label]");

  function closeMenu() {
    navShell?.classList.remove("menu-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }

  function setActiveSection() {
    const sampleY = window.scrollY + Math.min(window.innerHeight * 0.28, 280);
    let active = sections[0];
    sections.forEach((section) => {
      if (sampleY >= section.offsetTop) active = section;
    });
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${active?.id}`));
    if (activeLabel && active?.dataset.section) activeLabel.textContent = active.dataset.section;
    navShell?.classList.toggle("on-light", active?.id === "services");
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = navShell?.classList.toggle("menu-open") ?? false;
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", (event) => {
    if (navShell?.contains(event.target)) return;
    closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("scroll", setActiveSection, { passive: true });
  window.addEventListener("resize", setActiveSection);
  setActiveSection();
}

function initCanvas(content, reduceMotion) {
  const canvas = document.getElementById("dataCanvas");
  const ctx = canvas?.getContext("2d", { alpha: true });
  if (!canvas || !ctx || reduceMotion) return;
  let width = 0;
  let height = 0;
  let frame = 0;
  let particles = [];
  const purple = colorValue(content.theme.colors["accent-purple"]);
  const pink = colorValue(content.theme.colors.magenta);
  const text = colorValue(content.theme.colors.text);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from({ length: Math.min(70, Math.floor(width / 18)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 0.4 + Math.random() * 1.2,
      size: 1 + Math.random() * 2.5,
      purple: Math.random() > 0.5,
    }));
  }

  function draw() {
    frame += 0.01;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = rgba(text, 0.08);
    for (let x = 0; x < width; x += 84) {
      ctx.beginPath();
      ctx.moveTo(x + Math.sin(frame + x * 0.01) * 10, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    particles.forEach((particle, index) => {
      particle.y += particle.speed;
      particle.x += Math.sin(frame * 2 + index) * 0.16;
      if (particle.y > height + 20) {
        particle.y = -20;
        particle.x = Math.random() * width;
      }
      ctx.fillStyle = rgba(particle.purple ? purple : pink, particle.purple ? 0.42 : 0.38);
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size * 8);
    });
    window.requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function initHeroTilt(reduceMotion) {
  const hero = document.getElementById("hero");
  const center = document.querySelector(".hero-center");
  if (!hero || !center || reduceMotion) return;
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let animationFrame = null;

  function render() {
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    center.style.setProperty("--portrait-tilt-x", `${currentX.toFixed(2)}deg`);
    center.style.setProperty("--portrait-tilt-y", `${currentY.toFixed(2)}deg`);
    if (Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
      animationFrame = window.requestAnimationFrame(render);
    } else {
      animationFrame = null;
    }
  }
  function queue() {
    if (animationFrame === null) animationFrame = window.requestAnimationFrame(render);
  }
  hero.addEventListener("pointermove", (event) => {
    if (window.innerWidth <= 820) return;
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    targetX = Math.max(-4, Math.min(4, y * -7));
    targetY = Math.max(-6, Math.min(6, x * 10));
    queue();
  });
  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    queue();
  });
}

function initReveal(reduceMotion) {
  const items = [
    ...document.querySelectorAll(
      ".hero-copy, .hero-center, .section-heading, .service-list article, .case-card, .project-shell, .about-layout, .contact-card"
    ),
  ];
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("in-view"));
    return;
  }
  items.forEach((item) => item.classList.add("reveal"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -48px" }
  );
  items.forEach((item) => observer.observe(item));
}

function initCaseStrip(reduceMotion) {
  const track = document.getElementById("caseTrack");
  const strip = document.querySelector(".case-strip");
  const dots = [...document.querySelectorAll(".case-dots span")];
  if (!track || !strip) return;
  function updateParallax() {
    if (window.innerWidth <= 820 || reduceMotion) return;
    const amount = (window.innerHeight - strip.getBoundingClientRect().top) * 0.18;
    track.style.transform = `translateX(${Math.max(0, Math.min(160, amount - 100))}px)`;
  }
  track.addEventListener("scroll", () => {
    if (window.innerWidth > 820) return;
    const card = track.querySelector(".case-card");
    if (!card) return;
    const index = Math.round(track.scrollLeft / (card.offsetWidth + 16));
    dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
  });
  window.addEventListener("scroll", updateParallax, { passive: true });
  window.addEventListener("resize", updateParallax);
  updateParallax();
}

function initImageCarousels() {
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const thumbs = [...carousel.querySelectorAll(".carousel-thumbs button")];
    let activeIndex = 0;
    let swipeStartX = null;
    function show(index) {
      activeIndex = (index + slides.length) % slides.length;
      track.style.transform = `translateX(${-activeIndex * 100}%)`;
      thumbs.forEach((thumb, thumbIndex) => {
        const active = thumbIndex === activeIndex;
        thumb.classList.toggle("active", active);
        thumb.setAttribute("aria-current", String(active));
      });
    }
    carousel.addEventListener("click", (event) => {
      if (event.target.closest(".carousel-button.prev")) show(activeIndex - 1);
      if (event.target.closest(".carousel-button.next")) show(activeIndex + 1);
      const thumb = event.target.closest(".carousel-thumbs button");
      if (thumb) show(thumbs.indexOf(thumb));
    });
    carousel.addEventListener("pointerdown", (event) => {
      swipeStartX = event.clientX;
    });
    carousel.addEventListener("pointerup", (event) => {
      if (swipeStartX === null) return;
      const delta = event.clientX - swipeStartX;
      swipeStartX = null;
      if (Math.abs(delta) >= 42) show(activeIndex + (delta < 0 ? 1 : -1));
    });
    carousel.addEventListener("pointercancel", () => {
      swipeStartX = null;
    });
    show(0);
  });
}

function initProjectCarousel(reduceMotion) {
  const carousel = document.querySelector("[data-project-carousel]");
  if (!carousel) return;
  const track = carousel.querySelector(".project-carousel-track");
  const slides = [...carousel.querySelectorAll(".project-slide")];
  const tabs = [...carousel.querySelectorAll("[data-project-tab]")];
  const cards = [...carousel.querySelectorAll(".project-card-button[data-project-card]")];
  const current = carousel.querySelector("[data-project-current]");
  const total = carousel.querySelector("[data-project-total]");
  const progress = carousel.querySelector("[data-project-progress]");
  let activeIndex = 0;
  let swipeStartX = null;

  function show(index) {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(${-activeIndex * 100}%)`;
    current.textContent = String(activeIndex + 1).padStart(2, "0");
    total.textContent = String(slides.length).padStart(2, "0");
    progress.style.width = `${((activeIndex + 1) / slides.length) * 100}%`;
    [...tabs, ...cards].forEach((control) => {
      const controlIndex = Number(control.dataset.projectTab ?? control.dataset.projectCard);
      const active = controlIndex === activeIndex;
      control.classList.toggle("active", active);
      control.setAttribute("aria-current", String(active));
    });
  }

  carousel.querySelectorAll(".project-nav.prev").forEach((button) => {
    button.addEventListener("click", () => show(activeIndex - 1));
  });
  carousel.querySelectorAll(".project-nav.next").forEach((button) => {
    button.addEventListener("click", () => show(activeIndex + 1));
  });
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => show(Number(tab.dataset.projectTab)));
  });
  cards.forEach((card) => {
    card.addEventListener("click", () => show(Number(card.dataset.projectCard)));
  });
  carousel.addEventListener("pointerdown", (event) => {
    if (!event.target.closest("[data-carousel], button, a")) swipeStartX = event.clientX;
  });
  carousel.addEventListener("pointerup", (event) => {
    if (swipeStartX === null) return;
    const delta = event.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(delta) >= 52) show(activeIndex + (delta < 0 ? 1 : -1));
  });
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(activeIndex - 1);
    if (event.key === "ArrowRight") show(activeIndex + 1);
  });
  document.querySelectorAll(".case-card[data-project-card]").forEach((card) => {
    card.addEventListener("click", () => {
      document.getElementById("projects")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      window.setTimeout(() => show(Number(card.dataset.projectCard)), reduceMotion ? 0 : 420);
    });
  });
  show(0);
}

function initInteractions(content) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typeTarget = document.getElementById("typeHero");
  const typewriter = content.hero.typewriter || {};
  if (typeTarget) {
    if (reduceMotion || typewriter.enabled === false) {
      typeTarget.textContent = content.hero.title;
    } else {
      typeTarget.textContent = "";
      let characterIndex = 0;
      window.setTimeout(function typeNextCharacter() {
        characterIndex += 1;
        typeTarget.textContent = content.hero.title.slice(0, characterIndex);
        if (characterIndex < content.hero.title.length) {
          window.setTimeout(typeNextCharacter, Number(typewriter.speed) || 105);
        }
      }, Number(typewriter.startDelay) || 280);
    }
  }
  initNavigation();
  initCanvas(content, reduceMotion);
  initHeroTilt(reduceMotion);
  initReveal(reduceMotion);
  initCaseStrip(reduceMotion);
  initImageCarousels();
  initProjectCarousel(reduceMotion);
}

async function initSite() {
  try {
    const response = await fetch("content.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Content request failed: ${response.status}`);
    const content = await response.json();
    if (statusElement) statusElement.textContent = content.site.loadingText;
    renderSite(content);
    statusElement?.remove();
    initInteractions(content);
  } catch (error) {
    console.error(error);
    if (statusElement) {
      statusElement.classList.add("error");
      statusElement.textContent =
        "The portfolio content could not be loaded. Please open the site through its local preview server.";
    }
  }
}

initSite();
