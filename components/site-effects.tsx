"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const sectionDefinitions = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "practice", label: "Practice" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function SiteEffects() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let progressFrame = 0;

    const updateProgress = () => {
      if (progressFrame) return;
      progressFrame = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
            : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
        progressFrame = 0;
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("pageshow", updateProgress);
    const resizeObserver =
      "ResizeObserver" in window ? new ResizeObserver(updateProgress) : null;
    resizeObserver?.observe(document.documentElement);
    updateProgress();

    const navigation = document.querySelector(".site-header nav");
    const links = Array.from(
      navigation?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [],
    );
    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.getAttribute("href") ?? ""))
      .filter((section): section is HTMLElement => section !== null);
    let navigationFrame = 0;
    const updateActiveLink = () => {
      navigationFrame = 0;
      const marker = window.innerHeight * 0.35;
      let activeSection = sections[0];
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) activeSection = section;
      });
      links.forEach((link) => {
        if (activeSection && link.hash === `#${activeSection.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };
    const scheduleNavigationUpdate = () => {
      if (navigationFrame) return;
      navigationFrame = window.requestAnimationFrame(updateActiveLink);
    };
    if (sections.length > 0) {
      window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
      window.addEventListener("resize", scheduleNavigationUpdate);
      window.addEventListener("hashchange", scheduleNavigationUpdate);
      updateActiveLink();
    }

    let revealObserver: IntersectionObserver | null = null;
    if (!reducedMotion.matches) {
      const revealGroups = [
        ".signals article",
        ".technology-grid > article",
        ".profile-facts > div",
        ".practice-grid > article",
        ".experience-list > article",
        ".contact-links > a",
      ];
      const targets = new Set(
        document.querySelectorAll<HTMLElement>(
          ".hero-copy, .hero-aside, .section-label, .section-content > *, .page-head, .filters:not([hidden]), .empty-state",
        ),
      );
      revealGroups.forEach((selector) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
          element.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 90}ms`);
          targets.add(element);
        });
      });

      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -24px 0px" },
      );
      targets.forEach((element) => {
        element.classList.add("scroll-reveal");
        revealObserver?.observe(element);
      });
    }

    const ruler = document.getElementById("lens-ruler");
    const rulerSections = sectionDefinitions
      .map(({ id, label }) => ({ element: document.getElementById(id), label }))
      .filter(
        (section): section is { element: HTMLElement; label: string } =>
          section.element instanceof HTMLElement,
      );
    let rulerFrame = 0;
    let rulerScrollHandler: (() => void) | null = null;
    let rulerResizeHandler: (() => void) | null = null;

    if (ruler && rulerSections.length > 0) {
      const minorTicksPerSection = 5;
      const stepsPerSection = minorTicksPerSection + 1;
      const ticks: Array<{
        tick: HTMLButtonElement;
        label: HTMLSpanElement | null;
        position: number;
        isMajor: boolean;
      }> = [];
      const getSectionTops = () =>
        rulerSections.map(
          ({ element }) => element.getBoundingClientRect().top + window.scrollY,
        );
      const getScrollPosition = (position: number, tops: number[]) => {
        const lowerIndex = Math.min(Math.floor(position), tops.length - 1);
        const upperIndex = Math.min(lowerIndex + 1, tops.length - 1);
        const fraction = position - lowerIndex;
        const target = tops[lowerIndex] + (tops[upperIndex] - tops[lowerIndex]) * fraction;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        return Math.max(0, Math.min(target, maxScroll));
      };

      const tickCount = (rulerSections.length - 1) * stepsPerSection + 1;
      for (let index = 0; index < tickCount; index += 1) {
        const position = index / stepsPerSection;
        const isMajor = index % stepsPerSection === 0;
        const row = document.createElement("div");
        row.className = "lens-ruler__row";
        const tick = document.createElement("button");
        tick.className = "lens-ruler__tick";
        tick.type = "button";
        let label: HTMLSpanElement | null = null;

        if (isMajor) {
          const section = rulerSections[Math.round(position)];
          tick.setAttribute("aria-label", `Go to ${section.label}`);
          label = document.createElement("span");
          label.className = "lens-ruler__label";
          label.textContent = section.label;
          label.setAttribute("aria-hidden", "true");
          row.append(tick, label);
        } else {
          tick.tabIndex = -1;
          tick.setAttribute("aria-hidden", "true");
          row.append(tick);
        }

        tick.addEventListener("click", () => {
          window.scrollTo({
            top: getScrollPosition(position, getSectionTops()),
            behavior: reducedMotion.matches ? "auto" : "smooth",
          });
        });
        ticks.push({ tick, label, position, isMajor });
        ruler.append(row);
      }

      const updateTicks = () => {
        const tops = getSectionTops();
        const scrollY = window.scrollY;
        let position = 0;
        if (tops.length > 1 && scrollY > tops[0]) {
          position = tops.length - 1;
          for (let index = 0; index < tops.length - 1; index += 1) {
            if (scrollY <= tops[index + 1]) {
              const distance = tops[index + 1] - tops[index];
              position =
                index + (distance > 0 ? (scrollY - tops[index]) / distance : 0);
              break;
            }
          }
        }
        ticks.forEach(({ tick, label, position: tickPosition, isMajor }) => {
          const distance = Math.abs(tickPosition - position);
          const intensity = Math.exp(-(distance * distance) / 0.06);
          const baseWidth = isMajor ? 14 : 8;
          tick.style.width = `${baseWidth + (38 - baseWidth) * intensity}px`;
          tick.style.height = `${(isMajor ? 2 : 1) + (intensity > 0.5 ? 1 : 0)}px`;
          tick.style.opacity = String(0.3 + 0.7 * intensity);
          if (label) label.style.opacity = intensity > 0.4 ? String(intensity) : "0";
        });
      };
      const scheduleRulerUpdate = () => {
        if (rulerFrame) return;
        rulerFrame = window.requestAnimationFrame(() => {
          rulerFrame = 0;
          updateTicks();
        });
      };
      rulerScrollHandler = scheduleRulerUpdate;
      rulerResizeHandler = scheduleRulerUpdate;
      window.addEventListener("scroll", scheduleRulerUpdate, { passive: true });
      window.addEventListener("resize", scheduleRulerUpdate);
      window.addEventListener("load", scheduleRulerUpdate);
      updateTicks();
    }

    const cursor = cursorRef.current;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let cursorFrame = 0;
    let cursorTargetX = 0;
    let cursorTargetY = 0;
    let cursorX = 0;
    let cursorY = 0;
    const animateCursor = () => {
      cursorFrame = 0;
      cursorX += (cursorTargetX - cursorX) * 0.14;
      cursorY += (cursorTargetY - cursorY) * 0.14;
      cursor?.style.setProperty(
        "transform",
        `translate3d(${cursorX}px, ${cursorY}px, 0)`,
      );
      if (Math.abs(cursorTargetX - cursorX) > 0.2 || Math.abs(cursorTargetY - cursorY) > 0.2) {
        cursorFrame = window.requestAnimationFrame(animateCursor);
      }
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      cursorTargetX = event.clientX;
      cursorTargetY = event.clientY;
      if (!cursor?.classList.contains("is-visible")) {
        cursorX = cursorTargetX;
        cursorY = cursorTargetY;
        cursor?.style.setProperty(
          "transform",
          `translate3d(${cursorX}px, ${cursorY}px, 0)`,
        );
        cursor?.classList.add("is-visible");
      }
      const target =
        event.target instanceof Element
          ? event.target.closest(
              "a, button, [role='button'], input, textarea, select, [contenteditable='true']",
            )
          : null;
      const textField = target?.matches(
        "textarea, [contenteditable='true'], input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio'])",
      );
      cursor?.classList.toggle("is-active", Boolean(target && !textField));
      cursor?.classList.toggle("is-hidden", Boolean(textField));
      if (!cursorFrame) cursorFrame = window.requestAnimationFrame(animateCursor);
    };
    const hideCursor = () => cursor?.classList.remove("is-visible", "is-active", "is-pressed");
    const handlePointerDown = () => cursor?.classList.add("is-pressed");
    const handlePointerUp = () => cursor?.classList.remove("is-pressed");
    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) hideCursor();
    };

    if (cursor && finePointer.matches && !reducedMotion.matches) {
      document.documentElement.classList.add("has-custom-cursor");
      document.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("pointerdown", handlePointerDown);
      document.addEventListener("pointerup", handlePointerUp);
      document.addEventListener("pointerout", handlePointerOut);
      window.addEventListener("blur", hideCursor);
    }

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("pageshow", updateProgress);
      resizeObserver?.disconnect();
      if (progressFrame) window.cancelAnimationFrame(progressFrame);

      window.removeEventListener("scroll", scheduleNavigationUpdate);
      window.removeEventListener("resize", scheduleNavigationUpdate);
      window.removeEventListener("hashchange", scheduleNavigationUpdate);
      if (navigationFrame) window.cancelAnimationFrame(navigationFrame);

      revealObserver?.disconnect();
      if (ruler && rulerSections.length > 0) ruler.replaceChildren();
      if (rulerScrollHandler) {
        window.removeEventListener("scroll", rulerScrollHandler);
      }
      if (rulerResizeHandler) {
        window.removeEventListener("resize", rulerResizeHandler);
        window.removeEventListener("load", rulerResizeHandler);
      }
      if (rulerFrame) window.cancelAnimationFrame(rulerFrame);

      if (cursor && finePointer.matches && !reducedMotion.matches) {
        document.documentElement.classList.remove("has-custom-cursor");
        document.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("pointerdown", handlePointerDown);
        document.removeEventListener("pointerup", handlePointerUp);
        document.removeEventListener("pointerout", handlePointerOut);
        window.removeEventListener("blur", hideCursor);
      }
      if (cursorFrame) window.cancelAnimationFrame(cursorFrame);
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>
      <div className="cursor-fx" ref={cursorRef} aria-hidden="true">
        <span className="cursor-fx__dot" />
        <span className="cursor-fx__ring" />
      </div>
    </>
  );
}
