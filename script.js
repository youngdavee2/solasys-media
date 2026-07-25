// ============ DATA ============
const services = [
  { name: "Video Production", desc: "Concept-to-delivery filmmaking for brand films, internal comms and campaigns.", icon: "camera" },
  { name: "Photography", desc: "Corporate, editorial and product photography shot for print and digital.", icon: "aperture" },
  { name: "Live Streaming", desc: "Multi-camera broadcast for conferences, launches and ceremonies.", icon: "signal" },
  { name: "TV Commercials", desc: "Broadcast-ready commercials built for national and regional airtime.", icon: "tv" },
  { name: "Documentary Production", desc: "Long-form storytelling for institutions, NGOs and development partners.", icon: "film" },
  { name: "Event Coverage", desc: "Full-day coverage across photo, video and highlight-reel delivery.", icon: "calendar" },
  { name: "Motion Graphics", desc: "Animated explainers, titles and data visualisation for screen and social.", icon: "layers" },
  { name: "Graphic Design", desc: "Print and digital design systems built to match brand guidelines.", icon: "pen" },
  { name: "Branding", desc: "Identity systems — from naming and logo to full brand guideline decks.", icon: "badge" },
  { name: "Social Media Management", desc: "Content calendars, community management and platform-native creative.", icon: "share" },
  { name: "Drone Services", desc: "Licensed aerial cinematography for sites, events and real estate.", icon: "drone" },
  { name: "Media Consultancy", desc: "Strategic guidance on communications, crisis media and channel planning.", icon: "compass" }
];

const icons = {
  camera: '<circle cx="12" cy="13" r="3.2"/><path d="M4 8h3l1.4-2h7.2L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/>',
  aperture: '<circle cx="12" cy="12" r="9"/><path d="m14.31 8 5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16 3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/>',
  signal: '<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4"/>',
  tv: '<rect x="2" y="7" width="20" height="13" rx="2"/><path d="m17 2-5 5-5-5"/>',
  film: '<rect x="2" y="3" width="20" height="18" rx="1"/><path d="M7 3v18M17 3v18M2 8h5M2 16h5M17 8h5M17 16h5"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
  pen: '<path d="M12 19 21 10a2.83 2.83 0 1 0-4-4L8 15v4h4Z"/><path d="m17.5 7.5 2 2"/>',
  badge: '<path d="M12 2 3 6v6c0 5 4 8.5 9 10 5-1.5 9-5 9-10V6l-9-4Z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-3.9M8.6 13.5l6.8 3.9"/>',
  drone: '<circle cx="12" cy="12" r="2.5"/><path d="M4 4h4v4M20 4h-4v4M4 20h4v-4M20 20h-4v-4M6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15 9-2 6-6 2 2-6 6-2Z"/>'
};

const portfolioItems = [
  { title: "Federal Infrastructure Launch", cat: "government", catLabel: "Government", tint: ["#3a1568","#1f0a3a"] },
  { title: "NovaBank Brand Film", cat: "corporate", catLabel: "Corporate", tint: ["#4B1F8C","#20073F"] },
  { title: "Lagos Founders Summit", cat: "events", catLabel: "Events", tint: ["#5b2aa8","#2b0a4e"] },
  { title: "Aduke — \"Golden Hour\"", cat: "music", catLabel: "Music Video", tint: ["#8A5CF6","#3a1568"] },
  { title: "Voices of the Delta", cat: "documentaries", catLabel: "Documentary", tint: ["#20073F","#0B0A0D"] },
  { title: "Prestige Motors — TVC", cat: "commercials", catLabel: "Commercial", tint: ["#C9A227","#3a1568"] },
  { title: "State Housing Programme", cat: "government", catLabel: "Government", tint: ["#4B1F8C","#0B0A0D"] },
  { title: "Bloom Retail Campaign", cat: "corporate", catLabel: "Corporate", tint: ["#6c2bd9","#20073F"] },
  { title: "Founders Gala 2025", cat: "events", catLabel: "Events", tint: ["#8A5CF6","#20073F"] },
  { title: "Kelu — \"Homecoming\"", cat: "music", catLabel: "Music Video", tint: ["#3a1568","#0B0A0D"] },
  { title: "Executive Portrait Series", cat: "photography", catLabel: "Photography", tint: ["#C9A227","#20073F"] },
  { title: "Clean Water Initiative", cat: "documentaries", catLabel: "Documentary", tint: ["#4B1F8C","#2b0a4e"] }
];

