(() => {
  const carousel = document.querySelector("#project-carousel");
  if (!carousel) return;

  const track = carousel.querySelector("#carousel-track");
  const viewport = carousel.querySelector("#carousel-viewport");
  const dots = carousel.querySelector("#carousel-dots");
  const counter = document.querySelector("#carousel-counter");
  const announcement = document.querySelector("#carousel-status");
  const previousButton = document.querySelector("#carousel-previous");
  const nextButton = document.querySelector("#carousel-next");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (projects.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    emptyState.setAttribute("role", "status");

    const heading = document.createElement("h3");
    heading.textContent = "No projects to show yet.";
    const message = document.createElement("p");
    message.textContent = "Project details will appear here when they are added.";
    emptyState.append(heading, message);

    carousel.replaceWith(emptyState);
    return;
  }

  const slides = [];
  const dotButtons = [];
  const huePalette = [36, 185, 265];
  const pad = (value) => String(value).padStart(2, "0");

  // Create the slide artwork and its accessible image description.
  function makeSlide(project, index) {
    const slide = document.createElement("article");
    slide.className = "carousel-slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute(
      "aria-label",
      `${index + 1} of ${projects.length}: ${project.title}`,
    );
    slide.style.setProperty(
      "--project-hue",
      huePalette[index % huePalette.length],
    );

    if (project.detailsUrl) {
      const cardLink = document.createElement("a");
      cardLink.className = "carousel-card-link";
      cardLink.href = project.detailsUrl;
      cardLink.setAttribute("aria-label", `View details for ${project.title}`);
      slide.append(cardLink);
    }

    const imageFrame = document.createElement("div");
    imageFrame.className = "carousel-image-frame";
    if (project.image) {
      const image = document.createElement("img");
      image.className = "carousel-image";
      image.src = project.image;
      image.alt = project.imageAlt || `${project.title} project preview`;
      image.draggable = false;
      imageFrame.append(image);
    } else {
      imageFrame.textContent = project.title
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    }

    const content = document.createElement("div");
    content.className = "carousel-copy";

    const meta = document.createElement("p");
    meta.className = "carousel-meta";
    meta.textContent = `${project.year} / ${project.type}`;

    const title = document.createElement("h3");
    title.className = "carousel-title";
    title.textContent = project.title;

    const description = document.createElement("p");
    description.className = "carousel-description";
    description.textContent = project.description;

    const tagList = document.createElement("div");
    tagList.className = "tags carousel-tags";
    project.tags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      tagList.append(item);
    });

    const hint = document.createElement("span");
    hint.className = "project-card-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = "Click card to open details ↗";
    imageFrame.append(hint);

    const actions = document.createElement("div");
    actions.className = "carousel-project-actions";

    function makeProjectAction(url, label) {
      const link = document.createElement("a");
      link.className = `project-detail-button${url ? "" : " is-placeholder"}`;
      link.href = url || "#";
      if (url) {
        link.textContent = label;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.textContent = `${label.replace(" ↗", "")} coming soon`;
        link.setAttribute("aria-disabled", "true");
        link.setAttribute(
          "aria-label",
          `${label.replace(" ↗", "")}; URL not set`,
        );
        link.title = "This project link is not available yet.";
        link.addEventListener("click", (event) => event.preventDefault());
      }
      return link;
    }

    actions.append(
      makeProjectAction(project.demoUrl, "Live demo ↗"),
      makeProjectAction(project.sourceUrl, "Source code ↗"),
    );

    content.append(meta, title, description, tagList);
    content.append(actions);
    slide.append(imageFrame, content);
    return slide;
  }

  // Build slides and dot controls from the shared project data.
  projects.forEach((project, index) => {
    const slide = makeSlide(project, index);
    slides.push(slide);
    track.append(slide);

    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show slide ${index + 1}: ${project.title}`);
    dot.addEventListener("click", () => showSlide(index, true));
    dotButtons.push(dot);
    dots.append(dot);
  });

  let activeIndex = 0;
  let autoplayTimer = null;
  let isHovered = false;
  let isFocused = false;
  let swipeStartX = null;
  const autoplayDelay =
    Number.parseFloat(
      getComputedStyle(carousel).getPropertyValue("--carousel-autoplay-delay"),
    ) || 4000;
  previousButton.disabled = projects.length < 2;
  nextButton.disabled = projects.length < 2;

  function updateControls(announce) {
    track.style.transform = `translate3d(-${activeIndex * 100}%, 0, 0)`;
    counter.textContent = `${pad(activeIndex + 1)} / ${pad(projects.length)}`;

    // Keep inactive slides out of screen-reader and keyboard navigation.
    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.querySelectorAll("a, button").forEach((control) => {
        control.tabIndex = isActive ? 0 : -1;
      });

      if (isActive) {
        dotButtons[index].setAttribute("aria-current", "true");
      } else {
        dotButtons[index].removeAttribute("aria-current");
      }
    });

    if (announce) {
      announcement.textContent = `Slide ${activeIndex + 1} of ${projects.length}: ${projects[activeIndex].title}`;
    }
  }

  function stopAutoplay() {
    if (autoplayTimer === null) return;
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  }

  function syncAutoplay() {
    stopAutoplay();
    const canAutoplay = projects.length > 1 && !reducedMotion.matches;
    if (!canAutoplay) return;

    // Don't rotate while reduced motion is enabled or the carousel is in use.
    if (isHovered || isFocused || document.hidden) return;
    autoplayTimer = window.setInterval(() => {
      activeIndex = (activeIndex + 1) % projects.length;
      updateControls(false);
    }, autoplayDelay);
  }

  function showSlide(index, announce) {
    activeIndex = (index + projects.length) % projects.length;
    updateControls(announce);
    syncAutoplay();
  }

  previousButton.addEventListener("click", () =>
    showSlide(activeIndex - 1, true),
  );
  nextButton.addEventListener("click", () => showSlide(activeIndex + 1, true));

  carousel.addEventListener("mouseenter", () => {
    isHovered = true;
    syncAutoplay();
  });
  carousel.addEventListener("mouseleave", () => {
    isHovered = false;
    syncAutoplay();
  });
  carousel.addEventListener("focusin", () => {
    isFocused = true;
    syncAutoplay();
  });
  carousel.addEventListener("focusout", (event) => {
    isFocused = carousel.contains(event.relatedTarget);
    syncAutoplay();
  });
  document.addEventListener("visibilitychange", syncAutoplay);
  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", syncAutoplay);
  } else {
    reducedMotion.addListener(syncAutoplay);
  }

  // Arrow keys and touch swipes work without taking over vertical page scrolling.
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1, true);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1, true);
    }
  });

  viewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;
    swipeStartX = event.clientX;
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener("pointerup", (event) => {
    if (swipeStartX === null) return;
    const distance = event.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(distance) < 48) return;
    showSlide(activeIndex + (distance < 0 ? 1 : -1), true);
  });
  viewport.addEventListener("pointercancel", () => {
    swipeStartX = null;
  });

  updateControls(false);
  syncAutoplay();
})();
