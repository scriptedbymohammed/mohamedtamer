"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CSSProperties } from "react";
import EmptyProjectState from "@/components/empty-project-state";
import type { Project } from "@/lib/projects";

export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const startX = useRef<number | null>(null);

  useEffect(() => {
    if (projects.length < 2 || isHovered || isFocused) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const advance = () => {
      if (!document.hidden) {
        setActiveIndex((index) => (index + 1) % projects.length);
      }
    };
    const timer = window.setInterval(advance, 4000);
    const handleMotionChange = () => {
      if (reducedMotion.matches) window.clearInterval(timer);
    };
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      window.clearInterval(timer);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [isFocused, isHovered, projects.length]);

  if (projects.length === 0) return <EmptyProjectState />;

  function showSlide(index: number) {
    const nextIndex = (index + projects.length) % projects.length;
    setActiveIndex(nextIndex);
    setAnnouncement(
      `Slide ${nextIndex + 1} of ${projects.length}: ${projects[nextIndex].title}`,
    );
  }

  return (
    <div
      className="project-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected project concepts"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
        if (event.key === "ArrowRight") showSlide(activeIndex + 1);
      }}
    >
      <div
        className="carousel-viewport"
        tabIndex={0}
        aria-label="Project slides"
        onPointerDown={(event) => {
          if (event.pointerType === "touch") startX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (startX.current === null) return;
          const distance = event.clientX - startX.current;
          startX.current = null;
          if (Math.abs(distance) >= 48) {
            showSlide(activeIndex + (distance < 0 ? 1 : -1));
          }
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        <div
          className="carousel-track"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {projects.map((item, index) => (
            <article
              className={`carousel-slide${index === activeIndex ? " is-active" : ""}`}
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}: ${item.title}`}
              aria-hidden={index !== activeIndex}
              inert={index !== activeIndex}
              style={{ "--project-hue": [36, 185, 265][index % 3] } as CSSProperties}
            >
              <Link
                className="carousel-card-link"
                href={`/project?id=${encodeURIComponent(item.id)}`}
                aria-label={`View details for ${item.title}`}
                tabIndex={index === activeIndex ? 0 : -1}
              />
              <div className="carousel-image-frame">
                {item.image ? (
                  <img
                    className="carousel-image"
                    src={item.image}
                    alt={item.imageAlt || `${item.title} project preview`}
                    draggable={false}
                  />
                ) : (
                  item.title
                    .split(/\s+/)
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                )}
                <span className="project-card-hint" aria-hidden="true">
                  Click card to open details ↗
                </span>
              </div>
              <div className="carousel-copy">
                <p className="carousel-meta">
                  {item.year} / {item.type}
                </p>
                <h3 className="carousel-title">{item.title}</h3>
                <p className="carousel-description">{item.description}</p>
                <div className="tags carousel-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="carousel-project-actions">
                  <ProjectAction href={item.demoUrl} label="Live demo ↗" />
                  <ProjectAction href={item.sourceUrl} label="Source code ↗" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <div className="carousel-dots" role="group" aria-label="Choose a project slide">
          {projects.map((item, index) => (
            <button
              className="carousel-dot"
              key={item.id}
              type="button"
              aria-label={`Show slide ${index + 1}: ${item.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => showSlide(index)}
            />
          ))}
        </div>
        <div className="carousel-actions">
          <button
            className="carousel-control"
            type="button"
            aria-label="Previous project"
            disabled={projects.length < 2}
            onClick={() => showSlide(activeIndex - 1)}
          >
            ←
          </button>
          <button
            className="carousel-control"
            type="button"
            aria-label="Next project"
            disabled={projects.length < 2}
            onClick={() => showSlide(activeIndex + 1)}
          >
            →
          </button>
        </div>
      </div>
      <p className="carousel-hint">Hover to pause · Use arrow keys or swipe</p>
      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}

function ProjectAction({ href, label }: { href?: string; label: string }) {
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