const clientNames = ["NovaBank", "Prestige Motors", "Bloom Retail", "Delta Foundation", "Lagos Chamber", "Kelu Group"];

const marqueeWords = ["Film Production", "Photography", "Live Streaming", "Branding", "Motion Graphics", "Drone Services", "Documentary", "TV Commercials"];

const testimonials = [
  { quote: "SOLASYS MEDIA gave our launch film a cinematic quality we didn't think was possible on our timeline.", who: "Marketing Director, NovaBank" },
  { quote: "From script to final cut, the process was structured, fast, and genuinely creative.", who: "Communications Lead, State Housing Programme" },
  { quote: "Our commercial ran nationally and the production quality matched anything we'd seen from international agencies.", who: "Brand Manager, Prestige Motors" }
];

const blogPosts = [
  { tag: "Production Tips", title: "Five things to prepare before your first shoot day", excerpt: "A pre-production checklist we hand every new client — from shot lists to location permits.", date: "Jul 14, 2026" },
  { tag: "Behind the Scenes", title: "Inside our aerial coverage of the State Housing launch", excerpt: "How our drone team planned airspace clearance and shot list around a live public event.", date: "Jun 30, 2026" },
  { tag: "Company News", title: "SOLASYS MEDIA opens applications for its 2026 production internship", excerpt: "We're bringing on emerging Nigerian filmmakers for a six-month paid placement.", date: "Jun 18, 2026" }
];

// ============ RENDER ============
function renderServices() {
  const grid = document.getElementById("svcGrid");
  grid.innerHTML = services.map(s => `
    <div class="svc-card reveal">
      <div class="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[s.icon]}</svg></div>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
    </div>
  `).join("");
}

function renderPortfolio() {
  const grid = document.getElementById("pfGrid");
  grid.innerHTML = portfolioItems.map(p => `
    <div class="pf-item reveal" data-category="${p.cat}">
      <div class="pf-thumb" style="--tint1:${p.tint[0]}; --tint2:${p.tint[1]};">
        <div class="pf-info">
          <div class="pf-cat">${p.catLabel}</div>
          <div class="pf-title">${p.title}</div>
        </div>
      </div>
      <div class="pf-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7Z"/></svg></div>
    </div>
  `).join("");
}

function renderClients() {
  const doubled = [...clientNames, ...clientNames];
  document.getElementById("logoRow").innerHTML = doubled.map(c => `<div class="logo-chip">${c}</div>`).join("");
}

function renderMarquee() {
  const doubled = [...marqueeWords, ...marqueeWords];
  document.getElementById("marqueeTrack").innerHTML = doubled.map(w => `<span>${w}</span>`).join("");
}

function renderTestimonials() {
  const wrap = document.getElementById("testiWrap");
  const dotsWrap = document.getElementById("testiDots");
  const slidesHtml = testimonials.map((t, i) => `
    <div class="testi-slide ${i === 0 ? "active" : ""}" data-index="${i}">
      <q>&ldquo;${t.quote}&rdquo;</q>
      <div class="testi-who">${t.who}</div>
    </div>
  `).join("");
  wrap.insertAdjacentHTML("afterbegin", slidesHtml);
  dotsWrap.innerHTML = testimonials.map((_, i) => `<button class="tdot ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="Testimonial ${i + 1}"></button>`).join("");

  let current = 0;
  const slides = wrap.querySelectorAll(".testi-slide");
  const dots = dotsWrap.querySelectorAll(".tdot");
  function show(i) {
    slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
    dots.forEach((d, idx) => d.classList.toggle("active", idx === i));
    current = i;
  }
  dots.forEach(d => d.addEventListener("click", () => show(parseInt(d.dataset.index))));
  setInterval(() => show((current + 1) % testimonials.length), 6000);
}

function renderBlog() {
  document.getElementById("blogGrid").innerHTML = blogPosts.map(b => `
    <div class="blog-card reveal">
      <div class="blog-tag">${b.tag}</div>
      <h3>${b.title}</h3>
      <p>${b.excerpt}</p>
      <div class="blog-meta"><span>${b.date}</span><span>Read more →</span></div>
    </div>
  `).join("");
}

