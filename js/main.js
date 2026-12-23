/* ============================================================
   main.js — Portfólio bilíngue (PT/EN), acessível e otimizado
   ============================================================ */

const ICONS = {
  github: `<svg class="contact-link-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  linkedin: `<svg class="contact-link-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"/></svg>`,
  instagram: `<svg class="contact-link-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.13 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.13-1.38 5.86 5.86 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84ZM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4Zm6.4-11.84a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44Z"/></svg>`
};

/* ── HELPERS DE SEGURANÇA E I18N ────────────────────────── */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeUrl(raw) {
  if (!raw || typeof raw !== "string") return "";
  const url = raw.trim();
  if (
    url.startsWith("https://") ||
    url.startsWith("http://") ||
    url.startsWith("mailto:") ||
    url.startsWith("./") ||
    url.startsWith("#")
  ) {
    return url;
  }
  return "";
}

function getByPath(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

/* ── CICLO DE COR (throttle no CSS para manter 60fps suaves) ── */
const ColorCycle = (() => {
  let hue = 262;
  const root = document.documentElement;
  const CYCLE_MS = 140000;
  let lastCssUpdate = 0;

  function tick(t) {
    if (!document.hidden) {
      hue = (262 + (t / CYCLE_MS) * 360) % 360;
      if (t - lastCssUpdate > 600) {
        root.style.setProperty("--hue", hue.toFixed(1));
        lastCssUpdate = t;
      }
    }
    requestAnimationFrame(tick);
  }

  root.style.setProperty("--hue", hue);
  if (!reduceMotion) requestAnimationFrame(tick);

  return { getHue: () => hue };
})();

/* ── STARFIELD (com HiDPI e pausa quando aba fica oculta) ── */
(function initStarfield() {
  const canvas = document.getElementById("stars");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let stars = [];
  let bursts = [];
  let w = 0, h = 0, lastW = 0, lastH = 0;
  let mx = 0, my = 0, targetMx = 0, targetMy = 0;

  function resize(force = false) {
    const newW = window.innerWidth;
    const newH = window.innerHeight;
    // Evita recriar todas as estrelas quando a barra de URL retrai no mobile
    if (!force && newW === lastW && Math.abs(newH - lastH) < 80) return;

    w = lastW = newW;
    h = lastH = newH;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const density = Math.min(150, Math.floor((w * h) / 9500));
    stars = Array.from({ length: density }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.1 + 0.35,
      baseAlpha: Math.random() * 0.5 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.012 + 0.004,
      depth: Math.random() * 0.8 + 0.2,
      accent: Math.random() > 0.8
    }));

    if (reduceMotion) drawStatic();
  }

  function drawStar(s, offX, offY, twinkle, hue) {
    ctx.globalAlpha = s.baseAlpha * twinkle;
    ctx.fillStyle = s.accent ? `hsl(${hue}, 80%, 75%)` : `hsl(${hue}, 14%, 92%)`;
    ctx.beginPath();
    ctx.arc(s.x + offX, s.y + offY, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawStatic() {
    const hue = ColorCycle.getHue();
    ctx.clearRect(0, 0, w, h);
    stars.forEach(s => drawStar(s, 0, 0, 1, hue));
    ctx.globalAlpha = 1;
  }

  function tick(t) {
    if (!document.hidden) {
      mx += (targetMx - mx) * 0.06;
      my += (targetMy - my) * 0.06;
      const hue = ColorCycle.getHue();

      ctx.clearRect(0, 0, w, h);
      stars.forEach(s => {
        const twinkle = Math.sin(t * s.speed + s.phase) * 0.32 + 0.68;
        drawStar(s, mx * s.depth * 20, my * s.depth * 20, twinkle, hue);
      });

      bursts.forEach(b => {
        ctx.globalAlpha = b.life;
        ctx.strokeStyle = `hsl(${b.accent ? hue : hue + 48}, 82%, 74%)`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x - b.vx * 6, b.y - b.vy * 6);
        ctx.stroke();
        b.x += b.vx;
        b.y += b.vy;
        b.life -= 0.022;
      });
      bursts = bursts.filter(b => b.life > 0);
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(tick);
  }

  function setPointer(clientX, clientY) {
    targetMx = (clientX / Math.max(w, 1)) * 2 - 1;
    targetMy = (clientY / Math.max(h, 1)) * 2 - 1;
    document.documentElement.style.setProperty("--mx", `${(clientX / Math.max(w, 1)) * 100}%`);
    document.documentElement.style.setProperty("--my", `${(clientY / Math.max(h, 1)) * 100}%`);
  }

  resize(true);
  window.addEventListener("resize", () => resize(false));

  if (reduceMotion) {
    window.addEventListener("pointermove", e => setPointer(e.clientX, e.clientY));
  } else {
    window.addEventListener("pointermove", e => setPointer(e.clientX, e.clientY));
    window.addEventListener("pointerleave", () => { targetMx = 0; targetMy = 0; });
    window.addEventListener("pointerdown", e => {
      for (let i = 0; i < 5; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.4 + 0.8;
        bursts.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          accent: Math.random() > 0.55
        });
      }
    });
    requestAnimationFrame(tick);
  }
})();

/* ── GALAXY CORE (HiDPI + pausa quando fora da viewport) ── */
(function initGalaxyCore() {
  const canvas = document.getElementById("galaxy-core");
  if (!canvas || !canvas.parentElement) return;
  const ctx = canvas.getContext("2d");

  let w = 1, h = 1, cx = 0, cy = 0;
  let particles = [];
  let ripples = [];
  let inView = true;
  let rafId = null;
  const pointer = { x: -9999, y: -9999, active: false };

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cx = w / 2;
    cy = h / 2;

    const coreR = Math.min(w, h) * 0.44;
    const count = Math.min(240, Math.max(90, Math.floor((w * h) / 1600)));

    particles = Array.from({ length: count }, () => {
      const r = Math.pow(Math.random(), 0.62) * coreR + 8;
      return {
        baseR: r,
        angle: Math.random() * Math.PI * 2,
        speed: 0.002 + ((coreR - r) / Math.max(coreR, 1)) * 0.0032,
        size: Math.random() * 1.45 + 0.45,
        alpha: Math.random() * 0.5 + 0.4,
        offset: 0,
        accent: Math.random() > 0.52
      };
    });

    if (reduceMotion) draw();
  }

  function particlePos(p) {
    const r = p.baseR + p.offset;
    return {
      x: cx + Math.cos(p.angle) * r,
      y: cy + Math.sin(p.angle) * r * 0.56
    };
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const hue = ColorCycle.getHue();

    const coreRadius = Math.min(w, h) * 0.14;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius);
    grad.addColorStop(0, `hsla(${hue}, 90%, 78%, 0.55)`);
    grad.addColorStop(1, `hsla(${hue}, 90%, 78%, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
    ctx.fill();

    particles.forEach(p => {
      if (!reduceMotion) {
        p.angle += p.speed;
        p.offset *= 0.94;
      }

      if (pointer.active && !reduceMotion) {
        const pos = particlePos(p);
        const dist = Math.hypot(pos.x - pointer.x, pos.y - pointer.y);
        if (dist < 100) p.offset += (1 - dist / 100) * 1.5;
      }

      const pos = particlePos(p);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.accent ? `hsl(${hue}, 82%, 75%)` : `hsl(${hue + 52}, 75%, 73%)`;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ripples.forEach(rp => {
      ctx.globalAlpha = rp.life;
      ctx.strokeStyle = `hsl(${hue}, 85%, 75%)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.stroke();
      rp.radius += 2.6;
      rp.life -= 0.02;
    });
    ripples = ripples.filter(rp => rp.life > 0);
    ctx.globalAlpha = 1;
  }

  function loop() {
    if (!inView || reduceMotion) {
      rafId = null;
      return;
    }
    if (!document.hidden) draw();
    rafId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (rafId === null && inView && !reduceMotion) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function setPointer(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  }

  resize();

  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(canvas.parentElement);
  } else {
    window.addEventListener("resize", resize);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      inView = entries[0]?.isIntersecting ?? true;
      if (inView) startLoop();
    }, { threshold: 0.02 }).observe(canvas.parentElement);
  }

  canvas.addEventListener("pointermove", setPointer);
  canvas.addEventListener("pointerleave", () => { pointer.active = false; });
  canvas.addEventListener("pointerdown", e => {
    setPointer(e);
    if (reduceMotion) return;
    ripples.push({ x: pointer.x, y: pointer.y, radius: 4, life: 1 });
    particles.forEach(p => {
      const pos = particlePos(p);
      const dist = Math.hypot(pos.x - pointer.x, pos.y - pointer.y);
      if (dist < 140) p.offset += (140 - dist) * 0.32;
    });
  });

  if (reduceMotion) draw();
  else startLoop();
})();

/* ── ESTADO DA APLICAÇÃO ────────────────────────────────── */
let portfolioData = null;
let currentLang = detectInitialLang();
let revealObserver = null;

function detectInitialLang() {
  try {
    const saved = localStorage.getItem("portfolio-lang");
    if (saved === "pt" || saved === "en") return saved;
  } catch (_) {}
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "pt";
}

function saveLang(lang) {
  try {
    localStorage.setItem("portfolio-lang", lang);
  } catch (_) {}
}

/* ── MOBILE MENU ────────────────────────────────────────── */
function initMobileMenu() {
  const btn = document.getElementById("nav-menu");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  const setOpen = (isOpen) => {
    menu.classList.toggle("open", isOpen);
    menu.setAttribute("aria-hidden", String(!isOpen));
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.textContent = isOpen ? "✕" : "☰";
    if (portfolioData) {
      const ui = portfolioData.locales[currentLang].ui;
      btn.setAttribute("aria-label", isOpen ? ui.nav.menuClose : ui.nav.menuOpen);
    }
  };

  btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.querySelectorAll(".mobile-link").forEach(link => {
    link.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") setOpen(false);
  });
  document.addEventListener("click", e => {
    if (menu.classList.contains("open") && !menu.contains(e.target) && !btn.contains(e.target)) {
      setOpen(false);
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setOpen(false);
  });
}

/* ── RENDERIZAÇÃO ───────────────────────────────────────── */
function renderSectionHeading(elId, titleObj) {
  const el = document.getElementById(elId);
  if (!el || !titleObj) return;
  if (titleObj.accentFirst) {
    el.innerHTML = `<em>${escapeHtml(titleObj.accent)}</em> ${escapeHtml(titleObj.text)}`;
  } else {
    el.innerHTML = `${escapeHtml(titleObj.text)} <em>${escapeHtml(titleObj.accent)}</em>`;
  }
}

function applyUiTranslations(ui) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const val = getByPath(ui, el.dataset.i18n);
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const val = getByPath(ui, el.dataset.i18nPlaceholder);
    if (typeof val === "string") el.placeholder = val;
  });

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.setAttribute(
      "aria-label",
      currentLang === "pt" ? "Switch language to English" : "Mudar idioma para Português"
    );
    langBtn.querySelectorAll(".lang-opt").forEach(opt => {
      opt.classList.toggle("active", opt.dataset.lang === currentLang);
    });
  }

  renderSectionHeading("projects-title", ui.sections.projectsTitle);
  renderSectionHeading("skills-title", ui.sections.skillsTitle);
  renderSectionHeading("exp-title", ui.sections.expTitle);
  renderSectionHeading("contact-title", ui.sections.contactTitle);

  const skillsCount = document.getElementById("skills-count");
  if (skillsCount) skillsCount.textContent = ui.sections.skillsCount;

  const softTitle = document.getElementById("soft-skills-title");
  if (softTitle) softTitle.textContent = ui.sections.softSkillsTitle;

  const expCount = document.getElementById("exp-count");
  if (expCount) expCount.textContent = ui.sections.expCount;

  const contactCount = document.getElementById("contact-count");
  if (contactCount) contactCount.textContent = ui.sections.contactCount;

  const formHint = document.getElementById("form-hint");
  if (formHint) {
    const hasEndpoint = Boolean(safeUrl(portfolioData.formEndpoint));
    formHint.textContent = hasEndpoint ? ui.form.hintEndpoint : ui.form.hintMailto;
  }

  const closeBtn = document.getElementById("modal-close");
  if (closeBtn) closeBtn.setAttribute("aria-label", ui.modal.close);

  const menuBtn = document.getElementById("nav-menu");
  if (menuBtn) {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-label", open ? ui.nav.menuClose : ui.nav.menuOpen);
  }
}

function renderPortfolio(animateOnLoad = false) {
  if (!portfolioData) return;
  const loc = portfolioData.locales[currentLang];
  const ui = loc.ui;

  document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
  document.getElementById("page-title").textContent = loc.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", loc.meta.description);

  const navLogo = document.getElementById("nav-name");
  if (navLogo) {
    navLogo.innerHTML = `${escapeHtml(portfolioData.firstName)} <span>${escapeHtml(portfolioData.lastName)}</span>`;
  }

  applyUiTranslations(ui);

  /* HERO */
  const statusEl = document.getElementById("hero-status");
  if (statusEl) statusEl.textContent = loc.status;

  const labelEl = document.getElementById("hero-label");
  if (labelEl) labelEl.textContent = loc.label;

  const nameEl = document.getElementById("hero-name");
  if (nameEl) {
    nameEl.innerHTML = `${escapeHtml(portfolioData.firstName)}<br><em>${escapeHtml(portfolioData.lastName)}</em>`;
  }

  const bioEl = document.getElementById("hero-bio");
  if (bioEl) bioEl.textContent = loc.bio;

  const cvBtn = document.getElementById("hero-cta-cv");
  const cvUrl = safeUrl(portfolioData.cvUrl);
  if (cvBtn) {
    if (cvUrl) {
      cvBtn.href = cvUrl;
      cvBtn.textContent = ui.hero.ctaCv;
      cvBtn.setAttribute("download", "");
      cvBtn.setAttribute("target", "_blank");
      cvBtn.setAttribute("rel", "noopener noreferrer");
    } else {
      cvBtn.href = "#contato";
      cvBtn.textContent = ui.hero.ctaContact;
      cvBtn.removeAttribute("download");
      cvBtn.removeAttribute("target");
      cvBtn.removeAttribute("rel");
    }
  }

  /* STATS */
  const statsEl = document.getElementById("hero-stats");
  if (statsEl && Array.isArray(loc.stats)) {
    statsEl.innerHTML = loc.stats.map(s => `
      <div class="stat-item">
        <div class="stat-num" data-raw="${escapeHtml(s.value)}">${escapeHtml(s.value)}</div>
        <div class="stat-label">${escapeHtml(s.label)}</div>
      </div>
    `).join("");
    if (animateOnLoad && !reduceMotion) animateStats();
  }

  /* PROJECTS */
  const projectsGrid = document.getElementById("projects-grid");
  const projectsCount = document.getElementById("projects-count");
  if (projectsCount && Array.isArray(loc.projects)) {
    projectsCount.textContent = `${String(loc.projects.length).padStart(2, "0")} ${ui.projects.countSuffix}`;
  }
  if (projectsGrid && Array.isArray(loc.projects)) {
    projectsGrid.innerHTML = loc.projects.map((p, i) => {
      const num = String(i + 1).padStart(2, "0");
      const repoUrl = safeUrl(p.url);
      const demoUrl = safeUrl(p.demo);
      const tagsHtml = (p.tags || []).map(t => `<span class="proj-tag">${escapeHtml(t)}</span>`).join("");
      const badgeHtml = p.badge ? `<span class="proj-badge">${escapeHtml(p.badge)}</span>` : "";

      return `
        <article class="project-card fade-up" style="transition-delay:${Math.min(i * 60, 240)}ms">
          <div>
            <div class="proj-top">
              <span class="proj-num">PROJ_${num}</span>
              ${badgeHtml}
            </div>
            <h3 class="proj-title">${escapeHtml(p.title)}</h3>
            <p class="proj-desc">${escapeHtml(p.description)}</p>
          </div>
          <div class="proj-footer">
            <div class="proj-tags">${tagsHtml}</div>
            <div class="proj-actions">
              <button type="button" class="proj-details-btn" data-project-index="${i}">
                ${escapeHtml(ui.modal.details)}
              </button>
              <div class="proj-links">
                ${demoUrl ? `<a class="proj-link proj-link--demo" href="${escapeHtml(demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.modal.demo)} ↗</a>` : ""}
                ${repoUrl ? `<a class="proj-link" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(ui.modal.repo)}: ${escapeHtml(p.title)}">GitHub ↗</a>` : ""}
              </div>
            </div>
          </div>
        </article>`;
    }).join("");

    projectsGrid.querySelectorAll("[data-project-index]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.projectIndex);
        openProjectModal(idx);
      });
    });
  }

  /* SKILLS */
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid && Array.isArray(loc.skills)) {
    skillsGrid.innerHTML = loc.skills.map((group, gi) => `
      <div class="skill-group fade-up" style="transition-delay:${Math.min(gi * 60, 180)}ms">
        <h3 class="skill-group-title">${escapeHtml(group.group)}</h3>
        <ul class="skill-list">
          ${(group.items || []).map(item => {
            const cls = item.kind === "main"
              ? "skill-tag skill-tag--main"
              : item.kind === "learning"
                ? "skill-tag skill-tag--learning"
                : "skill-tag";
            return `
              <li class="skill-item">
                <span>${escapeHtml(item.name)}</span>
                <span class="${cls}">${escapeHtml(item.level)}</span>
              </li>`;
          }).join("")}
        </ul>
      </div>
    `).join("");
  }

  /* SOFT SKILLS */
  const softGrid = document.getElementById("soft-skills-grid");
  if (softGrid && Array.isArray(loc.softSkills)) {
    softGrid.innerHTML = loc.softSkills
      .map(s => `<span class="soft-skill-chip">${escapeHtml(s)}</span>`)
      .join("");
  }

  /* EXPERIENCE */
  const expList = document.getElementById("experience-list");
  if (expList && Array.isArray(loc.experience)) {
    expList.innerHTML = loc.experience.map((exp, i) => `
      <article class="exp-item fade-up" style="transition-delay:${Math.min(i * 60, 180)}ms">
        <div class="exp-period">${escapeHtml(exp.period)}</div>
        <div>
          <h3 class="exp-title">${escapeHtml(exp.title)}</h3>
          <p class="exp-org">${escapeHtml(exp.org)}</p>
          <p class="exp-desc">${escapeHtml(exp.description)}</p>
        </div>
      </article>
    `).join("");
  }

  /* CONTACT */
  const taglineEl = document.getElementById("contact-tagline");
  if (taglineEl && loc.contact?.tagline) {
    taglineEl.innerHTML = `${escapeHtml(loc.contact.tagline.text)} <em>${escapeHtml(loc.contact.tagline.accent)}</em>`;
  }

  const subEl = document.getElementById("contact-sub");
  if (subEl) subEl.textContent = loc.contact?.sub || "";

  const emailText = document.getElementById("contact-email-text");
  const mailtoLink = document.getElementById("mailto-link");
  if (portfolioData.email) {
    if (emailText) emailText.textContent = portfolioData.email;
    if (mailtoLink) mailtoLink.href = `mailto:${portfolioData.email}`;
  }

  const linksEl = document.getElementById("contact-links");
  if (linksEl && portfolioData.social) {
    const items = [];
    if (safeUrl(portfolioData.social.github)) {
      items.push({
        icon: ICONS.github,
        label: "GitHub",
        value: portfolioData.social.github.replace(/^https?:\/\/(www\.)?github\.com\//, ""),
        href: portfolioData.social.github
      });
    }
    if (safeUrl(portfolioData.social.linkedin)) {
      items.push({
        icon: ICONS.linkedin,
        label: "LinkedIn",
        value: portfolioData.social.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, ""),
        href: portfolioData.social.linkedin
      });
    }
    if (safeUrl(portfolioData.social.instagram)) {
      items.push({
        icon: ICONS.instagram,
        label: "Instagram",
        value: portfolioData.social.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@"),
        href: portfolioData.social.instagram
      });
    }

    linksEl.innerHTML = items.map(item => `
      <a class="contact-link" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer">
        <span class="contact-link-left">
          ${item.icon}
          <span class="contact-link-label">${escapeHtml(item.label)}</span>
          <span class="contact-link-value">${escapeHtml(item.value)}</span>
        </span>
        <span class="contact-link-arrow" aria-hidden="true">↗</span>
      </a>
    `).join("");
  }

  /* FOOTER */
  const footerCopy = document.getElementById("footer-copy");
  if (footerCopy) {
    footerCopy.textContent = `© ${new Date().getFullYear()} ${portfolioData.name}`;
  }
  const footerMeta = document.getElementById("footer-meta");
  if (footerMeta && ui.footer?.note) {
    footerMeta.textContent = ui.footer.note;
  }

  /* REVEALS: na troca de idioma mostra instantaneamente o conteúdo novo */
  if (animateOnLoad) {
    observeReveals();
  } else {
    document.querySelectorAll(".fade-up").forEach(el => el.classList.add("visible"));
  }
}

/* ── MODAL DE PROJETO ───────────────────────────────────── */
function initProjectModal() {
  const dialog = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!dialog) return;

  closeBtn?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => {
    if (e.target === dialog) dialog.close();
  });
}

function openProjectModal(index) {
  if (!portfolioData) return;
  const dialog = document.getElementById("project-modal");
  const loc = portfolioData.locales[currentLang];
  const project = loc.projects[index];
  const ui = loc.ui.modal;
  if (!dialog || !project) return;

  document.getElementById("modal-eyebrow").textContent =
    `PROJ_${String(index + 1).padStart(2, "0")}${project.badge ? ` · ${project.badge}` : ""}`;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-desc").textContent = project.details || project.description;
  document.getElementById("modal-highlights-title").textContent = ui.highlights;

  const hWrap = document.getElementById("modal-highlights-wrap");
  const hList = document.getElementById("modal-highlights");
  if (Array.isArray(project.highlights) && project.highlights.length) {
    hWrap.hidden = false;
    hList.innerHTML = project.highlights.map(item => `<li>${escapeHtml(item)}</li>`).join("");
  } else {
    hWrap.hidden = true;
    hList.innerHTML = "";
  }

  document.getElementById("modal-tags").innerHTML = (project.tags || [])
    .map(t => `<span class="proj-tag">${escapeHtml(t)}</span>`)
    .join("");

  const links = [];
  const repoUrl = safeUrl(project.url);
  const demoUrl = safeUrl(project.demo);
  if (repoUrl) {
    links.push(`<a class="btn-primary" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.repo)} ↗</a>`);
  }
  if (demoUrl) {
    links.push(`<a class="btn-ghost" href="${escapeHtml(demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.demo)} ↗</a>`);
  }
  document.getElementById("modal-links").innerHTML = links.join("");

  dialog.showModal();
}

/* ── COPIAR EMAIL ───────────────────────────────────────── */
function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const status = document.getElementById("copy-status");
  if (!btn || !status) return;

  btn.addEventListener("click", async () => {
    const email = portfolioData?.email || document.getElementById("contact-email-text")?.textContent?.trim();
    const ui = portfolioData?.locales[currentLang]?.ui.contact;
    if (!email) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      status.className = "copy-status";
      status.textContent = ui?.copiedBtn || "Email copiado!";
      setTimeout(() => { status.textContent = ""; }, 2600);
    } catch (_) {
      status.className = "copy-status error";
      status.textContent = ui?.copyError || "Não foi possível copiar automaticamente.";
    }
  });
}

