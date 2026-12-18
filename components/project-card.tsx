import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const projectUrl = `/project?id=${encodeURIComponent(project.id)}`;
  const hue = [36, 185, 265][index % 3];
  const initials = project.title
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article
      className="slide reveal in"
      style={{ "--d": `${(index % 3) * 90}ms`, "--project-hue": hue } as CSSProperties}
    >
      <Link
        className="project-card-detail-link"
        href={projectUrl}
        aria-label={`Read details for ${project.title}`}
      />
      <div className="slide-img">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt || `${project.title} project preview`}
            loading="lazy"
          />
        ) : (
          initials
        )}
        <span className="project-card-hint" aria-hidden="true">
          Click card to open details ↗
        </span>
      </div>
      <div className="slide-body">
        <div className="slide-meta">
          {project.year} / {project.type}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-card-actions">
          <ProjectAction href={project.demoUrl} label="Live demo ↗" />
          <ProjectAction href={project.sourceUrl} label="Source code ↗" />
        </div>
      </div>
    </article>
  );
}

function ProjectAction({ href, label }: { href?: string; label: string }) {
  if (!href) {
    return (
      <span
        className="project-detail-button is-placeholder"
        aria-disabled="true"
        title="This project link is not available yet."
      >
        {label.replace(" ↗", "")} coming soon
      </span>
    );
  }

  return (
    <a className="project-detail-button" href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}
