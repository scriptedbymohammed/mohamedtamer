"use client";

import { useState } from "react";
import EmptyProjectState from "@/components/empty-project-state";
import ProjectCard from "@/components/project-card";
import type { Project } from "@/lib/projects";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [activeTag, setActiveTag] = useState("All");

  if (projects.length === 0) return <EmptyProjectState />;

  const tags = ["All", ...new Set(projects.flatMap((project) => project.tags))];
  const visibleProjects = projects.filter(
    (project) => activeTag === "All" || project.tags.includes(activeTag),
  );

  return (
    <>
      <div className="filters" aria-label="Filter projects">
        {tags.map((tag) => (
          <button
            className={`chip${activeTag === tag ? " on" : ""}`}
            key={tag}
            type="button"
            aria-pressed={activeTag === tag}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="all-grid">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </>
  );
}
