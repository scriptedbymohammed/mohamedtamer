(() => {
  const ruler = document.querySelector("#lens-ruler");
  if (!(ruler instanceof HTMLElement)) return;

  const sectionDefinitions = [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "practice", label: "Practice" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];
  const sections = sectionDefinitions
    .map(({ id, label }) => ({ element: document.getElementById(id), label }))
    .filter((section) => section.element instanceof HTMLElement);
  // Five minor ticks create six equal steps between major section ticks.
  const minorTicksPerSection = 5;
  const stepsPerSection = minorTicksPerSection + 1;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  const ticks = [];
  const fragment = document.createDocumentFragment();

  if (sections.length === 0) return;

  function getSectionTops() {
    return sections.map(
      ({ element }) => element.getBoundingClientRect().top + window.scrollY,
    );
  }

  function getSectionPosition(scrollY, tops) {
    if (tops.length === 1 || scrollY <= tops[0]) return 0;

    // Use actual section tops so unequal section heights interpolate correctly.
    for (let index = 0; index < tops.length - 1; index += 1) {
      if (scrollY <= tops[index + 1]) {
        const distance = tops[index + 1] - tops[index];
        const fraction = distance > 0 ? (scrollY - tops[index]) / distance : 0;
        return index + fraction;
      }
    }

    return tops.length - 1;
  }

  function getScrollPosition(position, tops) {
    const lowerIndex = Math.min(Math.floor(position), tops.length - 1);
    const upperIndex = Math.min(lowerIndex + 1, tops.length - 1);
    const fraction = position - lowerIndex;
    const target =
      tops[lowerIndex] +
      (tops[upperIndex] - tops[lowerIndex]) * fraction;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    return Math.max(0, Math.min(target, maxScroll));
  }

  const tickCount = (sections.length - 1) * stepsPerSection + 1;

  for (let index = 0; index < tickCount; index += 1) {
    const position = index / stepsPerSection;
    const isMajor = index % stepsPerSection === 0;
    const row = document.createElement("div");
    row.className = "lens-ruler__row";

    const tick = document.createElement("button");
    tick.className = "lens-ruler__tick";
    tick.type = "button";

    if (isMajor) {
      const sectionIndex = Math.round(position);
      const section = sections[sectionIndex];
      tick.setAttribute("aria-label", `Go to ${section.label}`);
      tick.tabIndex = 0;

      const label = document.createElement("span");
      label.className = "lens-ruler__label";
      label.textContent = section.label;
      label.setAttribute("aria-hidden", "true");
      row.append(tick, label);
      ticks.push({ tick, label, position, isMajor });
    } else {
      tick.tabIndex = -1;
      tick.setAttribute("aria-hidden", "true");
      row.append(tick);
      ticks.push({ tick, label: null, position, isMajor });
    }

    tick.addEventListener("click", () => {
      const target = getScrollPosition(position, getSectionTops());
      window.scrollTo({
        top: target,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      });
    });

    fragment.append(row);
  }

  ruler.replaceChildren(fragment);

  function updateTicks() {
    const tops = getSectionTops();
    const position = getSectionPosition(window.scrollY, tops);

    ticks.forEach(({ tick, label, position: tickPosition, isMajor }) => {
      const distance = Math.abs(tickPosition - position);
      const intensity = Math.exp(-(distance * distance) / 0.06);
      const baseWidth = isMajor ? 14 : 8;
      const width = baseWidth + (38 - baseWidth) * intensity;
      const height = (isMajor ? 2 : 1) + (intensity > 0.5 ? 1 : 0);

      tick.style.width = `${width}px`;
      tick.style.height = `${height}px`;
      tick.style.opacity = String(0.3 + 0.7 * intensity);

      if (label) {
        label.style.opacity = intensity > 0.4 ? String(intensity) : "0";
      }
    });
  }

  let animationFrame = 0;
  function scheduleUpdate() {
    if (animationFrame) return;
    animationFrame = window.requestAnimationFrame(() => {
      animationFrame = 0;
      updateTicks();
    });
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  updateTicks();
})();
