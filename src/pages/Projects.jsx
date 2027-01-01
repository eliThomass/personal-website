import ProjectMedia from '../components/ProjectMedia';
import Points from '../components/Points';
import TraceBus from '../components/TraceBus';
import { projects } from '../data/content';

function Projects() {
  return (
    <div className="wrap page">
      <h1>Projects</h1>
      <div className="board">
        <div className="fingers" aria-hidden="true">{projects.map(({ title }) => <i key={title} />)}</div>
        {projects.map((project, index) => (
          <article className="entry" key={project.title}>
            <TraceBus remaining={projects.length - index} />
            <div>
              <h2>{project.title}</h2>
              <dl>
                <dt>Date</dt><dd>{project.date}</dd>
                <dt>Stack</dt><dd>{project.stack}</dd>
                {project.sponsor && <><dt>Sponsor</dt><dd>{project.sponsor}</dd></>}
              </dl>
            </div>
            <Points items={project.points} />
            <div className="mount"><ProjectMedia project={project} /></div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
