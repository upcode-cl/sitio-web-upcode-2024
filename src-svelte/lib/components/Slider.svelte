<script>
  import { onMount } from 'svelte';
  import { fly, fade } from 'svelte/transition';
  import sliderImg from '../assets/slider-img.png';
  import upImg from '../assets/up.png';
  import float1 from '../assets/float1.png';
  import float2 from '../assets/float2.png';
  import float3 from '../assets/float3.png';
  
  let visible = false;
  let upElement;
  
  onMount(() => {
    visible = true;
    // Animación continua del elemento "up"
    if (upElement) {
      animateUp();
    }
  });
  
  function animateUp() {
    if (upElement) {
      upElement.style.transform = 'translateY(-10px)';
      setTimeout(() => {
        upElement.style.transform = 'translateY(0px)';
        setTimeout(() => {
          animateUp(); // Repetir la animación
        }, 1000);
      }, 1000);
    }
  }
  
  function scrollToContacto() {
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
</script>

<section class="slider" id="inicio">
  <div class="slider-wrapper">
    <div class="slider-content">
      {#if visible}
        <div class="slider-left" in:fly={{ x: -100, duration: 800 }}>
          <h1>
            Hazle un 
            <img 
              bind:this={upElement}
              src={upImg} 
              alt="up" 
              class="up-animate"
            />
            <br />
            <span class="highlight">upgrade</span>
            <br />a tu negocio
          </h1>
          <p>Desarrollo de sitios web y aplicaciones personalizadas</p>
          <button class="cta-button" on:click={scrollToContacto}>
            Comenzar proyecto
          </button>
        </div>
        
        <div class="slider-right" in:fly={{ x: 100, duration: 800, delay: 200 }}>
          <div class="hero-image">
            <img src={sliderImg} alt="UpCode Hero" class="main-img" />
            
            <!-- Elementos flotantes animados -->
            <img src={float1} alt="float1" class="float-img float1" />
            <img src={float2} alt="float2" class="float-img float2" />
            <img src={float3} alt="float3" class="float-img float3" />
          </div>
        </div>
      {/if}
    </div>
  </div>
</section>

<style>
  .slider {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }
  
  .slider-wrapper {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }
  
  .slider-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    padding-top: 80px;
  }
  
  .slider-left h1 {
    font-size: 3.5rem;
    color: white;
    margin-bottom: 1rem;
    line-height: 1.2;
  }
  
  .highlight {
    color: #ffd700;
    position: relative;
  }
  
  .slider-left p {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 2rem;
  }
  
  .up-animate {
    display: inline-block;
    width: 30px;
    height: auto;
    vertical-align: middle;
    margin: 0 10px;
    transition: transform 1s ease;
  }
  
  .cta-button {
    background: #f18c1a;
    color: white;
    border: none;
    padding: 1rem 2rem;
    font-size: 1.1rem;
    font-weight: bold;
    border-radius: 25px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(241, 140, 26, 0.3);
  }
  
  .cta-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(241, 140, 26, 0.4);
    background: #d67a15;
  }
  
  .hero-image {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .main-img {
    max-width: 100%;
    height: auto;
    z-index: 2;
  }
  
  .float-img {
    position: absolute;
    animation: float 3s ease-in-out infinite;
  }
  
  .float1 {
    top: 20%;
    left: 10%;
    width: 60px;
    animation-delay: 0s;
  }
  
  .float2 {
    top: 60%;
    right: 15%;
    width: 50px;
    animation-delay: 1s;
  }
  
  .float3 {
    bottom: 20%;
    left: 20%;
    width: 40px;
    animation-delay: 2s;
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-20px);
    }
  }
  
  @media (max-width: 768px) {
    .slider-content {
      grid-template-columns: 1fr;
      text-align: center;
      gap: 2rem;
    }
    
    .slider-left h1 {
      font-size: 2.5rem;
    }
    
    .float-img {
      display: none; /* Ocultar elementos flotantes en móvil */
    }
  }
</style>