/* ── FORMULÁRIO DE CONTATO (Formspree/Web3Forms ou mailto) ── */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");
  const submitBtn = document.getElementById("cf-submit");
  if (!form || !note || !submitBtn) return;

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const ui = portfolioData?.locales[currentLang]?.ui.form;
    const endpoint = safeUrl(portfolioData?.formEndpoint);
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (endpoint && endpoint.startsWith("https://")) {
      submitBtn.disabled = true;
      note.className = "form-note";
      note.textContent = ui?.sending || "Enviando...";

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ name, email, subject, message })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        note.className = "form-note success";
        note.textContent = ui?.sent || "Mensagem enviada com sucesso!";
        form.reset();
      } catch (_) {
        note.className = "form-note error";
        note.textContent = ui?.error || "Erro ao enviar. Use o email direto ao lado.";
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    const toMail = portfolioData?.email;
    if (!toMail) {
      note.className = "form-note error";
      note.textContent = ui?.error || "Email não configurado.";
      return;
    }

    const body = `${name} (${email})\n\n${message}`;
    window.location.href =
      `mailto:${encodeURIComponent(toMail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.className = "form-note success";
    note.textContent = ui?.mailtoNote || "Abrindo seu cliente de email com a mensagem pronta...";
  });
}

/* ── SCROLL REVEALS & STATS ─────────────────────────────── */
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();

  const targets = document.querySelectorAll(".fade-up");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("visible"));
    return;
  }

  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  targets.forEach(el => revealObserver.observe(el));
}

function animateStats() {
  document.querySelectorAll(".stat-num").forEach((numEl, idx) => {
    const raw = (numEl.dataset.raw || numEl.textContent || "").trim();
    const match = raw.match(/\d+/);
    if (!match) return;

    const target = Number(match[0]);
    const prefix = raw.slice(0, match.index);
    const suffix = raw.slice(match.index + match[0].length);
    const padLen = match[0].startsWith("0") ? match[0].length : 0;
    const delay = idx * 90;
    const dur = 550;
    let start = null;

    const step = ts => {
      if (!start) start = ts;
      const elapsed = ts - start;
      if (elapsed < delay) { requestAnimationFrame(step); return; }
      const p = Math.min((elapsed - delay) / dur, 1);
      const val = String(Math.round(target * p)).padStart(padLen, "0");
      numEl.textContent = `${prefix}${val}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  });
}

/* ── INIT ───────────────────────────────────────────────── */
function initLangToggle() {
  const btn = document.getElementById("lang-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    if (!portfolioData) return;
    currentLang = currentLang === "pt" ? "en" : "pt";
    saveLang(currentLang);
    renderPortfolio(false);
  });
}

async function init() {
  initMobileMenu();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initLangToggle();
  observeReveals();

  try {
    const res = await fetch("./data/user.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    portfolioData = await res.json();
    renderPortfolio(true);
  } catch (err) {
    console.error("Erro ao carregar data/user.json:", err);
    const warn = document.getElementById("load-warning");
    if (warn) warn.hidden = false;
  }
}

init();
