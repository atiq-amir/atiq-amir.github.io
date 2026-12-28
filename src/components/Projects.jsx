import { projects } from "../data/projects";
import { openProject } from "../openProject";
import "./css/Projects.css";

// Stands in for the screenshot of a project that has none.
function Placeholder() {
  return (
    <span className="project-shot project-placeholder" aria-hidden="true">
      <span>
        <svg viewBox="0 0 240 140">
          <circle cx="42" cy="28" r="23" />
          <path d="M6 134 36 80 61 102 96 48 130 82 178 10 228 134Z" />
        </svg>
      </span>
    </span>
  );
}

function Card({ project }) {
  return (
    <article className="project">
      <button
        type="button"
        className="project-shot-link"
        aria-label={`Open the ${project.title} website`}
        onClick={() => openProject(project)}
      >
        {project.image ? (
          <img
            className="project-shot"
            src={project.image}
            srcSet={project.imageSet}
            sizes="(max-width: 860px) 90vw, 600px"
            decoding="async"
            alt=""
            width="1200"
            height="750"
            loading="lazy"
          />
        ) : (
          <Placeholder />
        )}
      </button>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <button type="button" className="btn btn-outline project-visit" onClick={() => openProject(project)}>
          Visit website
        </button>
      </div>
    </article>
  );
}

function Projects() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <h2 className="giant">Projects</h2>
        <div className="project-deck">
          {featured.map((project, i) => (
            <div className="deck-slot" key={project.title} style={{ "--i": i }}>
              <Card project={project} />
            </div>
          ))}
        </div>

        <div className="project-grid">
          {others.map((project) => (
            <div className="reveal" key={project.title}>
              <Card project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
