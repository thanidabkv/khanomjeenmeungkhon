// Restaurant Info page: the shared bits of script.js this page needs (no sound, map walk or curry builder here).
document.documentElement.classList.remove("no-js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ---------- Open / closed badge (Thailand time, open daily 08:00–15:30) ----------
const OPEN_MIN = 8 * 60;
const CLOSE_MIN = 15 * 60 + 30;

function updateOpenStatus() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === "hour").value);
  const minute = Number(parts.find((p) => p.type === "minute").value);
  const now = hour * 60 + minute;
  const isOpen = now >= OPEN_MIN && now < CLOSE_MIN;
  for (const el of $$("#open-status, #open-status-2")) {
    el.textContent = isOpen ? "Open now · เปิดอยู่" : "Closed · ปิดแล้ว";
    el.classList.toggle("is-open", isOpen);
  }
}
updateOpenStatus();
setInterval(updateOpenStatus, 60 * 1000);

// ---------- Scroll progress bar ----------
const bar = $("#progress-bar");
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Map peek: hover on desktop, tap on touch ----------
const peeks = $$(".peek");
const canHover = window.matchMedia("(hover: hover)").matches;
function closePeeks(except) {
  for (const p of peeks) {
    if (p === except) continue;
    p.classList.remove("is-open");
    $(".peek__hit", p).setAttribute("aria-expanded", "false");
  }
}
for (const peek of peeks) {
  const hit = $(".peek__hit", peek);
  if (!canHover) $(".peek__pill", peek).textContent = "Tap to peek";
  hit.addEventListener("click", () => {
    const open = !peek.classList.contains("is-open");
    closePeeks(peek);
    peek.classList.toggle("is-open", open);
    hit.setAttribute("aria-expanded", String(open));
    // on phones the map scrolls sideways, so bring the card into view
    if (open) $(".peek__card", peek).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest", inline: "nearest" });
  });
}
document.addEventListener("click", (e) => { if (!e.target.closest(".peek")) closePeeks(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePeeks(); });

// ---------- Mobile menu ----------
const nav = $("#top-nav");
const toggle = $("#nav-toggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
$$(".nav__links a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
}));

// ---------- Fade sections in as they scroll into view ----------
const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

$("#year").textContent = new Date().getFullYear();
