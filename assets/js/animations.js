(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const revealGroups = [
    ".signals article",
    ".technology-grid > article",
    ".profile-facts > div",
    ".practice-grid > article",
    ".experience-list > article",
    ".contact-links > a"
  ];
  const targets = new Set(document.querySelectorAll(
    ".hero-copy, .hero-aside, .section-label, .section-content > *, .page-head, .filters:not([hidden]), .empty-state"
  ));

  revealGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 90}ms`);
      targets.add(element);
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -24px 0px" });

    targets.forEach(element => {
      element.classList.add("scroll-reveal");
      observer.observe(element);
    });
  } else {
    targets.forEach(element => element.classList.add("is-visible"));
  }
})();
