/* ============ EDIT YOUR STUFF HERE ============ */
const INTRO_LINE_1 = "Building things that";
const INTRO_LINE_2 = "feel human.";
const NAME_LINE_1  = "Abigail";
const NAME_LINE_2  = "Dev";
const TAGLINE      = "Curious by nature. <b>Developer by choice.</b> Builder by instinct.";

// About Me: the word after "I design and develop ___" decodes into the next one
const SCRAMBLE_PHRASES = ["Mobile Apps", "Websites", "Things", "Webapps", "UI/UX"];
const ABOUT_TEXT = "I've been building websites for two years, and lately I've been learning Android development and cybersecurity.";

// My Expertise cards. icon = code | monitor | phone | shield. chips are small tags, badge is the pill top-right.
const EXPERTISE = [
  { icon: "code",    title: "Software Development", badge: "",
    text: "Writing code and solving problems in a few different languages.",
    chips: ["Python", "Java", "JavaScript", "TypeScript"] },
  { icon: "monitor", title: "Frontend Development", badge: "2 years",
    text: "Building responsive, good-looking interfaces and the little interactions that make a page feel alive.",
    chips: ["HTML", "CSS", "JavaScript"] },
  { icon: "phone",   title: "Android Development", badge: "Learning",
    text: "Studying how to build Android apps. Still early, but it is what I am working on right now.",
    chips: [] },
  { icon: "shield",  title: "Cybersecurity", badge: "Learning",
    text: "Getting started with how systems get attacked, so the things I build are harder to break.",
    chips: [] },
];

// navbar menu links (ref = the id of the section to scroll to)
const MENULINKS = [
  { name: "Home",         ref: "hero" },
  { name: "About Me",     ref: "about" },
  { name: "My Expertise", ref: "expertise" },
  { name: "Contact",      ref: "contact" },
];

// footer social icons: name must be one of mail | linkedin | github | instagram | twitter
// TODO: swap the "#" placeholders for your real links (the mail one is also used by "Let's Talk")
const SOCIAL_LINKS = [
  { name: "mail",      url: "mailto:abigailoyetunji2@gmail.com" },
  { name: "linkedin",  url: "https://www.linkedin.com/in/abigail-oyetunji" },
  { name: "github",    url: "https://github.com/Abigail708" },
  { name: "instagram", url: "https://www.instagram.com/Toxic_Spideyyy/" },
  { name: "twitter",   url: "https://x.com/A_Harlowdev" },
];
/* ============================================== */

const $ = id => document.getElementById(id);
$("n1").textContent = NAME_LINE_1;
$("n2").textContent = NAME_LINE_2;
$("tagline").innerHTML = TAGLINE;

// ---- typewriter ----
function type(el, text, speed) {
  return new Promise(resolve => {
    let i = 0;
    const t = setInterval(() => {
      el.textContent = text.slice(0, ++i);
      if (i >= text.length) { clearInterval(t); resolve(); }
    }, speed);
  });
}

(async () => {
  await new Promise(r => setTimeout(r, 500));
  await type($("line1"), INTRO_LINE_1, 55);
  await new Promise(r => setTimeout(r, 200));
  await type($("line2"), INTRO_LINE_2, 55);
  await new Promise(r => setTimeout(r, 300));
  $("exploreBtn").classList.add("ready");
  await new Promise(r => setTimeout(r, 500));
  $("introAfter").classList.add("ready");
})();

// ---- explore click: curtains sweep, then reveal hero ----
let started = false;
$("exploreBtn").addEventListener("click", () => {
  if (started) return;
  started = true;

  $("intro").classList.add("leaving");

  // timings below are the original ones x ~1.4 (curtain sweep is 2s in the CSS, was 1.4s)
  setTimeout(() => {
    $("cGreen").classList.add("go");
    $("cPurple").classList.add("go");
  }, 350);

  // fully covered by purple around here (covered from ~1.5s to ~1.7s), so swap screens silently
  setTimeout(() => {
    $("intro").style.display = "none";
    $("hero").classList.add("show");
    $("nav").classList.add("show");
    $("about").classList.add("show");
    $("expertise").classList.add("show");
    $("contact").classList.add("show");
    $("footer").classList.add("show");
    document.body.classList.add("open");   // page can scroll now (hero -> footer)
    makeMeteors();
  }, 350 + 1250);

  // curtains are lifting, play hero animations
  setTimeout(() => $("hero").classList.add("reveal"), 350 + 1530);

  setTimeout(() => {
    $("cGreen").remove();
    $("cPurple").remove();
  }, 350 + 2350);
});

