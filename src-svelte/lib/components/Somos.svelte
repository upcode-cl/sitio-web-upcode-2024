<script>
  import { fade, fly } from 'svelte/transition';
  import { onMount } from 'svelte';
  
  let visible = false;
  
  onMount(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visible = true;
        }
      });
    });
    
    const element = document.getElementById('somos');
    if (element) {
      observer.observe(element);
    }
  });
</script>

<section class="somos" id="somos">
  <div class="container">
    {#if visible}
      <div in:fly={{ y: 50, duration: 800 }}>
        <h2>¿Quiénes somos?</h2>
        <p class="subtitle">
          Somos un equipo de desarrolladores apasionados por la tecnología, 
          especializados en crear soluciones web innovadoras y aplicaciones 
          que impulsan el crecimiento de nuestros clientes.
        </p>
        
        <div class="features-grid">
          <div class="feature" in:fly={{ y: 50, duration: 800, delay: 200 }}>
            <div class="feature-icon">🚀</div>
            <h3>Innovación</h3>
            <p>Utilizamos las últimas tecnologías para crear soluciones modernas</p>
          </div>
          
          <div class="feature" in:fly={{ y: 50, duration: 800, delay: 400 }}>
            <div class="feature-icon">⚡</div>
            <h3>Rapidez</h3>
            <p>Desarrollo ágil con entregas rápidas y eficientes</p>
          </div>
          
          <div class="feature" in:fly={{ y: 50, duration: 800, delay: 600 }}>
            <div class="feature-icon">🎯</div>
            <h3>Precisión</h3>
            <p>Enfoque orientado a resultados y objetivos específicos</p>
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>

<style>
  .somos {
    padding: 5rem 0;
    background: #f8f9fa;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    text-align: center;
  }
  
  h2 {
    font-size: 2.5rem;
    color: #333;
    margin-bottom: 1.5rem;
    font-weight: 700;
  }
  
  .subtitle {
    font-size: 1.2rem;
    color: #666;
    line-height: 1.6;
    max-width: 800px;
    margin: 0 auto 3rem;
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-top: 3rem;
  }
  
  .feature {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
  }
  
  .feature:hover {
    transform: translateY(-5px);
  }
  
  .feature-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }
  
  .feature h3 {
    font-size: 1.5rem;
    color: #333;
    margin-bottom: 1rem;
    font-weight: 600;
  }
  
  .feature p {
    color: #666;
    line-height: 1.5;
  }
  
  @media (max-width: 768px) {
    .features-grid {
      grid-template-columns: 1fr;
    }
    
    h2 {
      font-size: 2rem;
    }
  }
</style>