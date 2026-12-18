import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Project details | Mohamed Tamer",
  description: "Project concept details by Mohamed Tamer.",
};

type ProjectPageProps = {
  searchParams: Promise<{ id?: string | string[] }>;
};

export default async function ProjectPage({ searchParams }: ProjectPageProps) {
  const params = await searchParams;
  const projectId = Array.isArray(params.id) ? params.id[0] : params.id;
  const project = projects.find((item) => item.id === projectId);

  return (
    <main className="shell mx-auto w-full max-w-[1160px] px-5 min-[761px]:px-[42px]">
      <SiteHeader />
      <section className="project-detail" aria-live="polite">
        {project ? (
          <>
            <Link className="project-detail-back project-action-link" href="/projects">
              ← All projects
            </Link>
            <div className="project-detail-hero">
              <div className="project-detail-intro">
                <p className="project-detail-status">
                  {project.previewOnly
                    ? "Concept / not implemented"
                    : `${project.year} / ${project.type}`}
                </p>
                <h1>{project.title}</h1>
                <p className="project-detail-lead">{project.description}</p>
              </div>
              {project.image && (
                <img
                  className="project-detail-image"
                  src={project.image}
                  alt={project.imageAlt || `${project.title} concept artwork`}
                  width="720"
                  height="450"
                />
              )}
            </div>
            <div className="project-detail-content">
              <div className="project-detail-story">
                <section className="project-detail-section">
                  <h2>Overview</h2>
                  <p>{project.overview}</p>
                </section>
                <section className="project-detail-section">
                  <h2>Planned concept features</h2>
                  <ul className="project-detail-features">
                    {project.plannedFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </section>
                <section className="project-detail-section">
                  <h2>Design focus</h2>
                  <p>{project.designFocus}</p>
                </section>
              </div>
              <aside className="project-detail-aside">
                <p className="eyebrow">PROJECT NOTES</p>
                <h2>Project details</h2>
                <section className="project-detail-note">
                  <h3>Intended audience</h3>
                  <p>{project.audience}</p>
                </section>
                <h3 className="project-detail-label">Concept areas</h3>
                <div className="tags project-detail-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <h3 className="project-detail-label">Project links</h3>
                <div className="project-detail-links">
                  <ProjectLink href={project.demoUrl} label="Live demo ↗" />
                  <ProjectLink href={project.sourceUrl} label="Source code ↗" />
                </div>
              </aside>
            </div>
          </>
        ) : (
          <>
            <p className="eyebrow">PROJECT ARCHIVE</p>
            <h1>Project not found.</h1>
            <p className="project-detail-message">
              This project link may be incorrect or out of date.
            </p>
            <Link className="project-action-link" href="/projects">
              Browse all projects ↗
            </Link>
          </>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}

function ProjectLink({ href, label }: { href?: string; label: string }) {
  if (!href) {
    return (
      <span className="project-detail-button is-placeholder" aria-disabled="true">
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