// ---- tap-to-morph on touch screens (hover doesn't exist on phones) ----
// (on mouse devices the CSS :hover does the job, so a click must not leave a shape stuck "flipped")
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
document.querySelectorAll(".shape").forEach(s =>
  s.addEventListener("click", () => { if (!canHover.matches) s.classList.toggle("flip"); })
);


// ---- stable hover for the shapes (mouse only) ----
// A shape shrinks / rotates when hovered, which can pull it out from under a
// pointer resting near its edge and make it flicker. So the shape stays "hot"
// while the pointer is inside its box + a few px of padding, whatever it morphs into.
if (canHover.matches) {
  const heroEl = $("hero"), shapes = [...document.querySelectorAll(".shape")];
  const PAD = 8;
  let px = null, py = null;
  const check = () => {
    if (px === null) return;
    shapes.forEach(s => {
      const r = s.getBoundingClientRect();                 // centre is rotation-proof
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const pad = s.classList.contains("hot") ? PAD + 4 : PAD;   // tiny hysteresis on exit
      const inside = Math.abs(px - cx) <= s.offsetWidth / 2 + pad &&
                     Math.abs(py - cy) <= s.offsetHeight / 2 + pad;
      s.classList.toggle("hot", inside);
    });
  };
  heroEl.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    // only while the pointer is on the homepage itself (not over the navbar / open menu)
    if (e.target.closest("#nav")) { px = null; shapes.forEach(s => s.classList.remove("hot")); return; }
    px = e.clientX; py = e.clientY; check();
  });
  heroEl.addEventListener("pointerleave", () => { px = null; shapes.forEach(s => s.classList.remove("hot")); });
  window.addEventListener("scroll", check, { passive: true });
}


/* =========================================================
   NAVBAR: circular menu, link colour slide, cursor ring
   ========================================================= */
const nav = $("nav"), menuBtn = $("menuBtn"), menuEl = $("menu");

$("menuList").innerHTML = MENULINKS
  .map(l => `<li><a class="link" href="#${l.ref}">${l.name}</a></li>`).join("");

// A tiny synthesized click keeps the navigation feedback lightweight and avoids
// adding another audio dependency. It only runs on an intentional nav click.
let navAudioContext = null;
function playNavClick() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    navAudioContext ||= new AudioContextClass();
    if (navAudioContext.state === "suspended") navAudioContext.resume();
    const oscillator = navAudioContext.createOscillator();
    const gain = navAudioContext.createGain();
    const now = navAudioContext.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(720, now);
    oscillator.frequency.exponentialRampToValueAtTime(480, now + 0.035);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    oscillator.connect(gain);
    gain.connect(navAudioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.05);
  } catch (_) { /* Audio is optional; navigation must always work. */ }
}
nav.addEventListener("click", e => {
  if (e.target.closest("a.link, button.link")) playNavClick();
});

function setMenu(open) {
  if (open === nav.classList.contains("menu-open")) return;
  // locking scroll removes the scrollbar; pad by its width so nothing jumps sideways
  const sbw = open ? window.innerWidth - document.documentElement.clientWidth : 0;
  document.body.style.paddingRight = sbw ? sbw + "px" : "";
  nav.style.paddingRight = sbw ? sbw + "px" : "";
  nav.classList.toggle("menu-open", open);
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuEl.setAttribute("aria-hidden", String(!open));
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("menu-open")));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
// any in-page link closes the menu
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener("click", () => setMenu(false))
);

/* ---- cursor: dot + trailing ring that grows (x3) around anything with .link ---- */
const dot = $("cursorDot"), ring = $("cursorRing");
const root = document.documentElement;
let tx = -100, ty = -100, dx = tx, dy = ty, rx = tx, ry = ty, snapped = false, last = performance.now();

function cursorFrame(now) {
  const dt = Math.min(50, now - last) / 16.7; last = now;
  const kd = 1 - Math.pow(1 - 0.5, dt), kr = 1 - Math.pow(1 - 0.18, dt);   // dot ~0.1s, ring ~0.3s behind
  dx += (tx - dx) * kd; dy += (ty - dy) * kd;
  rx += (tx - rx) * kr; ry += (ty - ry) * kr;
  dot.style.translate  = `${dx}px ${dy}px`;
  ring.style.translate = `${rx}px ${ry}px`;
  requestAnimationFrame(cursorFrame);
}
if (canHover.matches) requestAnimationFrame(cursorFrame);

