<script>
  import logoImg from './lib/assets/logo_upcode.png';
  import sliderImg from './lib/assets/slider-img.png';
  import personajeTech from './lib/assets/personaje-tecnologico.png';
  import serviciosImg from './lib/assets/servicios.jpg';
  
  let isMenuOpen = false;
  let currentYear = new Date().getFullYear();
  
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }
  
  function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    isMenuOpen = false;
  }
</script>

<div class="app">
  <!-- Navbar estilo Apple -->
  <nav class="navbar">
    <div class="nav-content">
      <div class="nav-brand">
        <img src={logoImg} alt="UpCode" class="logo" />
      </div>
      
      <div class="nav-menu" class:active={isMenuOpen}>
        <button on:click={() => scrollToSection('inicio')}>Inicio</button>
        <button on:click={() => scrollToSection('somos')}>Nosotros</button>
        <button on:click={() => scrollToSection('servicios')}>Servicios</button>
        <button on:click={() => scrollToSection('proyectos')}>Proyectos</button>
        <!-- <button on:click={() => scrollToSection('trabajar')}>Careers</button> -->
        <button on:click={() => scrollToSection('contacto')}>Contacto</button>
      </div>
      
      <button class="menu-toggle" on:click={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>
  
  <!-- Hero Section - Diseño Dinámico con elementos flotantes -->
  <section class="hero" id="inicio">
    <div class="hero-container">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            El futuro de tu
            <span class="highlight">negocio</span>
            comienza aquí
          </h1>
          <p class="hero-subtitle">
            Transformamos ideas en experiencias digitales extraordinarias. 
            Desarrollo web de clase mundial con tecnologías de vanguardia.
          </p>
          <div class="hero-cta">
            <button class="cta-primary" on:click={() => scrollToSection('contacto')}>
              Comenzar proyecto
            </button>
            <button class="cta-secondary" on:click={() => scrollToSection('servicios')}>
              Ver servicios
            </button>
          </div>
        </div>
      </div>
      
      <div class="hero-visual">
        <!-- Dispositivo principal isométrico -->
        <div class="main-device">
          <div class="device-screen">
            <div class="screen-content">
              <div class="screen-header">
                <div class="screen-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
              <div class="screen-body">
                <div class="code-line"></div>
                <div class="code-line short"></div>
                <div class="code-line"></div>
                <div class="ui-element"></div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Elementos flotantes -->
        <div class="floating-elements">
          <!-- Tecnologías flotantes -->
          <div class="float-tech tech-1">
            <div class="tech-icon">⚛️</div>
            <span>React</span>
          </div>
          
          <div class="float-tech tech-2">
            <div class="tech-icon">🟢</div>
            <span>Node.js</span>
          </div>
          
          <div class="float-tech tech-3">
            <div class="tech-icon">🔷</div>
            <span>TypeScript</span>
          </div>
          
          <div class="float-tech tech-4">
            <div class="tech-icon">☁️</div>
            <span>AWS</span>
          </div>
          
          <!-- Formas geométricas flotantes -->
          <div class="geometric-shape shape-1"></div>
          <div class="geometric-shape shape-2"></div>
          <div class="geometric-shape shape-3"></div>
          
          <!-- Partículas de código -->
          <div class="code-particle particle-1">&lt;/&gt;</div>
          <div class="code-particle particle-2">&#123;&#125;</div>
          <div class="code-particle particle-3">API</div>
          
          <!-- Líneas de conexión -->
          <div class="connection-line line-1"></div>
          <div class="connection-line line-2"></div>
        </div>
        
        <!-- Efecto de fondo con partículas -->
        <div class="hero-background">
          <div class="bg-particle"></div>
          <div class="bg-particle"></div>
          <div class="bg-particle"></div>
          <div class="bg-particle"></div>
          <div class="bg-particle"></div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Sección Quiénes Somos - Estilo Apple -->
  <section class="section-dark" id="somos">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Innovación que transforma</h2>
        <p class="section-subtitle">
          Somos arquitectos digitales que construyen el futuro de los negocios
        </p>
      </div>
      
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🚀</div>
          <h3>Tecnología de Vanguardia</h3>
          <p>Utilizamos las tecnologías más avanzadas para crear soluciones que destacan en el mercado digital</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>Desarrollo Ágil</h3>
          <p>Metodologías ágiles que garantizan entregas rápidas sin comprometer la calidad del producto final</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h3>Enfoque Estratégico</h3>
          <p>Cada proyecto es único. Desarrollamos estrategias personalizadas para maximizar el ROI de nuestros clientes</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">🛡️</div>
          <h3>Seguridad Premium</h3>
          <p>Implementamos los más altos estándares de seguridad para proteger la información de tu empresa</p>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Servicios Section -->
  <section class="section-light" id="servicios">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title dark">Servicios que impulsan resultados</h2>
        <p class="section-subtitle dark">
          Soluciones completas para llevar tu negocio al siguiente nivel
        </p>
      </div>
      
      <div class="services-grid">
        <div class="service-card">
          <div class="service-header">
            <h3>Desarrollo Web</h3>
            <div class="service-price">Desde $2,500</div>
          </div>
          <ul class="service-features">
            <li>Sitios web responsive y modernos</li>
            <li>E-commerce personalizado</li>
            <li>Aplicaciones web progresivas (PWA)</li>
            <li>Optimización SEO incluida</li>
            <li>Hosting y mantenimiento</li>
          </ul>
          <button class="service-cta">Solicitar cotización</button>
        </div>
        
        <div class="service-card featured">
          <div class="service-badge">Más Popular</div>
          <div class="service-header">
            <h3>Aplicaciones Móviles</h3>
            <div class="service-price">Desde $5,000</div>
          </div>
          <ul class="service-features">
            <li>Apps nativas iOS y Android</li>
            <li>Aplicaciones híbridas</li>
            <li>Integración con APIs</li>
            <li>Dashboard administrativo</li>
            <li>Publicación en stores</li>
          </ul>
          <button class="service-cta primary">Empezar ahora</button>
        </div>
        
        <div class="service-card">
          <div class="service-header">
            <h3>Plataformas Educativas</h3>
            <div class="service-price">Desde $3,500</div>
          </div>
          <ul class="service-features">
            <li>Sistemas para giras de estudio</li>
            <li>Plataformas de gestión académica</li>
            <li>Módulos de inscripción y pagos</li>
            <li>Seguimiento de actividades</li>
            <li>App móvil para estudiantes</li>
          </ul>
          <button class="service-cta">Descubrir más</button>
        </div>
        
        <div class="service-card">
          <div class="service-header">
            <h3>AgriTech Solutions</h3>
            <div class="service-price">Desde $4,200</div>
          </div>
          <ul class="service-features">
            <li>Plataformas para gestión agrícola</li>
            <li>Control de cultivos y cosechas</li>
            <li>Trazabilidad de productos</li>
            <li>Análisis de datos climáticos</li>
            <li>Marketplace para productores</li>
          </ul>
          <button class="service-cta">Explorar soluciones</button>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Proyectos Destacados -->
  <section class="section-dark" id="proyectos">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Proyectos que inspiran</h2>
        <p class="section-subtitle">
          Casos de éxito que demuestran nuestro compromiso con la excelencia
        </p>
      </div>
      
      <div class="projects-showcase">
        <div class="project-card">
          <div class="project-image">
            <div class="project-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
          </div>
          <div class="project-info">
            <h3>APIs REST Enterprise</h3>
            <p>Arquitectura escalable con ASP.NET Core 9, manejando +1M requests/día con alta disponibilidad</p>
            <div class="project-tech">
              <span>ASP.NET Core 9</span>
              <span>SQL Server</span>
              <span>AWS ECS</span>
            </div>
          </div>
        </div>
        
        <div class="project-card">
          <div class="project-image">
            <div class="project-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
                <path d="M2 12h20"/>
              </svg>
            </div>
          </div>
          <div class="project-info">
            <h3>Frontend Corporativo NextJS</h3>
            <p>Plataforma web con TypeScript, SSR optimizado y integración completa con microservicios</p>
            <div class="project-tech">
              <span>Next.js 14</span>
              <span>TypeScript</span>
              <span>PostgreSQL</span>
            </div>
          </div>
        </div>
        
        <div class="project-card">
          <div class="project-image">
            <div class="project-placeholder">�</div>
            <div class="project-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
                <path d="M12 18h.01"/>
              </svg>
            </div>
          </div>
          <div class="project-info">
            <h3>Ecosistema Móvil Integrado</h3>
            <p>Apps nativas con integración multi-API, autenticación OAuth2 y sincronización en tiempo real</p>
            <div class="project-tech">
              <span>React Native</span>
              <span>API Gateway</span>
              <span>Redis Cache</span>
            </div>
          </div>
        </div>
        
        <div class="project-card">
          <div class="project-image">
            <div class="project-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
              </svg>
            </div>
          </div>
          <div class="project-info">
            <h3>Infraestructura AWS Cloud</h3>
            <p>Soluciones completas en la nube: EC2, RDS, S3, CloudFront con monitoreo 24/7 y CI/CD automatizado</p>
            <div class="project-tech">
              <span>AWS Services</span>
              <span>Docker</span>
              <span>Terraform</span>
            </div>
          </div>
        </div>
        
        <div class="project-card">
          <div class="project-image">
            <div class="project-placeholder">�</div>
            <div class="project-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
          </div>
          <div class="project-info">
            <h3>Mantenimiento & DevOps</h3>
            <p>Servicios de mantenimiento continuo, actualizaciones de seguridad y optimización de performance en AWS</p>
            <div class="project-tech">
              <span>CloudWatch</span>
              <span>Auto Scaling</span>
              <span>Load Balancer</span>
            </div>
          </div>
        </div>
        
        <!-- Motores de Base de Datos - OCULTA TEMPORALMENTE -->
        <!-- 
        <div class="project-card">
          <div class="project-image">
            <div class="project-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
                <path d="M9 9h6v6H9z"/>
                <path d="m9 1 6 6-6 6"/>
              </svg>
            </div>
          </div>
          <div class="project-info">
            <h3>Motores de Base de Datos</h3>
            <p>Diseño y optimización de bases de datos SQL Server y PostgreSQL con replicación y backup automático</p>
            <div class="project-tech">
              <span>SQL Server</span>
              <span>PostgreSQL</span>
              <span>RDS</span>
            </div>
          </div>
        </div>
        -->
        
        <div class="project-card">
          <div class="project-image">
            <div class="project-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.342a2 2 0 0 0-.602-1.43L16.138 3.65A2 2 0 0 0 14.708 3H6a2 2 0 0 0-2 2z"/>
                <path d="M14 3v4a2 2 0 0 0 2 2h4"/>
                <path d="M9 13h6"/>
                <path d="M9 17h3"/>
              </svg>
            </div>
          </div>
          <div class="project-info">
            <h3>Automatización Empresarial N8N</h3>
            <p>Workflows inteligentes que conectan sistemas, automatizan procesos y optimizan operaciones empresariales complejas</p>
            <div class="project-tech">
              <span>N8N Platform</span>
              <span>API Integration</span>
              <span>Workflow Engine</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Trabajar con Nosotros - OCULTA TEMPORALMENTE -->
  <!-- 
  <section class="section-light" id="trabajar">
    <div class="container">
      <div class="careers-content">
        <div class="careers-text">
          <h2 class="section-title dark">Únete al equipo del futuro</h2>
          <p class="careers-description">
            Buscamos talentos apasionados por la tecnología que quieran crear 
            productos extraordinarios y hacer historia en el mundo digital.
          </p>
          
          <div class="careers-benefits">
            <div class="benefit">
              <span class="benefit-icon">💻</span>
              <span>Trabajo remoto flexible</span>
            </div>
            <div class="benefit">
              <span class="benefit-icon">🚀</span>
              <span>Proyectos innovadores</span>
            </div>
            <div class="benefit">
              <span class="benefit-icon">📚</span>
              <span>Capacitación continua</span>
            </div>
            <div class="benefit">
              <span class="benefit-icon">🎯</span>
              <span>Crecimiento profesional</span>
            </div>
          </div>
          
          <button class="cta-primary">Ver posiciones abiertas</button>
        </div>
        
        <div class="careers-image">
          <img src={personajeTech} alt="Únete a UpCode" />
        </div>
      </div>
    </div>
  </section>
  -->
  
  <!-- Contacto -->
  <section class="section-light" id="contacto">
    <div class="container">
      <div class="contact-content">
        <div class="contact-info">
          <h2 class="section-title dark">¿Listo para transformar tu <span class="highlight">negocio</span>?</h2>
          <p class="section-subtitle dark">Cuéntanos sobre tu proyecto y te ayudaremos a hacerlo realidad</p>
          
          <div class="contact-methods">
            <div class="contact-method">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-10 5L2 7"/>
                </svg>
              </div>
              <div>
                <h4>Email</h4>
                <p>hello@upcode.cl</p>
              </div>
            </div>
            
            <div class="contact-method">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <h4>WhatsApp</h4>
                <p>+56 9 1234 5678</p>
              </div>
            </div>
            
            <div class="contact-method">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <h4>Ubicación</h4>
                <p>Santiago, Chile</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="contact-form">
          <form>
            <div class="form-group">
              <input type="text" placeholder="Nombre completo" required />
            </div>
            <div class="form-group">
              <input type="email" placeholder="Email corporativo" required />
            </div>
            <div class="form-group">
              <input type="text" placeholder="Empresa" />
            </div>
            <div class="form-group">
              <select required>
                <option value="">Tipo de proyecto</option>
                <option value="web">Sitio Web</option>
                <option value="app">Aplicación Móvil</option>
                <option value="ecommerce">E-commerce</option>
                <option value="consulting">Consultoría</option>
              </select>
            </div>
            <div class="form-group">
              <textarea placeholder="Cuéntanos sobre tu proyecto..." rows="5"></textarea>
            </div>
            <button type="submit" class="form-submit">Enviar proyecto</button>
          </form>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Footer Premium Apple-inspired -->
  <footer class="footer">
    <div class="footer-bg-effects">
      <div class="footer-particle"></div>
      <div class="footer-particle"></div>
      <div class="footer-particle"></div>
      <div class="footer-glow"></div>
    </div>
    
    <div class="container">
      <div class="footer-content">
        <!-- Sección principal con logo y descripción -->
        <div class="footer-brand">
          <div class="footer-logo-container">
            <img src={logoImg} alt="UpCode" class="footer-logo" />
            <div class="logo-glow"></div>
          </div>
          <h3>Innovación sin límites</h3>
          <p>Transformando ideas en realidades digitales desde {currentYear}</p>
          
          <!-- Social Links con iconos modernos -->
          <div class="social-links">
            <a href="#" class="social-link" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19S5.19 5.95 5.19 6.88A1.69 1.69 0 0 0 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"/>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z"/>
              </svg>
            </a>
          </div>
        </div>
        
        <!-- Grid de enlaces organizados -->
        <div class="footer-links">
          <div class="footer-section">
            <h4>Servicios</h4>
            <div class="footer-links-group">
              <a href="#servicios" class="footer-link">
                <span class="link-icon">🌐</span>
                Desarrollo Web
              </a>
              <a href="#servicios" class="footer-link">
                <span class="link-icon">📱</span>
                Apps Móviles
              </a>
              <a href="#servicios" class="footer-link">
                <span class="link-icon">🎓</span>
                Plataformas Educativas
              </a>
              <a href="#servicios" class="footer-link">
                <span class="link-icon">🌾</span>
                AgriTech Solutions
              </a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Empresa</h4>
            <div class="footer-links-group">
              <a href="#somos" class="footer-link">
                <span class="link-icon">👥</span>
                Sobre Nosotros
              </a>
              <!-- <a href="#trabajar" class="footer-link">
                <span class="link-icon">💼</span>
                Careers
              </a> -->
              <a href="#proyectos" class="footer-link">
                <span class="link-icon">🎯</span>
                Portafolio
              </a>
              <a href="#contacto" class="footer-link">
                <span class="link-icon">📞</span>
                Contacto
              </a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Recursos</h4>
            <div class="footer-links-group">
              <a href="#" class="footer-link">
                <span class="link-icon">📚</span>
                Blog
              </a>
              <a href="#" class="footer-link">
                <span class="link-icon">🛠️</span>
                Herramientas
              </a>
              <a href="#" class="footer-link">
                <span class="link-icon">📊</span>
                Casos de Estudio
              </a>
              <a href="#" class="footer-link">
                <span class="link-icon">🎨</span>
                Design System
              </a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Legal</h4>
            <div class="footer-links-group">
              <a href="#" class="footer-link">
                <span class="link-icon">🔒</span>
                Privacidad
              </a>
              <a href="#" class="footer-link">
                <span class="link-icon">📋</span>
                Términos
              </a>
              <a href="#" class="footer-link">
                <span class="link-icon">🍪</span>
                Cookies
              </a>
              <a href="#" class="footer-link">
                <span class="link-icon">⚖️</span>
                Licencias
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Línea divisoria con efecto glassmorphism -->
      <div class="footer-divider"></div>
      
      <!-- Bottom section mejorado -->
      <div class="footer-bottom">
        <div class="footer-bottom-content">
          <p class="copyright">
            &copy; {currentYear} <span class="highlight-text">UpCode</span>. 
            Todos los derechos reservados.
          </p>
          <div class="footer-badges">
            <span class="badge">Hecho con 💙 en Chile</span>
            <span class="badge">Innovación · Calidad · Excelencia</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</div>

<style>
  .app {
    width: 100%;
    min-height: 100vh;
  }
  

  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  .app {
    width: 100%;
    min-height: 100vh;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    scroll-behavior: smooth;
  }
  
  /* Animaciones globales */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  @keyframes glow {
    0%, 100% {
      box-shadow: 0 0 5px var(--upcode-orange);
    }
    50% {
      box-shadow: 0 0 20px var(--upcode-orange), 0 0 30px var(--upcode-orange);
    }
  }
  
  @keyframes pulse-glow {
    0%, 100% {
      color: var(--upcode-orange);
      text-shadow: 0 0 5px rgba(241, 140, 25, 0.3);
    }
    50% {
      color: var(--upcode-orange-light);
      text-shadow: 
        0 0 10px rgba(241, 140, 25, 0.6),
        0 0 20px rgba(241, 140, 25, 0.4),
        0 0 30px rgba(241, 140, 25, 0.2);
    }
  }
  
  /* Navbar */
  .navbar {
    position: fixed;
    top: 0;
    width: 100%;
    background: rgba(0, 0, 0, 0.95);
    backdrop-filter: blur(20px);
    z-index: 1000;
    padding: 1rem 2rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;
    animation: fadeIn 0.8s ease-out;
  }
  
  .nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .logo {
    height: 40px;
    width: auto;
    transition: transform 0.3s ease;
  }
  
  .logo:hover {
    transform: scale(1.05);
  }
  
  .nav-menu {
    display: flex;
    gap: 2rem;
  }
  
  .nav-menu a {
    text-decoration: none;
    color: rgba(255, 255, 255, 0.9);
    font-weight: 500;
    position: relative;
    padding: 0.5rem 0;
    transition: all 0.3s ease;
  }
  
  .nav-menu a::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--upcode-orange);
    transition: width 0.3s ease;
  }
  
  .nav-menu a:hover {
    color: var(--upcode-orange);
    transform: translateY(-2px);
  }
  
  .nav-menu a:hover::after {
    width: 100%;
  }
  
  .menu-toggle {
    display: none;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
  }
  
  /* === HERO SECTION DINÁMICO === */
  .hero {
    min-height: 100vh;
    background: linear-gradient(135deg, var(--dark-bg) 0%, var(--upcode-blue) 30%, var(--upcode-orange) 100%);
    display: flex;
    align-items: center;
    padding-top: 100px;
    position: relative;
    overflow: hidden;
  }
  
  .hero::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, rgba(241, 140, 25, 0.1) 0%, transparent 50%), 
                radial-gradient(circle at 80% 20%, rgba(9, 32, 63, 0.1) 0%, transparent 50%);
    animation: float 8s ease-in-out infinite;
  }
  
  .hero-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 2rem;
    position: relative;
    z-index: 2;
  }
  
  .hero-content {
    animation: fadeInUp 1s ease-out;
  }
  
  .hero-text {
    position: relative;
    z-index: 3;
  }
  
  .hero-title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    color: white;
    margin-bottom: 1.5rem;
    line-height: 1.1;
    font-weight: 700;
    letter-spacing: -0.02em;
    animation: fadeInUp 1.2s ease-out 0.3s both;
  }
  
  .highlight {
    color: var(--upcode-orange);
    font-weight: 700;
    animation: pulse-glow 2.5s ease-in-out infinite;
  }
  
  .hero-subtitle {
    font-size: 1.25rem;
    color: rgba(255, 255, 255, 0.85);
    margin-bottom: 2.5rem;
    line-height: 1.6;
    animation: fadeInUp 1.4s ease-out 0.6s both;
  }
  
  .hero-cta {
    display: flex;
    gap: 1rem;
    animation: fadeInUp 1.6s ease-out 0.8s both;
  }
  
  .cta-primary, .cta-secondary {
    padding: 1rem 2rem;
    border-radius: 50px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  
  .cta-primary {
    background: var(--upcode-orange);
    color: white;
    border: 2px solid var(--upcode-orange);
  }
  
  .cta-secondary {
    background: transparent;
    color: var(--upcode-orange-light);
    border: 2px solid var(--upcode-orange);
    position: relative;
    overflow: hidden;
    box-shadow: 0 0 0 1px rgba(241, 140, 25, 0.5), 0 2px 12px rgba(241, 140, 25, 0.25);
    text-shadow: 0 0 10px rgba(245, 168, 67, 0.4);
    font-weight: 700;
  }
  
  .cta-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(241, 140, 25, 0.4);
  }
  
  .cta-secondary:hover {
    background: var(--upcode-blue);
    color: white;
    border-color: white;
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(9, 32, 63, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.8);
  }
  
  /* === ELEMENTOS VISUALES FLOTANTES === */
  .hero-visual {
    position: relative;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  /* Dispositivo principal isométrico */
  .main-device {
    position: relative;
    width: 400px;
    height: 300px;
    background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
    border-radius: 20px;
    transform: perspective(1000px) rotateX(10deg) rotateY(-15deg);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
    animation: floatDevice 6s ease-in-out infinite;
    z-index: 2;
  }
  
  @keyframes floatDevice {
    0%, 100% { transform: perspective(1000px) rotateX(10deg) rotateY(-15deg) translateY(0px); }
    50% { transform: perspective(1000px) rotateX(10deg) rotateY(-15deg) translateY(-20px); }
  }
  
  .device-screen {
    margin: 20px;
    height: calc(100% - 40px);
    background: linear-gradient(135deg, var(--upcode-blue), var(--upcode-orange));
    border-radius: 10px;
    overflow: hidden;
    position: relative;
  }
  
  .screen-content {
    padding: 15px;
    height: 100%;
  }
  
  .screen-header {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
  }
  
  .screen-dots {
    display: flex;
    gap: 5px;
  }
  
  .screen-dots span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.7);
  }
  
  .screen-body {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .code-line {
    height: 8px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 4px;
    animation: pulse 2s ease-in-out infinite;
  }
  
  .code-line.short {
    width: 60%;
  }
  
  .ui-element {
    width: 80px;
    height: 40px;
    background: var(--upcode-orange);
    border-radius: 8px;
    margin-top: 15px;
    animation: glow 3s ease-in-out infinite;
  }
  
  /* === ELEMENTOS FLOTANTES === */
  .floating-elements {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  
  /* Tecnologías flotantes */
  .float-tech {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    padding: 12px 16px;
    border-radius: 50px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: white;
    font-size: 0.9rem;
    font-weight: 500;
    animation: floatUp 4s ease-in-out infinite;
  }
  
  .tech-1 {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
  }
  
  .tech-2 {
    top: 60%;
    left: 20%;
    animation-delay: 1s;
  }
  
  .tech-3 {
    top: 30%;
    right: 10%;
    animation-delay: 2s;
  }
  
  .tech-4 {
    top: 70%;
    right: 15%;
    animation-delay: 3s;
  }
  
  .tech-icon {
    font-size: 1.2rem;
  }
  
  @keyframes floatUp {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(2deg); }
  }
  
  /* Formas geométricas */
  .geometric-shape {
    position: absolute;
    background: linear-gradient(45deg, var(--upcode-orange), var(--upcode-orange-light));
    animation: rotate 10s linear infinite;
  }
  
  .shape-1 {
    width: 60px;
    height: 60px;
    top: 15%;
    left: 60%;
    border-radius: 10px;
    animation-delay: 0s;
  }
  
  .shape-2 {
    width: 40px;
    height: 40px;
    top: 80%;
    left: 70%;
    border-radius: 50%;
    animation-delay: 2s;
  }
  
  .shape-3 {
    width: 30px;
    height: 30px;
    top: 40%;
    left: 5%;
    transform: rotate(45deg);
    animation-delay: 4s;
  }
  
  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  /* Partículas de código */
  .code-particle {
    position: absolute;
    color: var(--upcode-orange);
    font-family: 'Courier New', monospace;
    font-weight: bold;
    font-size: 1.5rem;
    animation: codeFloat 6s ease-in-out infinite;
  }
  
  .particle-1 {
    top: 25%;
    left: 80%;
    animation-delay: 1s;
  }
  
  .particle-2 {
    top: 75%;
    left: 10%;
    animation-delay: 3s;
  }
  
  .particle-3 {
    top: 50%;
    right: 5%;
    animation-delay: 5s;
  }
  
  @keyframes codeFloat {
    0%, 100% { 
      transform: translateY(0px) scale(1); 
      opacity: 0.7; 
    }
    50% { 
      transform: translateY(-25px) scale(1.1); 
      opacity: 1; 
    }
  }
  
  /* Líneas de conexión */
  .connection-line {
    position: absolute;
    background: linear-gradient(90deg, transparent, var(--upcode-orange), transparent);
    height: 2px;
    animation: lineMove 8s ease-in-out infinite;
  }
  
  .line-1 {
    top: 35%;
    left: 25%;
    width: 150px;
    transform: rotate(25deg);
  }
  
  .line-2 {
    top: 65%;
    right: 25%;
    width: 120px;
    transform: rotate(-45deg);
    animation-delay: 4s;
  }
  
  @keyframes lineMove {
    0%, 100% { opacity: 0; transform: scaleX(0); }
    50% { opacity: 1; transform: scaleX(1); }
  }
  
  /* Partículas de fondo */
  .hero-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  
  .bg-particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: var(--upcode-orange);
    border-radius: 50%;
    animation: bgFloat 15s ease-in-out infinite;
  }
  
  .bg-particle:nth-child(1) { top: 20%; left: 15%; animation-delay: 0s; }
  .bg-particle:nth-child(2) { top: 60%; left: 85%; animation-delay: 3s; }
  .bg-particle:nth-child(3) { top: 80%; left: 25%; animation-delay: 6s; }
  .bg-particle:nth-child(4) { top: 30%; left: 75%; animation-delay: 9s; }
  .bg-particle:nth-child(5) { top: 90%; left: 50%; animation-delay: 12s; }
  
  @keyframes bgFloat {
    0%, 100% { 
      transform: translateY(0px); 
      opacity: 0.3; 
    }
    50% { 
      transform: translateY(-100px); 
      opacity: 1; 
    }
  }

  /* Secciones */
  .section {
    padding: 5rem 0;
  }
  
  .section:nth-child(even) {
    background: #f8f9fa;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    text-align: center;
  }
  
  .section h2 {
    font-size: 2.5rem;
    color: #333;
    margin-bottom: 1rem;
  }
  
  .section p {
    font-size: 1.2rem;
    color: #666;
    max-width: 800px;
    margin: 0 auto;
  }
  
  /* Footer */
  .footer {
    background: #333;
    color: white;
    padding: 2rem 0;
    text-align: center;
  }
  
  /* === VARIABLES CSS === */
  :global(:root) {
    --upcode-blue: #09203f;
    --upcode-blue-light: #1a3a5f;
    --upcode-blue-dark: #051729;
    --upcode-orange: #f18c19;
    --upcode-orange-light: #f5a843;
    --upcode-orange-dark: #d67514;
    --dark-bg: #000000;
    --dark-bg-light: #1a1a1a;
    --dark-bg-section: #111111;
    --text-primary: #f5f5f7;
    --text-secondary: #86868b;
    --light-bg: #f5f5f7;
    --light-text: #1d1d1f;
    --text-dark: #1d1d1f;
    --text-secondary-dark: #6e6e73;
    --border-light: rgba(255, 255, 255, 0.1);
    --glass-bg: rgba(255, 255, 255, 0.05);
    --shadow-soft: 0 10px 50px rgba(0, 0, 0, 0.2);
  }
  
  :global(body) {
    background: var(--dark-bg);
    color: var(--text-primary);
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif;
    line-height: 1.6;
    scroll-behavior: smooth;
    overflow-x: hidden;
  }
  
  .app {
    width: 100%;
    min-height: 100vh;
  }
  
  /* === NAVBAR ESTILO APPLE === */
  .navbar {
    position: fixed;
    top: 0;
    width: 100%;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: saturate(180%) blur(20px);
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    z-index: 1000;
    padding: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    padding: 12px 20px;
    height: 44px;
  }
  
  .nav-brand .logo {
    height: 28px;
    width: auto;
    filter: brightness(0) invert(1);
  }
  
  .nav-menu {
    display: flex;
    gap: 0;
  }
  
  .nav-menu button {
    background: none;
    border: none;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 400;
    padding: 8px 16px;
    cursor: pointer;
    transition: color 0.3s ease;
    opacity: 0.8;
  }
  
  .nav-menu button:hover {
    opacity: 1;
    color: var(--upcode-blue-light);
  }
  
  .menu-toggle {
    display: none;
    flex-direction: column;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
  }
  
  .menu-toggle span {
    width: 18px;
    height: 1px;
    background: var(--text-primary);
    margin: 2px 0;
    transition: 0.3s;
  }
  
  /* === HERO SECTION === */
  .hero {
    min-height: 100vh;
    background: radial-gradient(ellipse at center, var(--dark-bg-light) 0%, var(--dark-bg) 70%);
    display: flex;
    align-items: center;
    padding-top: 44px;
    position: relative;
    overflow: hidden;
  }
  
  .hero-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
    width: 100%;
  }
  
  .hero-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }
  
  .hero-title {
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 600;
    line-height: 1.05;
    margin-bottom: 24px;
    letter-spacing: -0.025em;
  }
  
  .highlight {
    color: var(--upcode-blue);
    background: linear-gradient(135deg, var(--upcode-blue), var(--upcode-blue-light));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .hero-subtitle {
    font-size: 21px;
    color: var(--text-secondary);
    margin-bottom: 40px;
    max-width: 480px;
  }
  
  .hero-cta {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }
  
  .cta-primary {
    background: var(--upcode-blue);
    color: white;
    border: none;
    padding: 12px 24px;
    font-size: 17px;
    font-weight: 400;
    border-radius: 980px;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 160px;
  }
  
  .cta-primary:hover {
    background: var(--upcode-blue-light);
    transform: translateY(-1px);
  }
  
  .cta-secondary {
    background: transparent;
    color: var(--upcode-blue);
    border: 1px solid var(--upcode-blue);
    padding: 11px 23px;
    font-size: 17px;
    font-weight: 400;
    border-radius: 980px;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 160px;
  }
  
  .cta-secondary:hover {
    background: var(--upcode-blue);
    color: white;
  }
  
  .hero-visual {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .hero-image-container {
    position: relative;
  }
  
  .hero-image {
    max-width: 100%;
    height: auto;
    border-radius: 20px;
    filter: drop-shadow(0 20px 60px rgba(0, 122, 204, 0.3));
  }
  
  .hero-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 120%;
    height: 120%;
    background: radial-gradient(circle, rgba(0, 122, 204, 0.1) 0%, transparent 70%);
    pointer-events: none;
  }
  
  /* === SECCIONES === */
  .section-dark {
    background: var(--dark-bg-section);
    padding: 100px 0;
  }
  
  .section-light {
    background: var(--light-bg);
    padding: 100px 0;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
  }
  
  .section-header {
    text-align: center;
    margin-bottom: 80px;
    opacity: 0;
    transform: translateY(30px);
    animation: fadeInUp 0.8s ease-out forwards;
  }
  
  .section-title {
    font-size: clamp(2rem, 4vw, 3.5rem);
    font-weight: 600;
    margin-bottom: 16px;
    letter-spacing: -0.02em;
    opacity: 0;
    transform: translateY(20px);
    animation: fadeInUp 0.8s ease-out 0.1s forwards;
  }
  
  .section-title.dark {
    color: var(--light-text);
  }
  
  .section-subtitle {
    font-size: 21px;
    color: var(--text-secondary);
    max-width: 600px;
    margin: 0 auto;
    opacity: 0;
    transform: translateY(20px);
    animation: fadeInUp 0.8s ease-out 0.2s forwards;
  }
  
  .section-subtitle.dark {
    color: #6e6e73;
  }
  
  /* === FEATURES GRID === */
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 40px;
  }
  
  .feature-card {
    background: var(--glass-bg);
    border: 1px solid var(--border-light);
    border-radius: 20px;
    padding: 40px 32px;
    text-align: center;
    backdrop-filter: blur(20px);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    transform: translateY(30px);
    animation: fadeInUp 0.8s ease-out forwards;
  }
  
  .feature-card:nth-child(1) { animation-delay: 0.1s; }
  .feature-card:nth-child(2) { animation-delay: 0.2s; }
  .feature-card:nth-child(3) { animation-delay: 0.3s; }
  .feature-card:nth-child(4) { animation-delay: 0.4s; }
  
  .feature-card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px rgba(241, 140, 25, 0.15);
    border-color: var(--upcode-orange);
  }
  
  .feature-icon {
    font-size: 3rem;
    margin-bottom: 24px;
    transition: transform 0.3s ease;
    display: inline-block;
  }
  
  .feature-card:hover .feature-icon {
    transform: scale(1.1) rotate(5deg);
    animation: float 2s ease-in-out infinite;
  }
  
  .feature-card h3 {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 16px;
  }
  
  .feature-card p {
    color: var(--text-secondary);
    line-height: 1.5;
  }
  
  /* === SERVICIOS GRID === */
  .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 32px;
    opacity: 0;
    transform: translateY(30px);
    animation: fadeInUp 0.8s ease-out 0.3s forwards;
  }
  
  .service-card {
    background: white;
    border-radius: 20px;
    padding: 40px 32px;
    text-align: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    position: relative;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    transform: translateY(30px);
    animation: fadeInUp 0.8s ease-out forwards;
    overflow: hidden;
  }
  
  .service-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(241, 140, 25, 0.1), transparent);
    transition: left 0.5s;
  }
  
  .service-card:hover::before {
    left: 100%;
  }
  
  .service-card:nth-child(1) { animation-delay: 0.1s; }
  .service-card:nth-child(2) { animation-delay: 0.2s; }
  .service-card:nth-child(3) { animation-delay: 0.3s; }
  .service-card:nth-child(4) { animation-delay: 0.4s; }
  
  .service-card:hover {
    transform: translateY(-12px) scale(1.03);
    box-shadow: 0 25px 50px rgba(241, 140, 25, 0.2);
  }
  
  .service-card.featured {
    border: 2px solid var(--upcode-orange);
    transform: scale(1.05);
    animation-delay: 0.15s;
  }
  
  .service-card.featured:hover {
    transform: scale(1.08) translateY(-12px);
    box-shadow: 0 30px 60px rgba(241, 140, 25, 0.3);
  }
  
  .service-badge {
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--upcode-orange);
    color: white;
    padding: 6px 16px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
  }
  
  .service-header h3 {
    font-size: 24px;
    font-weight: 600;
    color: var(--light-text);
    margin-bottom: 8px;
  }
  
  .service-price {
    font-size: 32px;
    font-weight: 700;
    color: var(--upcode-orange);
    margin-bottom: 32px;
  }
  
  .service-features {
    list-style: none;
    margin-bottom: 32px;
  }
  
  .service-features li {
    color: #6e6e73;
    padding: 8px 0;
    border-bottom: 1px solid #f0f0f0;
  }
  
  .service-features li:last-child {
    border-bottom: none;
  }
  
  .service-cta {
    background: transparent;
    color: var(--upcode-orange);
    border: 1px solid var(--upcode-orange);
    padding: 12px 24px;
    border-radius: 980px;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    width: 100%;
    font-size: 17px;
    font-weight: 500;
    position: relative;
    overflow: hidden;
  }
  
  .service-cta::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: var(--upcode-orange);
    transition: left 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: -1;
  }
  
  .service-cta:hover::before {
    left: 0;
  }
  
  .service-cta:hover,
  .service-cta.primary {
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(241, 140, 25, 0.3);
  }
  
  .service-cta.primary {
    background: var(--upcode-orange);
  }
  
  .service-cta.primary::before {
    left: 0;
    background: var(--upcode-orange-light);
  }
  
  /* === PROYECTOS === */
  .projects-showcase {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 32px;
  }
  
  .project-card {
    background: var(--glass-bg);
    border: 1px solid var(--border-light);
    border-radius: 20px;
    overflow: hidden;
    backdrop-filter: blur(20px);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    transform: translateY(30px);
    animation: fadeInUp 0.8s ease-out forwards;
  }
  
  .project-card:nth-child(1) { animation-delay: 0.1s; }
  .project-card:nth-child(2) { animation-delay: 0.2s; }
  .project-card:nth-child(3) { animation-delay: 0.3s; }
  .project-card:nth-child(4) { animation-delay: 0.4s; }
  .project-card:nth-child(5) { animation-delay: 0.5s; }
  .project-card:nth-child(6) { animation-delay: 0.6s; }
  
  .project-card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px rgba(241, 140, 25, 0.15);
    border-color: var(--upcode-orange);
  }
  
  .project-image {
    height: 200px;
    background: var(--dark-bg-light);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .project-placeholder {
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--upcode-orange);
    opacity: 0.6;
    transition: all 0.3s ease;
  }
  
  .project-placeholder svg {
    width: 48px;
    height: 48px;
  }
  
  .project-card:hover .project-placeholder {
    transform: scale(1.1);
    opacity: 1;
    color: var(--upcode-orange-light);
  }
  
  .project-info {
    padding: 32px;
  }
  
  .project-info h3 {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 12px;
  }
  
  .project-info p {
    color: var(--text-secondary);
    margin-bottom: 20px;
  }
  
  .project-tech {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  
  .project-tech span {
    background: var(--upcode-blue);
    color: white;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
  }
  
  /* === CAREERS === */
  .careers-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }
  
  .careers-description {
    font-size: 21px;
    color: #6e6e73;
    margin-bottom: 40px;
  }
  
  .careers-benefits {
    display: grid;
    gap: 16px;
    margin-bottom: 40px;
  }
  
  .benefit {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 18px;
    color: var(--light-text);
  }
  
  .benefit-icon {
    font-size: 24px;
  }
  
  .careers-image img {
    width: 100%;
    height: auto;
    border-radius: 20px;
  }
  
  /* === CONTACTO === */
  .contact-section {
    background: var(--dark-bg);
    padding: 100px 0;
  }
  
  .contact-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: start;
  }
  
  .contact-info .section-title {
    margin-bottom: 24px;
  }
  
  .contact-info .section-subtitle {
    margin-bottom: 48px;
  }
  
  .contact-methods {
    display: grid;
    gap: 32px;
  }
  
  .contact-method {
    display: flex;
    gap: 16px;
    align-items: center;
  }
  
  .contact-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, var(--upcode-orange), var(--upcode-orange-light));
    border-radius: 12px;
    color: white;
    position: relative;
    overflow: hidden;
  }
  
  .contact-icon::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
  }
  
  .contact-method:hover .contact-icon::before {
    left: 100%;
  }
  
  .contact-icon svg {
    width: 20px;
    height: 20px;
    z-index: 2;
  }
  
  .contact-method h4 {
    font-weight: 600;
    margin-bottom: 4px;
    color: var(--text-dark);
  }
  
  .contact-method p {
    color: var(--text-secondary-dark);
    margin: 0;
  }
  
  /* === FORM === */
  .contact-form {
    background: white;
    border: 2px solid var(--upcode-blue);
    border-radius: 20px;
    padding: 40px;
    box-shadow: 0 10px 40px rgba(9, 32, 63, 0.1);
    position: relative;
  }
  
  .contact-form::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(135deg, var(--upcode-blue), var(--upcode-orange));
    border-radius: 22px;
    z-index: -1;
    opacity: 0.1;
  }
  
  .form-group {
    margin-bottom: 24px;
  }
  
  .form-group input,
  .form-group select,
  .form-group textarea {
    width: 100%;
    background: white;
    border: 2px solid var(--upcode-blue);
    border-radius: 12px;
    padding: 16px;
    color: var(--text-dark);
    font-size: 16px;
    transition: all 0.3s ease;
    box-shadow: 0 2px 10px rgba(9, 32, 63, 0.1);
  }
  
  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: var(--upcode-orange);
    box-shadow: 0 2px 20px rgba(241, 140, 25, 0.2);
    transform: translateY(-2px);
  }
  
  .form-group input::placeholder,
  .form-group textarea::placeholder {
    color: var(--text-secondary-dark);
  }
  
  .form-group select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
    background-position: right 12px center;
    background-repeat: no-repeat;
    background-size: 16px;
    padding-right: 40px;
  }
  
  .form-submit {
    background: linear-gradient(135deg, var(--upcode-blue), var(--upcode-blue-light));
    color: white;
    border: none;
    padding: 16px 32px;
    border-radius: 12px;
    font-size: 17px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 100%;
    box-shadow: 0 4px 15px rgba(9, 32, 63, 0.3);
  }
  
  .form-submit:hover {
    background: linear-gradient(135deg, var(--upcode-blue-light), var(--upcode-blue));
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(9, 32, 63, 0.4);
  }
  
  /* === FOOTER PREMIUM === */
  .footer {
    position: relative;
    background: linear-gradient(135deg, var(--dark-bg) 0%, rgba(9, 32, 63, 0.95) 100%);
    border-top: 1px solid rgba(241, 140, 25, 0.2);
    padding: 80px 0 30px;
    overflow: hidden;
  }
  
  .footer-bg-effects {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  
  .footer-particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: var(--upcode-orange);
    border-radius: 50%;
    animation: floatParticle 8s infinite ease-in-out;
    opacity: 0.6;
  }
  
  .footer-particle:nth-child(1) {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
  }
  
  .footer-particle:nth-child(2) {
    top: 60%;
    right: 15%;
    animation-delay: 2s;
    animation-duration: 10s;
  }
  
  .footer-particle:nth-child(3) {
    bottom: 30%;
    left: 70%;
    animation-delay: 4s;
    animation-duration: 12s;
  }
  
  .footer-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(241, 140, 25, 0.1) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    animation: slowPulse 8s infinite ease-in-out;
  }
  
  @keyframes floatParticle {
    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
    33% { transform: translateY(-20px) rotate(120deg); opacity: 0.8; }
    66% { transform: translateY(-10px) rotate(240deg); opacity: 0.4; }
  }
  
  @keyframes slowPulse {
    0%, 100% { opacity: 0.1; transform: translate(-50%, -50%) scale(1); }
    50% { opacity: 0.2; transform: translate(-50%, -50%) scale(1.1); }
  }
  
  .footer-content {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 80px;
    margin-bottom: 60px;
  }
  
  /* === BRAND SECTION === */
  .footer-brand {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  
  .footer-logo-container {
    position: relative;
    display: inline-flex;
    width: fit-content;
  }
  
  .footer-logo {
    height: 40px;
    width: auto;
    filter: brightness(0) invert(1);
    z-index: 2;
    position: relative;
    transition: transform 0.3s ease;
  }
  
  .footer-logo:hover {
    transform: scale(1.05);
  }
  
  .logo-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100px;
    height: 100px;
    background: radial-gradient(circle, rgba(241, 140, 25, 0.3) 0%, transparent 60%);
    transform: translate(-50%, -50%);
    animation: logoGlow 4s infinite ease-in-out;
    border-radius: 50%;
  }
  
  @keyframes logoGlow {
    0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(0.8); }
    50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.2); }
  }
  
  .footer-brand h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: white;
    background: linear-gradient(135deg, white 0%, var(--upcode-orange) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin: 0;
  }
  
  .footer-brand p {
    color: rgba(255, 255, 255, 0.7);
    font-size: 1.1rem;
    line-height: 1.6;
    margin: 0;
  }
  
  /* === SOCIAL LINKS === */
  .social-links {
    display: flex;
    gap: 16px;
    margin-top: 8px;
  }
  
  .social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  
  .social-link::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(241, 140, 25, 0.2), transparent);
    transition: left 0.5s ease;
  }
  
  .social-link:hover::before {
    left: 100%;
  }
  
  .social-link:hover {
    transform: translateY(-2px);
    background: rgba(241, 140, 25, 0.2);
    border-color: var(--upcode-orange);
    color: white;
    box-shadow: 0 8px 25px rgba(241, 140, 25, 0.3);
  }
  
  .social-link svg {
    width: 20px;
    height: 20px;
    z-index: 2;
  }
  
  /* === FOOTER LINKS === */
  .footer-links {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 40px;
  }
  
  .footer-section h4 {
    font-size: 1.2rem;
    font-weight: 600;
    color: white;
    margin: 0 0 24px 0;
    position: relative;
  }
  
  .footer-section h4::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 30px;
    height: 2px;
    background: linear-gradient(90deg, var(--upcode-orange), transparent);
    border-radius: 2px;
  }
  
  .footer-links-group {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  .footer-link {
    display: flex;
    align-items: center;
    gap: 10px;
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    font-size: 0.95rem;
    padding: 8px 0;
    transition: all 0.3s ease;
    position: relative;
  }
  
  .footer-link::before {
    content: '';
    position: absolute;
    left: -10px;
    top: 50%;
    width: 0;
    height: 1px;
    background: var(--upcode-orange);
    transition: width 0.3s ease;
    transform: translateY(-50%);
  }
  
  .footer-link:hover::before {
    width: 4px;
  }
  
  .footer-link:hover {
    color: white;
    transform: translateX(10px);
  }
  
  .footer-link .link-icon {
    font-size: 0.9rem;
    opacity: 0.8;
    transition: transform 0.3s ease;
  }
  
  .footer-link:hover .link-icon {
    transform: scale(1.2);
  }
  
  /* === FOOTER DIVIDER === */
  .footer-divider {
    height: 1px;
    background: linear-gradient(90deg, 
      transparent 0%, 
      rgba(241, 140, 25, 0.3) 20%, 
      rgba(241, 140, 25, 0.6) 50%, 
      rgba(241, 140, 25, 0.3) 80%, 
      transparent 100%
    );
    margin: 40px 0 30px 0;
    position: relative;
  }
  
  .footer-divider::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 8px;
    height: 8px;
    background: var(--upcode-orange);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 10px rgba(241, 140, 25, 0.5);
  }
  
  /* === FOOTER BOTTOM === */
  .footer-bottom {
    position: relative;
    z-index: 2;
  }
  
  .footer-bottom-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
  }
  
  .copyright {
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.9rem;
    margin: 0;
  }
  
  .highlight-text {
    color: var(--upcode-orange);
    font-weight: 600;
  }
  
  .footer-badges {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }
  
  .badge {
    padding: 6px 12px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.85rem;
    font-weight: 500;
    transition: all 0.3s ease;
  }
  
  .badge:hover {
    background: rgba(241, 140, 25, 0.2);
    border-color: rgba(241, 140, 25, 0.3);
    transform: translateY(-1px);
  }
  
  /* === RESPONSIVE === */
  @media (max-width: 1024px) {
    .hero-container {
      grid-template-columns: 1fr;
      gap: 3rem;
      text-align: center;
    }
    
    .hero-visual {
      height: 60vh;
    }
    
    .main-device {
      width: 300px;
      height: 220px;
    }
    
    .careers-content,
    .contact-content {
      grid-template-columns: 1fr;
      gap: 60px;
    }
    
    .footer-content {
      grid-template-columns: 1fr;
      gap: 60px;
      text-align: center;
    }
    
    .footer-links {
      grid-template-columns: repeat(2, 1fr);
      gap: 40px;
    }
    
    .footer-bottom-content {
      flex-direction: column;
      text-align: center;
      gap: 16px;
    }
    
    .social-links {
      justify-content: center;
    }
    
    /* Ajustar elementos flotantes en tablet */
    .float-tech {
      font-size: 0.8rem;
      padding: 10px 14px;
    }
    
    .geometric-shape {
      transform: scale(0.8);
    }
  }
  
  @media (max-width: 768px) {
    .nav-menu {
      position: fixed;
      top: 44px;
      left: 0;
      right: 0;
      background: rgba(0, 0, 0, 0.95);
      backdrop-filter: blur(20px);
      flex-direction: column;
      padding: 20px;
      transform: translateY(-100%);
      transition: transform 0.3s ease;
    }
    
    .nav-menu.active {
      transform: translateY(0);
    }
    
    .nav-menu button {
      padding: 16px;
      font-size: 18px;
      text-align: left;
    }
    
    .menu-toggle {
      display: flex;
    }
    
    .container {
      padding: 0 20px;
    }
    
    .hero-container {
      padding: 0 20px;
      gap: 2rem;
    }
    
    .hero-visual {
      height: 50vh;
      margin-top: 2rem;
    }
    
    .main-device {
      width: 250px;
      height: 180px;
      transform: perspective(800px) rotateX(5deg) rotateY(-10deg);
    }
    
    .hero-cta {
      flex-direction: column;
      gap: 1rem;
    }
    
    .cta-primary, .cta-secondary {
      width: 100%;
      justify-content: center;
    }
    
    /* Ocultar algunos elementos flotantes en móvil para mejor performance */
    .tech-3, .tech-4 {
      display: none;
    }
    
    .shape-2, .shape-3 {
      display: none;
    }
    
    .particle-2, .particle-3 {
      display: none;
    }
    
    .connection-line {
      display: none;
    }
    
    .float-tech {
      font-size: 0.75rem;
      padding: 8px 12px;
    }
    
    .section-dark,
    .section-light,
    .contact-section {
      padding: 60px 0;
    }
    
    /* Footer responsive para móviles */
    .footer {
      padding: 60px 0 30px;
    }
    
    .footer-links {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    
    .footer-content {
      gap: 50px;
    }
    
    .social-links {
      margin-top: 16px;
    }
    
    .social-link {
      width: 44px;
      height: 44px;
    }
    
    .footer-badges {
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    
    .badge {
      text-align: center;
    }
    
    .hero-title {
      font-size: 2.5rem;
    }
    
    .footer-content {
      grid-template-columns: 1fr;
      gap: 30px;
    }
    
    .services-grid,
    .projects-showcase {
      grid-template-columns: 1fr;
    }
  }
</style>