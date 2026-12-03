const header = document.querySelector(".header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const glow = document.querySelector(".glow");
const links = document.querySelectorAll(".nav a, .hero-actions a, .scroll-hint, .text-link, .footer a");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 8);

  const sections = document.querySelectorAll("main section[id]");
  const pos = window.scrollY + 140;
  let current = "";

  sections.forEach((section) => {
    if (pos >= section.offsetTop) current = section.id;
  });

  document.querySelectorAll(".nav a").forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === `#${current}`);
  });
}

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
});

links.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#") || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    nav.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const revealItems = document.querySelectorAll(".section .reveal");
const meters = document.querySelectorAll(".meter");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item, index) => {
    item.style.animationDelay = `${(index % 3) * 0.08}s`;
    revealObserver.observe(item);
  });

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const level = entry.target.dataset.level || "0";
        entry.target.style.setProperty("--level", `${level}%`);
        entry.target.classList.add("filled");
        skillObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  meters.forEach((meter) => skillObserver.observe(meter));
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
  meters.forEach((meter) => {
    meter.style.setProperty("--level", `${meter.dataset.level || 0}%`);
    meter.classList.add("filled");
  });
}

window.addEventListener("pointermove", (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

window.addEventListener(
  "pointerleave",
  () => {
    glow.style.opacity = "0";
  }
);

window.addEventListener("pointerenter", () => {
  glow.style.opacity = "0.7";
});
