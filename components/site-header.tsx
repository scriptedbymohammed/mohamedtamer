import Link from "next/link";
import ThemeToggle from "@/components/theme-toggle";

type SiteHeaderProps = {
  home?: boolean;
};

export default function SiteHeader({ home = false }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Link className="wordmark" href={home ? "#top" : "/"}>
        <strong>Mohamed Tamer</strong>
        <span>{home ? "CS STUDENT / FULL STACK TRAINEE" : "← BACK TO PORTFOLIO"}</span>
      </Link>
      <nav aria-label="Primary navigation">
        {home ? (
          <>
            <a href="#projects">Work</a>
            <a href="#skills">Skills</a>
            <a href="#practice">Practice</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </>
        ) : (
          <>
            <Link href="/projects">Projects</Link>
            <Link href="/#contact">Contact</Link>
          </>
        )}
        <ThemeToggle />
      </nav>
    </header>
  );
}
