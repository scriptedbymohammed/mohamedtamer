(() => {
  const detail = document.querySelector("#project-detail");
  const year = document.querySelector("#year");
  const projectId = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === projectId);

  year.textContent = new Date().getFullYear();

  function makeElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function makeProjectLink(url, label) {
    const link = makeElement(
      "a",
      `project-detail-button${url ? "" : " is-placeholder"}`,
      url ? label : `${label.replace(" ↗", "")} coming soon`,
    );
    link.href = url || "#";
    if (url) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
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

  if (!project) {
    document.title = "Project not found | Mohamed Tamer";
    const eyebrow = makeElement("p", "eyebrow", "PROJECT ARCHIVE");
    const heading = makeElement("h1", "", "Project not found.");
    const message = makeElement(
      "p",
      "project-detail-message",
      "This project link may be incorrect or out of date.",
    );
    const backLink = makeElement(
      "a",
      "project-action-link",
      "Browse all projects ↗",
    );
    backLink.href = "projects.html";
    detail.replaceChildren(eyebrow, heading, message, backLink);
    return;
  }

  document.title = `${project.title} | Mohamed Tamer`;

  const backLink = makeElement(
    "a",
    "project-detail-back project-action-link",
    "← All projects",
  );
  backLink.href = "projects.html";

  const hero = makeElement("div", "project-detail-hero");
  const introduction = makeElement("div", "project-detail-intro");
  const status = makeElement(
    "p",
    "project-detail-status",
    project.previewOnly
      ? "Concept / not implemented"
      : `${project.year} / ${project.type}`,
  );
  const heading = makeElement("h1", "", project.title);
  const description = makeElement(
    "p",
    "project-detail-lead",
    project.description,
  );
  introduction.append(status, heading, description);

  const image = makeElement("img", "project-detail-image");
  image.src = project.image;
  image.alt = project.imageAlt || `${project.title} concept artwork`;
  image.width = 720;
  image.height = 450;
  hero.append(introduction, image);

  const content = makeElement("div", "project-detail-content");
  const story = makeElement("div", "project-detail-story");

  const overview = makeElement("section", "project-detail-section");
  overview.append(
    makeElement("h2", "", "Overview"),
    makeElement("p", "", project.overview),
  );

  const features = makeElement("section", "project-detail-section");
  features.append(makeElement("h2", "", "Planned concept features"));
  const featureList = makeElement("ul", "project-detail-features");
  project.plannedFeatures.forEach((feature) => {
    featureList.append(makeElement("li", "", feature));
  });
  features.append(featureList);

  const design = makeElement("section", "project-detail-section");
  design.append(
    makeElement("h2", "", "Design focus"),
    makeElement("p", "", project.designFocus),
  );
  story.append(overview, features, design);

  const aside = makeElement("aside", "project-detail-aside");
  aside.append(
    makeElement("p", "eyebrow", "PROJECT NOTES"),
    makeElement("h2", "", "Project details"),
  );

  const audience = makeElement("section", "project-detail-note");
  audience.append(
    makeElement("h3", "", "Intended audience"),
    makeElement("p", "", project.audience),
  );
  aside.append(audience);

  const technologyList = makeElement("div", "tags project-detail-tags");
  project.tags.forEach((tag) => {
    technologyList.append(makeElement("span", "", tag));
  });
  aside.append(
    makeElement("h3", "project-detail-label", "Concept areas"),
    technologyList,
  );

  const links = makeElement("div", "project-detail-links");
  links.append(
    project.demoUrl
      ? makeProjectLink(project.demoUrl, "Live demo ↗")
      : makeProjectLink(null, "Live demo ↗"),
    project.sourceUrl
      ? makeProjectLink(project.sourceUrl, "Source code ↗")
      : makeProjectLink(null, "Source code ↗"),
  );
  aside.append(
    makeElement("h3", "project-detail-label", "Project links"),
    links,
  );

  content.append(story, aside);
  detail.replaceChildren(backLink, hero, content);
})();
