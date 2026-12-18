import Link from "next/link";
import EmptyProjectState from "@/components/empty-project-state";
import ProjectCarousel from "@/components/project-carousel";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { projects } from "@/lib/projects";

const technologies = [
  ["Python", "python.svg"],
  ["C#", "csharp.svg"],
  ["HTML5", "html5.svg"],
  ["CSS3", "css3.svg"],
  ["JavaScript", "javascript.svg"],
  ["React", "react.svg"],
];

export default function HomePage() {
  return (
    <main className="shell mx-auto w-full max-w-[1160px] px-5 min-[761px]:px-[42px]" id="top">
      <SiteHeader home />
      <nav className="lens-ruler" id="lens-ruler" aria-label="Section navigation" />

      <section className="hero" id="about">
        <div className="hero-copy">
          <p className="eyebrow">FCIS / FULL STACK WEB DEVELOPMENT / BUILDING IN PUBLIC</p>
          <h1>Learning to build software that solves real problems.</h1>
          <div className="hero-description">
            <p>
              I’m a Computer Science student at Mansoura University, passionate about software
              development and practical solutions to real-world problems.
            </p>
            <p>
              I’m strengthening my programming fundamentals and problem-solving, and learning how
              software systems are designed and built, from frontend to backend.
            </p>
            <p>
              Becoming a good engineer goes beyond writing code. It means understanding the problem,
              planning the solution, writing readable and reliable code, and never stopping learning.
            </p>
          </div>
          <div className="link-row">
            <a href="#projects">Selected work ↘</a>
            <a href="#contact">Get in touch ↘</a>
          </div>
        </div>
        <aside className="hero-aside">
          <div className="portrait">
            <img src="/assets/images/profile.jpg" alt="Mohamed Tamer" />
          </div>
          <dl className="profile-facts">
            <div>
              <dt>Track</dt>
              <dd>General Program, Computer &amp; Information Sciences</dd>
            </div>
            <div>
              <dt>Training</dt>
              <dd>Full Stack Web Development, Route Academy</dd>
            </div>
            <div>
              <dt>Based</dt>
              <dd>FCIS, Mansoura University</dd>
            </div>
            <div>
              <dt>Open to</dt>
              <dd>Frontend Internships &amp; Team Projects</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="signals" aria-label="Selected signals">
        <article>
          <strong>5+ yrs</strong>
          <span>of learning &amp; building</span>
          <p>Started with C in middle school, then Python and frontend development.</p>
        </article>
        <article>
          <strong>3</strong>
          <span>training programs</span>
          <p>DECI, IT Gate Academy, and Route.</p>
        </article>
        <article>
          <strong>2</strong>
          <span>roles at MCC-MU</span>
          <p>Frontend member and HR member.</p>
        </article>
        <article>
          <strong>1st</strong>
          <span>year at FCIS</span>
          <p>Mansoura University, Computer Science.</p>
        </article>
      </section>

      <section className="work" id="projects">
        <div className="work-head">
          <div className="section-label">
            <span>01</span>
            <h2>Selected work</h2>
          </div>
          {projects.length > 0 && (
            <span className="work-counter">
              01 / {String(projects.length).padStart(2, "0")}
            </span>
          )}
        </div>
        {projects.length > 0 ? <ProjectCarousel projects={projects} /> : <EmptyProjectState />}
        {projects.length > 0 && (
          <div className="work-foot">
            <Link className="work-all" href="/projects">
              All projects ↗
            </Link>
          </div>
        )}
      </section>

      <section className="section skills" id="skills">
        <div className="section-label">
          <span>02</span>
          <h2>Technologies</h2>
        </div>
        <div className="section-content">
          <p className="skills-intro">
            Programming languages, web technologies, and frameworks I’m learning and using.
          </p>
          <div className="technology-grid">
            {technologies.map(([name, icon]) => (
              <article className="technology-card" key={name}>
                <img
                  src={`/assets/images/technologies/${icon}`}
                  alt=""
                  width="48"
                  height="48"
                  loading="lazy"
                  decoding="async"
                />
                <h3>{name}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section practice" id="practice">
        <div className="section-label">
          <span>03</span>
          <h2>Practice</h2>
        </div>
        <div className="section-content">
          <h3 className="statement">Good code starts long before the first line.</h3>
          <div className="practice-grid">
            <article>
              <span>01 / UNDERSTAND</span>
              <h3>Understand the problem.</h3>
              <p>Know who it is for and what success looks like before picking a solution.</p>
            </article>
            <article>
              <span>02 / PLAN</span>
              <h3>Plan the solution.</h3>
              <p>Break the work into small, clear steps and decide how the pieces fit together.</p>
            </article>
            <article>
              <span>03 / BUILD</span>
              <h3>Write readable code.</h3>
              <p>Keep it simple and reliable, then keep learning from every project.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-label">
          <span>04</span>
          <h2>Experience</h2>
        </div>
        <div className="section-content experience-list">
          <article>
            <div>
              <b>Now</b>
              <span>Full Stack Trainee / Route</span>
            </div>
            <p>Full Stack Web Development training, learning frontend and backend from the ground up.</p>
          </article>
          <article>
            <div>
              <b>Now</b>
              <span>Frontend &amp; HR / MCC-MU</span>
            </div>
            <p>Frontend member and HR member in the MCC-MU community.</p>
          </article>
          <article>
            <div>
              <b>Nov 2024 — Jul 2025</b>
              <span>Trainee / DECI</span>
            </div>
            <p>
              Digital Egypt Cubs Initiative: Python, data analysis (NumPy, Pandas, Matplotlib,
              Seaborn), responsive web design with HTML5, and presentation skills.
            </p>
          </article>
          <article>
            <div>
              <b>Aug 2023 — Oct 2023</b>
              <span>Python Developer / IT Gate</span>
            </div>
            <p>Remote Python training at IT Gate Academy.</p>
          </article>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="section-label">
          <span>05</span>
          <h2>Contact</h2>
        </div>
        <div className="section-content">
          <p className="eyebrow">LET’S CONNECT</p>
          <h3 className="contact-heading">Let’s build something useful together.</h3>
          <a className="email" href="mailto:scriptedbymohamed@gmail.com">
            scriptedbymohamed@gmail.com ↗
          </a>
          <div className="contact-links">
            <a href="https://github.com/scriptedbymohammed" target="_blank" rel="noopener">
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/scriptedbymohamed/"
              target="_blank"
              rel="noopener"
            >
              LinkedIn ↗
            </a>
            <a
              className="cv-download"
              href="/assets/docs/resume.pdf"
              download="Mohamed-Tamer-CV.pdf"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      <SiteFooter home />
    </main>
  );
}
