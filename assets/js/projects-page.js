const grid = document.querySelector("#all-grid");
const filters = document.querySelector("#filters");

document.querySelector("#year").textContent = new Date().getFullYear();

if (projects.length === 0) {
  filters.hidden = true;
  const emptyState = document.createElement("div");
  emptyState.className = "empty-state";
  emptyState.setAttribute("role", "status");

  const heading = document.createElement("h3");
  heading.textContent = "No projects to show yet.";
  const message = document.createElement("p");
  message.textContent = "Project details will appear here when they are added.";
  emptyState.append(heading, message);
  grid.replaceChildren(emptyState);
} else {
  const tags = ["All", ...new Set(projects.flatMap((project) => project.tags))];
  const filterFragment = document.createDocumentFragment();

  tags.forEach((tag, index) => {
    const button = document.createElement("button");
    button.className = `chip${index === 0 ? " on" : ""}`;
    button.type = "button";
    button.dataset.tag = tag;
    button.textContent = tag;
    filterFragment.append(button);
  });
  filters.replaceChildren(filterFragment);

  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            });
          },
          { threshold: 0.15 },
        )
      : null;

  function makeCard(project, index) {
    const card = document.createElement("article");
    card.className = "slide reveal";
    card.style.setProperty("--d", `${(index % 3) * 90}ms`);
    card.style.setProperty("--project-hue", [36, 185, 265][index % 3]);

    if (project.detailsUrl) {
      const detailLink = document.createElement("a");
      detailLink.className = "project-card-detail-link";
      detailLink.href = project.detailsUrl;
      detailLink.setAttribute(
        "aria-label",
        `Read details for ${project.title}`,
      );
      card.append(detailLink);
    }

    const imageFrame = document.createElement("div");
    imageFrame.className = "slide-img";
    if (project.image) {
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.imageAlt || `${project.title} project preview`;
      image.loading = "lazy";
      imageFrame.append(image);
    } else {
      imageFrame.textContent = project.title
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    }

    const hint = document.createElement("span");
    hint.className = "project-card-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = "Click card to open details ↗";
    imageFrame.append(hint);

    const body = document.createElement("div");
    body.className = "slide-body";

    const meta = document.createElement("div");
    meta.className = "slide-meta";
    meta.textContent = `${project.year} / ${project.type}`;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tagList = document.createElement("div");
    tagList.className = "tags";
    project.tags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      tagList.append(item);
    });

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

    const actions = document.createElement("div");
    actions.className = "project-card-actions";
    actions.append(
      makeProjectAction(project.demoUrl, "Live demo ↗"),
      makeProjectAction(project.sourceUrl, "Source code ↗"),
    );

    body.append(meta, title, description, tagList, actions);
    card.append(imageFrame, body);
    return card;
  }

  function render(tag = "All") {
    const fragment = document.createDocumentFragment();
    const visibleProjects = projects.filter(
      (project) => tag === "All" || project.tags.includes(tag),
    );

    visibleProjects.forEach((project, index) => {
      const card = makeCard(project, index);
      fragment.append(card);
    });
    grid.replaceChildren(fragment);

    grid.querySelectorAll(".reveal").forEach((card) => {
      if (observer) observer.observe(card);
      else card.classList.add("in");
    });
  }

  filters.addEventListener("click", (event) => {
    const button = event.target.closest(".chip");
    if (!button) return;
    filters.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("on", chip === button);
    });
    render(button.dataset.tag);
  });

  render();
}
