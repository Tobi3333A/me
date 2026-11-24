import { projects, type Project } from "@/lib/data";

export function Projects({
  items = projects,
  showTechnologies = true,
}: {
  items?: Project[];
  showTechnologies?: boolean;
}) {
  return (
    <ul className="project-list">
      {items.map((project) => {
        const details = (
          <>
            <h3>{project.title}</h3>
            <div>
              <p className="project-description">{project.description}</p>
              {showTechnologies && <p className="project-technologies">{project.tags.join(", ")}</p>}
            </div>
          </>
        );

        return (
          <li key={project.title}>
            {project.href ? (
              <a className="project-row" href={project.href} target="_blank" rel="noopener noreferrer">
                {details}
              </a>
            ) : <div className="project-row">{details}</div>}
          </li>
        );
      })}
    </ul>
  );
}
