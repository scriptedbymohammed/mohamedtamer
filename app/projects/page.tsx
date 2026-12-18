import ProjectsGrid from "@/components/projects-grid";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "All Projects | Mohamed Tamer",
};

export default function ProjectsPage() {
  return (
    <main className="shell mx-auto w-full max-w-[1160px] px-5 min-[761px]:px-[42px]">
      <SiteHeader />
      <section className="page-head">
        <p className="eyebrow">ARCHIVE / EVERYTHING I&apos;VE BUILT</p>
        <h1>All projects.</h1>
      </section>
      <ProjectsGrid projects={projects} />
      <SiteFooter />
    </main>
  );
}
