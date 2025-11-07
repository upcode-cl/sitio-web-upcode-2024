<script>
  // Importar el servicio de email existente
  import { sendMail } from '../services/mailService';
  
  let formData = {
    name: '',
    email: '',
    message: ''
  };
  
  let isSubmitting = false;
  let submitted = false;
  
  async function handleSubmit() {
    isSubmitting = true;
    try {
      await sendMail(formData);
      submitted = true;
      formData = { name: '', email: '', message: '' };
    } catch (error) {
      console.error('Error enviando correo:', error);
    }
    isSubmitting = false;
  }
</script>

<section class="contacto" id="contacto">
  <div class="container">
    <h2>Contáctanos</h2>
    
    {#if submitted}
      <div class="success-message">
        ¡Mensaje enviado con éxito! Te contactaremos pronto.
      </div>
    {:else}
      <form on:submit|preventDefault={handleSubmit}>
        <input 
          type="text" 
          placeholder="Tu nombre" 
          bind:value={formData.name}
          required
        />
        <input 
          type="email" 
          placeholder="Tu correo" 
          bind:value={formData.email}
          required
        />
        <textarea 
          placeholder="Tu mensaje" 
          bind:value={formData.message}
          required
        ></textarea>
        
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
        </button>
      </form>
    {/if}
  </div>
</section>

<style>
  .contacto { padding: 5rem 0; }
  .container { max-width: 600px; margin: 0 auto; padding: 0 2rem; }
  h2 { text-align: center; font-size: 2.5rem; color: #333; margin-bottom: 2rem; }
  
  form { display: flex; flex-direction: column; gap: 1rem; }
  input, textarea { padding: 1rem; border: 1px solid #ddd; border-radius: 8px; font-size: 1rem; }
  textarea { min-height: 120px; resize: vertical; }
  
  button { 
    padding: 1rem; 
    background: #007acc; 
    color: white; 
    border: none; 
    border-radius: 8px; 
    cursor: pointer; 
    font-size: 1.1rem;
    transition: background 0.3s ease;
  }
  button:hover:not(:disabled) { background: #005a9e; }
  button:disabled { background: #ccc; cursor: not-allowed; }
  
  .success-message {
    text-align: center;
    padding: 2rem;
    background: #d4edda;
    color: #155724;
    border-radius: 8px;
    border: 1px solid #c3e6cb;
  }
</style>