function updateCursorState(target) {
  const zone = target && target.closest && target.closest("[data-cursor-zone]");
  const link = target && target.closest && target.closest(".link");
  root.classList.toggle("cursor-active", !!zone);
  root.classList.toggle("cursor-hover", !!(zone && link));
}
let lastTarget = null;
document.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse" || !canHover.matches) return;
  tx = e.clientX; ty = e.clientY;
  if (!snapped) { dx = rx = tx; dy = ry = ty; snapped = true; }
  lastTarget = e.target;
  updateCursorState(e.target);
});
document.addEventListener("pointerleave", () => { root.classList.remove("cursor-active", "cursor-hover"); });
root.addEventListener("mouseleave", () => { root.classList.remove("cursor-active", "cursor-hover"); });
// page scrolled under a still mouse: re-check what is under the pointer
window.addEventListener("scroll", () => {
  if (!snapped || !canHover.matches) return;
  updateCursorState(document.elementFromPoint(tx, ty));
}, { passive: true });

/* ---- touch / pen: no hover, so the ring pops out where you tap + link colour flashes ---- */
document.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse") return;
  const link = e.target.closest && e.target.closest("[data-cursor-zone] .link");
  if (!link) return;
  const r = document.createElement("div");
  r.className = "tap-ring";
  r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
  r.addEventListener("animationend", () => r.remove());
  document.body.appendChild(r);
  link.classList.add("is-pressed");
  setTimeout(() => link.classList.remove("is-pressed"), 450);
});


/* =========================================================
   FOOTER
   ========================================================= */
