import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
     <div className="contenedor-principal">
      
      {/* Header */}
      <div className="header">
        <img 
         /* Introducimos la ruta de nuestra imagen*/
          src="/IMG_0153.HEIC.jpg" 
          alt="Mi foto" 
          className="foto-perfil"
        />
        <div>
           {/* Mis datos */}
        <h1>Andrés Dimidov Argente</h1>
        <h2>Junior Developer</h2>
        <p>📧 andresdimidov@gmail.com | 📱 673-54-56-33 | 📍 Zaragoza</p>
        </div>
      </div>


     {/* Creo el div columnas el cual esta configurado en el css para que tenga dos columnas */}
    <div className="columnas">


       {/* Creamos el div para la columna izquierda */}
      <div className="columna-izquierda">
      {/* Sobre Mí */}
      <div className="seccion">
        <h2 className="titulo-seccion">Sobre Mí</h2>
        <p> Estudiante de 2º de CFGS en Desarrollo de Aplicaciones Multiplataforma, con conocimientos en Java, Kotlin, SQL y Git. Orientado al desarrollo de software, con capacidad resolutiva, iniciativa y ganas de seguir aprendiendo. </p>
      </div>

      {/* Habilidades */}
      <div className="seccion">
        <h2 className="titulo-seccion">Habilidades</h2>
        <div className="lista-habilidades">
          <div className="habilidad">HTML</div>
          <div className="habilidad">CSS</div>
          <div className="habilidad">JavaScript</div>
          <div className="habilidad">React</div>
          <div className="habilidad">SQL</div>
          <div className="habilidad">Kotlin</div>
          <div className="habilidad">Jetpack Compose</div>
        </div>
      </div>

      </div>

       {/* Creamos el div para la columna derecha */}
      <div className="columna-derecha">

      {/* Experiencia */}
      <div className="seccion">
        <h2 className="titulo-seccion">Experiencia</h2>
        
        <div className="item-experiencia">
          <h3>Técnico de Campo / AR</h3>
          <p className="empresa">Inycom</p>
          <p className="periodo">1/06/2025 - 30/08/2025</p>
          <p>Asistencia en Remoto, Técnico de Campo</p>
        </div>

        <div className="item-experiencia">
          <h3>Detailing y limpieza de Veiculos</h3>
          <p className="empresa">Tumasa</p>
          <p className="periodo">1/11/2025 - 30/06/2026</p>
          <p>Limpieza y preparación para vehiculos de ocasión y exposición</p>
        </div>
      </div>

      {/* Educación */}
      <div className="seccion">
        <h2 className="titulo-seccion">Educación</h2>
        
        <div className="item-experiencia">
          <h3>Técnico de Sistemas Microinformaticos y Redes</h3>
          <p className="empresa">Ies Rio Arba</p>
          <p className="periodo">2021 - 2024</p>
        </div>
      </div>
      </div>

    </div>

    
    </div>

  );
}

export default App
