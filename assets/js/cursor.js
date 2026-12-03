(() => {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reducedMotion.matches) return;

  const cursor = document.createElement("div");
  cursor.className = "cursor-fx";
  cursor.setAttribute("aria-hidden", "true");
  const dot = document.createElement("span");
  dot.className = "cursor-fx__dot";
  const ring = document.createElement("span");
  ring.className = "cursor-fx__ring";
  cursor.append(dot, ring);
  document.body.append(cursor);
  document.documentElement.classList.add("has-custom-cursor");

  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  let frame = 0;

  function animate() {
    frame = 0;
    x += (targetX - x) * 0.32;
    y += (targetY - y) * 0.32;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    if (Math.abs(targetX - x) > 0.2 || Math.abs(targetY - y) > 0.2) {
      frame = requestAnimationFrame(animate);
    }
  }

  document.addEventListener("pointermove", event => {
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    targetX = event.clientX;
    targetY = event.clientY;
    if (!cursor.classList.contains("is-visible")) {
      x = targetX;
      y = targetY;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      cursor.classList.add("is-visible");
    }

    const target = event.target instanceof Element
      ? event.target.closest("a, button, [role='button'], input, textarea, select, [contenteditable='true']")
      : null;
    const textField = target && target.matches("textarea, [contenteditable='true'], input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio'])");
    cursor.classList.toggle("is-active", Boolean(target && !textField));
    cursor.classList.toggle("is-hidden", Boolean(textField));

    if (!frame) frame = requestAnimationFrame(animate);
  }, { passive: true });

  document.addEventListener("pointerdown", () => cursor.classList.add("is-pressed"));
  document.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"));
  document.addEventListener("pointerout", event => {
    if (event.relatedTarget) return;
    cursor.classList.remove("is-visible", "is-active", "is-pressed");
  });
  window.addEventListener("blur", () => cursor.classList.remove("is-visible", "is-active", "is-pressed"));
})();