const ICONS = {
  mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>',
  twitter: '<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>',
};
$("profiles").innerHTML = SOCIAL_LINKS.map(({ name, url }) => {
  const ext = /^https?:/.test(url) ? ' target="_blank" rel="noreferrer"' : "";
  return `<a class="link" href="${url}"${ext} aria-label="${name}">` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg></a>`;
}).join("");

// The footer CTA now leads to the dedicated contact section.
$("letsTalk").href = "#contact";
$("creditName").textContent = NAME_LINE_1 + " " + NAME_LINE_2;

// No backend is configured in this static portfolio, so the form prepares an
// email in the visitor's default mail app instead of pretending to submit it.
$("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = encodeURIComponent("Portfolio enquiry from " + name);
  const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
  window.location.href = "mailto:hello@example.com?subject=" + subject + "&body=" + body;
});

// meteors: 10 random shooting stars across the width (called once the footer is on screen)
let meteorsMade = false;
function makeMeteors() {
  if (meteorsMade) return; meteorsMade = true;
  const box = $("meteors");
  for (let i = 0; i < 10; i++) {
    const m = document.createElement("span");
    m.className = "meteor";
    m.style.top = "-5px";
    m.style.left = Math.floor(Math.random() * window.innerWidth) + "px";
    m.style.animationDelay = (Math.random() * 1 + 0.2) + "s";
    m.style.animationDuration = Math.floor(Math.random() * 9 + 2) + "s";
    box.appendChild(m);
  }
}

// content slides up + fades in once, the first time it scrolls into view
const reveal = $("footerReveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    if (entries.some(en => en.isIntersecting)) { reveal.classList.add("in"); io.disconnect(); }
  }, { threshold: 0 });
  io.observe(reveal);
} else reveal.classList.add("in");

// heart: each click plays the "glug" a little faster than the last
let heartRate = 0.75, glug = null;
$("heartBtn").addEventListener("click", () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  heartRate += 0.1;
  if (!glug) { glug = new Audio("sounds/glug-a.mp3"); glug.volume = 0.5; glug.preservesPitch = false; }
  glug.playbackRate = Math.min(heartRate, 4);
  glug.currentTime = 0;
  glug.play().catch(() => {});
});



/* =========================================================
   ABOUT ME + MY EXPERTISE
   ========================================================= */
$("aboutText").textContent = ABOUT_TEXT;

const EXP_ICONS = {
  code:    '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',
  phone:   '<rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line>',
  shield:  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
};
$("expGrid").innerHTML = EXPERTISE.map((c, i) => `
  <article class="exp-card reveal-up" style="--d:${(i % 2) * 0.12}s">
    <div class="exp-head">
      <div class="exp-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${EXP_ICONS[c.icon] || ""}</svg></div>
      ${c.badge ? `<span class="exp-badge">${c.badge}</span>` : ""}
    </div>
    <h3>${c.title}</h3>
    <p>${c.text}</p>
    ${c.chips.length ? `<ul class="chips">${c.chips.map(t => `<li class="chip">${t}</li>`).join("")}</ul>` : ""}
  </article>`).join("");

// fade-up when scrolled into view (once)
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealables = document.querySelectorAll(".reveal-up");
if ("IntersectionObserver" in window) {
  const rio = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); }
  }), { threshold: 0.15 });
  revealables.forEach(el => rio.observe(el));
} else revealables.forEach(el => el.classList.add("in"));

/* ---- text scramble (the yasio.dev effect): each character slot flips through random glyphs
        for a moment, then lands on the next phrase's character. Fixed-width cells => no layout shift ---- */
(function () {
  const el = $("scramble"), sr = $("scrambleSr");
  const PHRASES = SCRAMBLE_PHRASES;
  const GLYPHS = "_><*?[{/≈√λ∂©Δæ▒░$ƒ∫¨˙|";
  const N = Math.max(...PHRASES.map(p => p.length));
  const pad = p => { const l = Math.floor((N - p.length) / 2); return " ".repeat(l) + p + " ".repeat(N - p.length - l); };
  const rnd = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  // proportional font: lock the width to the widest word so the sentence never shifts
  function lockWidth() {
    const m = document.createElement("span");
    m.className = "scramble"; m.style.cssText = "position:absolute;visibility:hidden;width:auto";
    el.parentNode.appendChild(m);
    let w = 0; PHRASES.forEach(p => { m.textContent = p; w = Math.max(w, m.getBoundingClientRect().width); });
    m.remove(); if (w > 0) el.style.width = Math.ceil(w + 6) + "px";
  }
  lockWidth();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(lockWidth);
  window.addEventListener("resize", lockWidth);
  sr.textContent = "I design and develop " + PHRASES.join(", ") + ".";

  let idx = 0, cur = " ".repeat(N), running = false, timer = 0, inView = false;
  function scrambleTo(next) {
    return new Promise(resolve => {
      const q = [];
      for (let i = 0; i < N; i++) {
        const start = Math.floor(Math.random() * 40), end = start + Math.floor(Math.random() * 40);
        q.push({ from: cur[i], to: next[i], start, end, ch: "" });
      }
      let frame = 0, last = performance.now(), acc = 0;
      (function tick(now) {
        acc += now - last; last = now;
        while (acc >= 1000 / 60) { acc -= 1000 / 60; frame++; }
        let out = "", done = 0;
        for (const c of q) {
          if (frame >= c.end) { done++; out += c.to; }
          else if (frame >= c.start) {
            if (!c.ch || Math.random() < 0.28) c.ch = c.to === " " && c.from === " " ? " " : rnd();
            out += c.ch;
          } else out += c.from;
        }
        el.textContent = out;
        if (done === N) { cur = next; resolve(); } else requestAnimationFrame(tick);
      })(last);
    });
  }
  async function loop() {
    if (running) return; running = true;
    while (inView && !document.hidden && !reduceMotion.matches) {
      await scrambleTo(pad(PHRASES[idx]));
      idx = (idx + 1) % PHRASES.length;
      await new Promise(r => timer = setTimeout(r, 1900));
    }
    running = false;
  }
  if (reduceMotion.matches) el.textContent = pad(PHRASES[0]);
  else el.textContent = " ".repeat(N);
  const kick = () => { if (inView) lockWidth(); if (inView && !reduceMotion.matches) loop(); };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(e => { inView = e[0].isIntersecting; kick(); }, { threshold: 0.35 }).observe($("about"));
  } else { inView = true; kick(); }
  document.addEventListener("visibilitychange", kick);
})();


/* =========================================================
   CURSOR CIRCLE  (mitolu.dev): one circle that trails the mouse and grows over links.
   Navbar + footer keep their own ring (html.cursor-active hides this one there).
   ========================================================= */
(function () {
  const el = $("cursorEffect");
  const GROW = "a[href], button, [role='button'], input, select, textarea, label, summary";
  let ready = false;
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || !canHover.matches) return;
    if (!ready) {                       // first move: appear at the pointer instead of flying in from the corner
      ready = true;
      el.style.transition = "none";
      el.style.translate = `${e.clientX}px ${e.clientY}px`;
      void el.offsetWidth;
      el.style.transition = "";
      root.classList.add("has-cursor");
      return;
    }
    el.style.translate = `${e.clientX}px ${e.clientY}px`;
  }, { passive: true });
  document.addEventListener("pointerover", e => {
    if (e.pointerType !== "mouse") return;
    el.classList.toggle("link-grow", !!(e.target.closest && e.target.closest(GROW)));
  });
  root.addEventListener("mouseleave", () => root.classList.remove("has-cursor"));
  root.addEventListener("mouseenter", () => { if (ready) root.classList.add("has-cursor"); });
})();