// ============ PRELOADER ============
function setupPreloader() {
  const preloader = document.getElementById("preloader");
  const countEl = document.getElementById("preloaderCount");
  if (!preloader) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { preloader.classList.add("hide"); return; }
  document.body.style.overflow = "hidden";
  const sequence = ["3", "2", "1"];
  let i = 0;
  const tick = setInterval(() => {
    i++;
    if (i < sequence.length) {
      countEl.textContent = sequence[i];
    } else {
      clearInterval(tick);
      preloader.classList.add("hide");
      document.body.style.overflow = "";
    }
  }, 520);
}

// ============ CUSTOM CURSOR ============
function setupCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const spotlight = document.getElementById("spotlight");
  if (!dot || !ring) return;
  if (window.matchMedia("(hover:none)").matches) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
    if (spotlight) {
      spotlight.style.setProperty("--sx", mouseX + "px");
      spotlight.style.setProperty("--sy", mouseY + "px");
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll("a, button, .filter-btn, .pf-item").forEach(el => {
    el.addEventListener("mouseenter", () => ring.classList.add("hovering"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hovering"));
  });
}

// ============ MAGNETIC BUTTONS ============
function setupMagnetic() {
  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${relX * 0.25}px, ${relY * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => { btn.style.transform = "translate(0,0)"; });
  });
}

// ============ PORTFOLIO TILT ============
function setupTilt() {
  document.querySelectorAll(".pf-item").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${py * -8}deg) rotateY(${px * 8}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

// ============ ANIMATED STAT COUNTERS ============
function setupStatCounters() {
  const nums = document.querySelectorAll(".stat-num");
  if (!("IntersectionObserver" in window)) {
    nums.forEach(n => n.textContent = n.dataset.count);
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1400;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });
  nums.forEach(n => observer.observe(n));
}

// ============ STAGGERED REVEAL DELAYS ============
function setupStagger() {
  const groups = ["#svcGrid", "#pfGrid", ".why-list", "#blogGrid", ".stats-grid"];
  groups.forEach(sel => {
    const parent = document.querySelector(sel);
    if (!parent) return;
    Array.from(parent.children).forEach((child, i) => {
      child.style.transitionDelay = `${Math.min(i * 70, 420)}ms`;
    });
  });
}

// ============ NAV ============
function setupNav() {
  const nav = document.getElementById("siteNav");
  const burger = document.getElementById("burgerBtn");
  const links = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });

  burger.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", isOpen);
  });

  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }));
}

// ============ SCROLL LEADER ============
function setupLeader() {
  const ring = document.getElementById("leaderRing");
  const num = document.getElementById("leaderNum");
  const circumference = 169.6;
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    ring.style.strokeDashoffset = circumference * (1 - pct);
    num.textContent = String(Math.round(pct * 100)).padStart(2, "0");
  });
}

// ============ REVEAL ON SCROLL ============
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
}

// ============ PORTFOLIO FILTER ============
function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".pf-item");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      items.forEach(item => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hide", !match);
      });
    });
  });
}

// ============ FORMS ============
function setupForms() {
  const quoteForm = document.getElementById("quoteForm");
  const formNote = document.getElementById("formNote");
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!quoteForm.checkValidity()) {
      quoteForm.reportValidity();
      return;
    }
    // NOTE for developer: wire this up to a real backend / email service (e.g. Formspree, EmailJS, or a server endpoint).
    formNote.classList.add("show");
    quoteForm.reset();
    setTimeout(() => formNote.classList.remove("show"), 6000);
  });

  const nlForm = document.getElementById("nlForm");
  const nlNote = document.getElementById("nlNote");
  nlForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // NOTE for developer: connect to a real mailing list provider (Mailchimp, ConvertKit, etc.)
    nlNote.classList.add("show");
    nlForm.reset();
    setTimeout(() => nlNote.classList.remove("show"), 5000);
  });
}

// ============ INIT ============
document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderPortfolio();
  renderClients();
  renderMarquee();
  renderTestimonials();
  renderBlog();
  setupNav();
  setupLeader();
  setupFilters();
  setupForms();
  setupStagger();
  setupReveal();
  setupPreloader();
  setupCursor();
  setupMagnetic();
  setupTilt();
  setupStatCounters();
  document.getElementById("year").textContent = new Date().getFullYear();
});