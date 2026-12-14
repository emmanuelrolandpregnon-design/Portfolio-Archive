import { Link } from 'react-router-dom';
import { StatusPill } from './StatusPill';
import { CoverImage } from './CoverImage';

export function ProjectCard({ project }) {
  return (
    <Link to={`/project/${project.id}`} className="project-card glass">
      {(project.coverFile?.id || project.coverUrl) ? (
        <CoverImage file={project.coverFile} src={project.coverUrl} alt="" className="project-card__cover" loading="lazy" />
      ) : (
        <div className="project-card__cover project-card__cover--empty" />
      )}
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        {project.category && <span className="project-card__cat">{project.category}</span>}
        <StatusPill status={project.status} />
      </div>
    </Link>
  );
}
