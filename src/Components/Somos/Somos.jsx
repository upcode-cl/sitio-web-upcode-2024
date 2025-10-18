import React from 'react'
import "./Somos.css"


const Somos = ({ motion }) => {
  return (
    <div className='somos' id='Somos'>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2>¿Quiénes Somos?</h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p>Como empresa joven y dinámica, nos distinguimos por nuestra visión fresca y un enfoque audazmente innovador. Fusionamos prácticas sólidas y conocimiento estratégico con ideas vanguardistas para garantizar el máximo rendimiento de su aplicación o plataforma web. Nos comprometemos a ser su socio tecnológico de confianza, brindando soluciones estratégicas a corto, mediano y largo plazo que le permitirán liderar la constante evolución de la industria.</p>

      </motion.div>

    </div>
  )
}

export default Somos