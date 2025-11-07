<script>
  import { onMount } from 'svelte';
  import logoImg from '../assets/logo_upcode.png';
  
  let isMenuOpen = false;
  let logoElement;
  let mounted = false;
  let hoveredItem = 0;
  
  onMount(() => {
    mounted = true;
    // Animación inicial del logo después de montarse
    if (logoElement) {
      setTimeout(() => {
        animateLogo();
      }, 500);
    }
  });
  
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }
  
  function animateLogo() {
    if (logoElement) {
      logoElement.style.transform = 'rotate(10deg)';
      setTimeout(() => {
        logoElement.style.transform = 'rotate(0deg)';
      }, 150);
      setTimeout(() => {
        logoElement.style.transform = 'rotate(10deg)';
      }, 300);
      setTimeout(() => {
        logoElement.style.transform = 'rotate(0deg)';
      }, 450);
    }
  }
  
  function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    isMenuOpen = false;
  }
</script>

<nav class="navbar" id="navbar">
  <header>
    <!-- Logo con animación -->
    <div class="logo-container">
      <img 
        bind:this={logoElement}
        src={logoImg} 
        alt="UpCode" 
        class="logo"
        class:mounted
        on:click={animateLogo}
      />
    </div>
    
    <!-- Menú desktop -->
    <div class="desktop-menu">
      <nav class="nav-links" class:visible={mounted}>
        <ul>
          <li 
            on:mouseenter={() => hoveredItem = 1}
            on:mouseleave={() => hoveredItem = 0}
          >
            <button on:click={() => scrollToSection('somos')}>
              ¿Quiénes Somos?
            </button>
            <span class="underline" class:active={hoveredItem === 1}></span>
          </li>
          
          <li 
            on:mouseenter={() => hoveredItem = 2}
            on:mouseleave={() => hoveredItem = 0}
          >
            <button on:click={() => scrollToSection('hacemos')}>
              ¿Qué hacemos?
            </button>
            <span class="underline" class:active={hoveredItem === 2}></span>
          </li>
          
          <li 
            on:mouseenter={() => hoveredItem = 3}
            on:mouseleave={() => hoveredItem = 0}
          >
            <button on:click={() => scrollToSection('trabajar')}>
              Trabajar con nosotros
            </button>
            <span class="underline" class:active={hoveredItem === 3}></span>
          </li>
          
          <li>
            <button on:click={() => scrollToSection('proyectos')}>
              Proyectos
            </button>
          </li>
          
          <li>
            <button on:click={() => scrollToSection('contacto')}>
              Contáctenos
            </button>
          </li>
        </ul>
      </nav>
    </div>
    
    <!-- Botón menú hamburguesa -->
    <button class="btn-menu-ham" on:click={toggleMenu}>
      ☰
    </button>
  </header>
  
  <!-- Menú móvil -->
  {#if isMenuOpen}
    <div class="menu-burger" class:show={isMenuOpen}>
      <button class="close-btn" on:click={toggleMenu}>✕</button>
      <ul>
        <li><button on:click={() => scrollToSection('somos')}>¿Quiénes Somos?</button></li>
        <li><button on:click={() => scrollToSection('hacemos')}>¿Qué hacemos?</button></li>
        <li><button on:click={() => scrollToSection('trabajar')}>Trabajar con nosotros</button></li>
        <li><button on:click={() => scrollToSection('proyectos')}>Proyectos</button></li>
        <li><button on:click={() => scrollToSection('contacto')}>Contáctenos</button></li>
      </ul>
    </div>
  {/if}
</nav>

<style>
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    z-index: 1000;
    padding: 20px 60px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  }
  
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo-container {
    flex-shrink: 0;
  }
  
  .logo {
    height: 50px;
    width: auto;
    cursor: pointer;
    transition: transform 0.15s ease;
    opacity: 0;
    transform: translateX(-100px);
  }
  
  .logo.mounted {
    opacity: 1;
    transform: translateX(0);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  
  .desktop-menu {
    flex: 1;
    display: flex;
    justify-content: center;
  }
  
  .nav-links {
    opacity: 0;
    transform: translateX(100px);
  }
  
  .nav-links.visible {
    opacity: 1;
    transform: translateX(0);
    transition: opacity 1s ease 0.3s, transform 1s ease 0.3s;
  }
  
  .nav-links ul {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
    gap: 2rem;
  }
  
  .nav-links li {
    position: relative;
  }
  
  .nav-links button {
    background: none;
    border: none;
    font-size: 1rem;
    color: #333;
    cursor: pointer;
    padding: 0.5rem 0;
    font-family: "Fira Sans", sans-serif;
    transition: color 0.3s ease;
  }
  
  .nav-links button:hover {
    color: #f18c1a;
  }
  
  .underline {
    position: absolute;
    bottom: -10px;
    left: 0;
    height: 3px;
    background-color: #f18c1a;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.2s ease;
  }
  
  .underline.active {
    transform: scaleX(1);
  }
  
  /* Estilos específicos para cada underline */
  .nav-links li:nth-child(1) .underline {
    width: 140px;
  }
  
  .nav-links li:nth-child(2) .underline {
    width: 125px;
  }
  
  .nav-links li:nth-child(3) .underline {
    width: 180px;
  }
  
  .btn-menu-ham {
    display: none;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #333;
  }
  
  .menu-burger {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: white;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
    font-family: "Fira Sans", sans-serif;
    opacity: 0;
    transform: scale(0);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  
  .menu-burger.show {
    opacity: 1;
    transform: scale(1);
  }
  
  .close-btn {
    position: absolute;
    top: 20px;
    right: 20px;
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: #333;
  }
  
  .menu-burger ul {
    list-style: none;
    padding: 0;
    margin: 0;
    text-align: center;
  }
  
  .menu-burger li {
    margin: 2rem 0;
  }
  
  .menu-burger button {
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: #333;
    font-family: "Fira Sans", sans-serif;
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .navbar {
      padding: 15px 20px;
    }
    
    .desktop-menu {
      display: none;
    }
    
    .btn-menu-ham {
      display: block;
    }
  }
</style>