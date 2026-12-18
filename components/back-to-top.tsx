"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { projects } from "@/lib/projects";

export default function BackToTop() {
  const pathname = usePathname();
  const routeAllowsButton =
    pathname === "/" || (pathname === "/projects" && projects.length > 6);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!routeAllowsButton) {
      setVisible(false);
      return;
    }

    const updateVisibility = () => {
      const atPageEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setVisible(window.scrollY > 300 && !atPageEnd);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    window.addEventListener("pageshow", updateVisibility);
    const resizeObserver =
      "ResizeObserver" in window ? new ResizeObserver(updateVisibility) : null;
    resizeObserver?.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      window.removeEventListener("pageshow", updateVisibility);
      resizeObserver?.disconnect();
    };
  }, [routeAllowsButton]);

  function scrollToTop() {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    window.scrollTo({ top: 0, behavior });
  }

  return (
    <button
      className={`back-to-top${routeAllowsButton && visible ? " show" : ""}`}
      type="button"
      aria-label="Back to top"
      aria-hidden={!(routeAllowsButton && visible)}
      tabIndex={routeAllowsButton && visible ? 0 : -1}
      onClick={scrollToTop}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}
