import { useParams, Link } from 'react-router-dom';
import { projects } from './projects';
import type { JSX } from 'react';

export function ProjectDetail(): JSX.Element {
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
    <section className="project-detail" style={{ padding: '4rem 2rem' }}>
      <div className="container">
        <Link to="/projects" className="back-link" style={{ marginBottom: '2rem', display: 'inline-block', color: 'var(--primary)', textDecoration: 'none' }}>
          ← Volver a Proyectos
        </Link>

        {/* Header */}
        <div className="project-header" style={{ marginBottom: '3rem' }}>
          <span className="project-number" style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            padding: '0.5rem 1rem', 
            borderRadius: 'var(--radius-md)',
            fontSize: '0.875rem',
            fontWeight: '600'
          }}>
            Proyecto {project.number}
          </span>
          <h1 style={{ fontSize: '3rem', margin: '1rem 0' }}>{project.title}</h1>
          <p className="tagline" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
            {project.tagline}
          </p>
        </div>

        {/* Grid Principal */}
        <div className="project-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: '2fr 1fr', 
          gap: '3rem',
        }}>
          {/* Columna Izquierda - Contenido */}
          <div className="project-main">
            {/* Descripción */}
            <div className="section" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>📋 Descripción</h2>
              <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
                {project.description}
              </p>
              {project.businessModel && (
                <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary)' }}>
                  <strong>🎯 Modelo de Negocio:</strong> {project.businessModel}
                </div>
              )}
            </div>

            {/* Tech Stack */}
            <div className="section" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🛠️ Tech Stack</h2>
              <div className="tech-stack" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-badge" style={{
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
              {project.uiLibrary && (
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                  <strong>UI Library:</strong> {project.uiLibrary}
                </p>
              )}
            </div>

            {/* Skills */}
            <div className="section" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🎯 Skills Demostrados</h2>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {project.skills.map((skill) => (
                  <li key={skill} style={{ 
                    padding: '0.75rem 0', 
                    borderBottom: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{ color: 'var(--secondary)' }}>✅</span> {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Documentación del Proyecto */}
            <div className="section" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>📚 Documentación</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <a href={project.links.readme} target="_blank" rel="noopener" className="doc-card" style={{
                  background: 'var(--bg-secondary)',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  color: 'inherit',
                  border: '1px solid var(--border)',
                  transition: 'all 0.3s'
                }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>📄 README</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Documentación principal del proyecto</p>
                </a>
                
                <a href={project.links.decisions} target="_blank" rel="noopener" className="doc-card" style={{
                  background: 'var(--bg-secondary)',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  color: 'inherit',
                  border: '1px solid var(--border)',
                  transition: 'all 0.3s'
                }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>🧠 Decision Log</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Decisiones técnicas (ADRs)</p>
                </a>
                
                <a href={project.links.challenges} target="_blank" rel="noopener" className="doc-card" style={{
                  background: 'var(--bg-secondary)',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  color: 'inherit',
                  border: '1px solid var(--border)',
                  transition: 'all 0.3s'
                }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>🧗 Challenges</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Retos superados</p>
                </a>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Sidebar */}
          <div className="project-sidebar">
            {/* Métricas */}
            <div className="card" style={{ 
              background: 'var(--bg-secondary)', 
              padding: '1.5rem', 
              borderRadius: 'var(--radius-lg)',
              marginBottom: '1.5rem'
            }}>
              <h3 style={{ marginBottom: '1rem' }}>📊 Métricas</h3>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary)' }}>
                  {project.metrics.linesOfCode.toLocaleString()}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  Líneas de Código
                </div>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: '600' }}>
                  {project.metrics.timeSpent}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  Tiempo de Desarrollo
                </div>
              </div>
              {project.metrics.performanceGain && (
                <div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--secondary)' }}>
                    {project.metrics.performanceGain}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    Mejora de Performance
                  </div>
                </div>
              )}
            </div>

            {/* Estado */}
            <div className="card" style={{ 
              background: 'var(--bg-secondary)', 
              padding: '1.5rem', 
              borderRadius: 'var(--radius-lg)',
              marginBottom: '1.5rem'
            }}>
              <h3 style={{ marginBottom: '1rem' }}>📁 Estado</h3>
              <span className={`status-badge status-${project.status}`} style={{
                display: 'inline-block',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: '600',
                background: project.status === 'completed' ? 'rgba(16, 185, 129, 0.2)' : 
                           project.status === 'in-progress' ? 'rgba(245, 158, 11, 0.2)' : 
                           'rgba(148, 163, 184, 0.2)',
                color: project.status === 'completed' ? '#10b981' : 
                      project.status === 'in-progress' ? '#f59e0b' : 
                      '#94a3b8'
              }}>
                {project.status === 'completed' ? '✅ Completado' : 
                 project.status === 'in-progress' ? '🔄 En Progreso' : 
                 '⏳ Planeado'}
              </span>
            </div>

            {/* Enlaces */}
            <div className="card" style={{ 
              background: 'var(--bg-secondary)', 
              padding: '1.5rem', 
              borderRadius: 'var(--radius-lg)'
            }}>
              <h3 style={{ marginBottom: '1rem' }}>🔗 Enlaces</h3>
              
              {project.links.repo && (
                <a href={project.links.repo} target="_blank" rel="noopener" 
                   style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 0', color: 'var(--primary)', textDecoration: 'none', borderBottom: '1px solid var(--border)' }}>
                  <span>💻</span>
                  <span>Ver en GitHub →</span>
                </a>
              )}
              
              <a href={project.links.readme} target="_blank" rel="noopener" 
                 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 0', color: 'var(--primary)', textDecoration: 'none', borderBottom: '1px solid var(--border)' }}>
                <span>📄</span>
                <span>README.md →</span>
              </a>
              
              <a href={project.links.decisions} target="_blank" rel="noopener" 
                 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 0', color: 'var(--primary)', textDecoration: 'none', borderBottom: '1px solid var(--border)' }}>
                <span>🧠</span>
                <span>Decision Log →</span>
              </a>
              
              <a href={project.links.challenges} target="_blank" rel="noopener" 
                 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 0', color: 'var(--primary)', textDecoration: 'none' }}>
                <span>🧗</span>
                <span>Challenges →</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}