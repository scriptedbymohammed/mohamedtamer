(() => {
  const nav = document.querySelector(".site-header nav");
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(section => section instanceof HTMLElement);
  if (sections.length === 0) return;

  let animationFrame = 0;

  function updateActiveLink() {
    animationFrame = 0;
    const marker = window.innerHeight * 0.35;
    let activeSection = sections[0];

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= marker) {
        activeSection = section;
      }
    });

    links.forEach(link => {
      if (link.hash === `#${activeSection.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function scheduleUpdate() {
    if (animationFrame !== 0) return;
    animationFrame = window.requestAnimationFrame(updateActiveLink);
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);
  updateActiveLink();
})();
