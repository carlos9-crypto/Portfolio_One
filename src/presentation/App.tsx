import { projects } from './pages/Projects/projects';
import { ProjectDetail } from './pages/Projects/ProjectDetail';
import { ProjectCode } from './pages/Projects/ProjectCode';
import { ProjectReadme } from './pages/Projects/ProjectReadme';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import type { JSX } from 'react';

function App(): JSX.Element {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navbar">
          <div className="navbar-brand">
            <Link to="/">
              <span>🔄 the_Change</span>
            </Link>
          </div>
          <ul className="navbar-menu">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/projects">Proyectos</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
          <div className="navbar-actions">
            <button 
              onClick={toggleTheme}
              className="btn btn-secondary"
              style={{ padding: '0.5rem 1rem' }}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/projects/:id/code" element={<ProjectCode />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/projects/:id/readme" element={<ProjectReadme />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 the_Change - Documentando el Cambio, una Decisión a la Vez</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

// ========================================
// HOME PAGE
// ========================================
function Home(): JSX.Element {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="badge">🚀 Building in Public 2026</div>
        
        <h1 className="hero-title">
          <span className="title-line">Documentando el</span>
          <span className="title-line highlight-text">Cambio</span>
          <span className="title-line">una decisión a la vez</span>
        </h1>
        
        <p className="tagline">
          Laboratorio vivo de ingeniería, errores, aprendizajes y evolución técnica.
        </p>
        
        <div className="cta-buttons">
          <Link to="/projects" className="btn btn-primary">
            Ver Proyectos
          </Link>
          <a 
            href="https://github.com/carlos9-crypto" 
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

// ========================================
// PROJECTS PAGE
// ========================================
function Projects(): JSX.Element {
  const getStatusText = (status: string): string => {
    switch (status) {
      case 'completed': return '✅ Completado';
      case 'in-progress': return '🔄 En Progreso';
      case 'planned': return '⏳ Planeado';
      default: return status;
    }
  };

  const getStatusClass = (status: string): string => {
    return `status-${status}`;
  };

  return (
    <section className="projects-section">
      <div className="container">
        <h1 className="section-title">
          <span>📁</span> Mis Proyectos
        </h1>
        <p className="section-subtitle">
          {projects.length} proyectos que demuestran evolución técnica.
        </p>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <Link 
              to={`/projects/${project.id}`} 
              key={project.id} 
              className="project-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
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
                
                <div className="project-metrics">
                  <div className="metric">
                    <span className="metric-value">{project.metrics.linesOfCode}</span>
                    <span className="metric-label">Líneas</span>
                  </div>
                  <div className="metric">
                    <span className="metric-value">{project.metrics.timeSpent}</span>
                    <span className="metric-label">Tiempo</span>
                  </div>
                </div>
                
                <div className="project-links">
                  <span className="project-link">
                    Ver Detalles →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ========================================
// ABOUT PAGE
// ========================================
function About(): JSX.Element {
  return (
    <section className="about-section">
      <div className="container">
        <h1 className="section-title">
          <span>👋</span> Sobre Mí
        </h1>
        
        <div className="about-content">
          <p>
            Carlos Eduardo Alvarez Diaz - Developer con 5 años de experiencia construyendo software de calidad.
            Apasionado por la arquitectura limpia, las buenas practicas y el aprendizaje continuo.
          </p>
          
          <p>
            Me especializo en backend, frontend, full-stack
            y creo firmemente en documentar cada decision tecnica para crear un Cambio
            de conocimiento compartido
          </p>
          
          <h2>🎯 Misión</h2>
          <p>
            Construir software que resuelva problemas reales, documentando el proceso 
            de aprendizaje y compartiendo conocimiento con la comunidad.
          </p>
          
          <h2>🛠️ Tech Stack</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Frontend</h3>
              <ul>
                <li>React + TypeScript</li>
                <li>Next.js</li>
                <li>Tailwind CSS</li>
                <li>HTML5/CSS3</li>
              </ul>
            </div>
            
            <div className="skill-card">
              <h3>Backend</h3>
              <ul>
                <li>Node.js</li>
                <li>TypeScript</li>
                <li>PostgreSQL</li>
                <li>Redis</li>
              </ul>
            </div>
            
            <div className="skill-card">
              <h3>DevOps</h3>
              <ul>
                <li>Docker</li>
                <li>GitHub Actions</li>
                <li>CI/CD</li>
                <li>Linux</li>
              </ul>
            </div>
            
            <div className="skill-card">
              <h3>Arquitectura</h3>
              <ul>
                <li>Clean Architecture</li>
                <li>DDD</li>
                <li>Microservicios</li>
                <li>Event-Driven</li>
              </ul>
            </div>
          </div>
          
          <h2>📫 Contacto</h2>
          <div className="contact-info">
            <p>
              📧 Email: <a href="mailto:carloseduardoalvarezdiaz9@gmail.com">carloseduardoalvarezdiaz9@gmail.com</a>
            </p>
            <p>
              💼 LinkedIn: <a href="https://linkedin.com/in/tu-perfil" target="_blank" rel="noopener">linkedin.com/in/tu-perfil</a>
            </p>
            <p>
              🐙 GitHub: <a href="https://github.com/carlos9-crypto" target="_blank" rel="noopener">github.com/carlos9-crypto</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;