import { Link } from 'react-router-dom';

type ProjectStatus = 'completed' | 'in-progress' | 'planned';

interface Project {
  id: string;
  title: string;
  tagline: string;
  techStack: string[];
  status: ProjectStatus;
  links: { repo?: string; demo?: string };
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps): JSX.Element {
  const getStatusText = (status: ProjectStatus): string => {
    switch (status) {
      case 'completed': return '✅ Completado';
      case 'in-progress': return '🔄 En Progreso';
      case 'planned': return '⏳ Planeado';
    }
  };

  const getStatusClass = (status: ProjectStatus): string => {
    return `status-${status}`;
  };

  return (
    <article className="project-card">
      <div className="project-thumbnail">
        <div className="project-placeholder">🚀</div>
        <div className={`project-status ${getStatusClass(project.status)}`}>
          {getStatusText(project.status)}
        </div>
      </div>
      
      <div className="project-content">
        <h3>{project.title}</h3>
        <p className="project-tagline">{project.tagline}</p>
        
        <div className="project-tech">
          {project.techStack.slice(0, 3).map((tech: string) => (
            <span key={tech} className="tech-badge">{tech}</span>
          ))}
        </div>
        
        <div className="project-links">
          <Link to={`/projects/${project.id}`} className="project-link">
            Ver Detalles →
          </Link>
          {project.links.repo && (
            <a href={project.links.repo} className="project-link-external" target="_blank" rel="noopener">
              💻 Código
            </a>
          )}
        </div>
      </div>
    </article>
  );
}