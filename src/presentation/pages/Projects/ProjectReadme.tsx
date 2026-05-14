import { useParams, Link } from 'react-router-dom';
import { projects } from './projects';
import type { JSX } from 'react';

export function ProjectReadme(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="container" style={{ padding: '4rem 2rem' }}>
        <h1>Proyecto no encontrado</h1>
        <Link to="/projects" className="btn btn-primary">
          ← Volver a Proyectos
        </Link>
      </div>
    );
  }

  return (
    <section className="project-readme" style={{ padding: '4rem 2rem' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <Link to={`/projects/${project.id}`} className="back-link" style={{ marginBottom: '2rem', display: 'inline-block', color: 'var(--primary)', textDecoration: 'none' }}>
          ← Volver a {project.title}
        </Link>

        <div className="readme-content" style={{ 
          background: 'var(--bg-secondary)', 
          padding: '2rem', 
          borderRadius: 'var(--radius-lg)',
          lineHeight: '1.8'
        }}>
          <h1 style={{ marginBottom: '1rem' }}>{project.title}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{project.tagline}</p>
          
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
            <h2>📋 Descripción</h2>
            <p>{project.description}</p>
            
            {project.businessModel && (
              <>
                <h2>🎯 Modelo de Negocio</h2>
                <p>{project.businessModel}</p>
              </>
            )}
            
            <h2>🛠️ Tech Stack</h2>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              {project.techStack.map((tech) => (
                <span key={tech} style={{
                  background: 'rgba(99, 102, 241, 0.2)',
                  color: 'var(--primary)',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: '600'
                }}>
                  {tech}
                </span>
              ))}
            </div>
            
            <h2>📊 Métricas</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)', fontWeight: '600' }}>Líneas de Código</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)' }}>{project.metrics.linesOfCode}</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)', fontWeight: '600' }}>Tiempo</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)' }}>{project.metrics.timeSpent}</td>
                </tr>
                {project.metrics.performanceGain && (
                  <tr>
                    <td style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)', fontWeight: '600' }}>Performance</td>
                    <td style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)', color: 'var(--secondary)' }}>{project.metrics.performanceGain}</td>
                  </tr>
                )}
              </tbody>
            </table>
            
            <h2>🔗 Enlaces</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {project.links.repo && (
                <li style={{ padding: '0.5rem 0' }}>
                  <a href={project.links.repo} style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                    📁 Repositorio →
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}