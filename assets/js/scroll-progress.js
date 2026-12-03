(() => {
  const indicator = document.createElement("div");
  indicator.className = "scroll-progress";
  indicator.setAttribute("aria-hidden", "true");

  const bar = document.createElement("span");
  indicator.append(bar);
  document.body.prepend(indicator);

  let frameScheduled = false;

  function updateProgress() {
    if (frameScheduled) return;
    frameScheduled = true;

    window.requestAnimationFrame(() => {
      const scrollableHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;

      bar.style.transform = `scaleX(${progress})`;
      frameScheduled = false;
    });
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  window.addEventListener("pageshow", updateProgress);

  if ("ResizeObserver" in window) {
    new ResizeObserver(updateProgress).observe(document.documentElement);
  }

  updateProgress();
})();
