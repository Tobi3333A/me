import Link from "next/link";
import { Projects } from "@/components/projects";
import { currentBuild, currentRole, education, featuredProjects, honors, site } from "@/lib/data";

export default function Home() {
  return (
    <div className="content-frame home-page">
      <header className="home-intro">
        <h1 className="page-title">{site.name}</h1>
        <p>
          I study {education.field.toLowerCase()} at{" "}
          <a className="text-link" href={education.href}>{education.school}</a>.
        </p>
        <p>{site.bio}</p>
      </header>

      <dl className="current-work" aria-label="Current work">
        <div>
          <dt>Research</dt>
          <dd>
            <Link className="text-link" href="/about">{currentRole.role}</Link>
            <p>{currentRole.description}</p>
          </dd>
        </div>
        <div>
          <dt>Currently building</dt>
          <dd>
            <a className="text-link" href={currentBuild.href}>{currentBuild.title}</a>
            <p>{currentBuild.description}</p>
          </dd>
        </div>
      </dl>

      <section className="home-section" aria-labelledby="projects-heading">
        <div className="home-section-heading">
          <h2 id="projects-heading">Selected projects</h2>
          <Link className="text-link section-link" href="/projects">All projects</Link>
        </div>
        <Projects items={featuredProjects} showTechnologies={false} />
      </section>

      <section className="home-section" aria-labelledby="honors-heading">
        <div className="home-section-heading">
          <h2 id="honors-heading">Honors &amp; awards</h2>
          {honors.isSample && <p className="section-note" id="honors-note">Sample entries</p>}
        </div>
        <ul className="honors-list" aria-describedby={honors.isSample ? "honors-note" : undefined}>
          {honors.entries.map((honor) => (
            <li key={honor.title}>
              <span>{honor.title}</span>
              <time dateTime={String(honor.year)}>{honor.year}</time>
            </li>
          ))}
        </ul>
      </section>

      <p className="home-writing">
        I also write about <Link className="text-link" href="/philosophies">life and tech</Link>.
      </p>
    </div>
  );
}
