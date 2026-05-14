import { useParams, Link } from 'react-router-dom';
import type { JSX } from 'react';

export function ProjectCode(): JSX.Element {
  const { id } = useParams<{ id: string }>();

  return (
    <section className="project-code" style={{ padding: '4rem 2rem' }}>
      <div className="container">
        <Link to="/projects" className="back-link" style={{ marginBottom: '2rem', display: 'inline-block' }}>
          ← Volver a Proyectos
        </Link>

        <h1>Código de {id}</h1>
        
        <div className="code-viewer" style={{ 
          background: 'var(--bg-secondary)', 
          padding: '2rem', 
          borderRadius: 'var(--radius-lg)',
          fontFamily: 'monospace',
          overflow: 'auto'
        }}>
          <p>El código fuente está disponible en:</p>
          <code style={{ 
            display: 'block', 
            padding: '1rem', 
            background: 'var(--bg-primary)',
            borderRadius: 'var(--radius-md)',
            marginTop: '1rem'
          }}>
            /projects/{id}/src/
          </code>
          
          <p style={{ marginTop: '2rem', color: 'var(--text-secondary)' }}>
            💡 Para ver el código completo, navega por la estructura de carpetas en GitHub o clona el repositorio.
          </p>
        </div>
      </div>
    </section>
  );
}