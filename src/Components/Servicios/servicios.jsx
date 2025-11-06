import React from 'react'
import "./Servicios.css"

const Servicios = () => {
return (
    <div className='fondo'>
            <div className='imagen'></div>
            <div className='servicio'>
                    <h2>Giras Platform</h2>
                    <h3>Autogestión de giras de estudio. Sin intermediarios. Con seguridad.</h3>
                    <p>GirasPlatform es la plataforma responsiva que empodera a los apoderados para gestionar completamente las giras de estudio de sus hijos. Acceso seguro, datos íntegros, interfaz moderna. Los apoderados toman el control: visualizan información del viaje, estado de cuenta, detalles del pasajero. Todo desde un único lugar.</p>

                    <div className='lista-beneficios'>
                        <ul>
                            <li>Gestión integral de giras de estudio</li>
                            <li>Plataforma Responsiva</li>
                            <li>Acceso seguro y personalizado</li>
                           
                        </ul>
                        <ul> <li>Pagas cuando quieras</li>
                            <li>Mini Gestor de Grupos</li>
                            <li>Técnologia de vanguardia</li>
                            </ul>
                    </div>

                    <a
                        href="https://wa.me/56978560879?text=Hola%2C%20quiero%20solicitar%20una%20demo%20de%20Giras%20Platform"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <button>Solicitar Demo</button>
                    </a>
            
            </div>
    </div>
)
}

export default Servicios