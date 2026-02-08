function App() {
  return (
    <div className="page">
      <header className="hero" id="inicio">
        <nav className="nav">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">AT</span>
            <div>
              <p className="brand-name">Atlas Training</p>
              <p className="brand-tag">Gimnasio & bienestar integral</p>
            </div>
          </div>
          <div className="nav-links">
            <a href="#informacion">Informacion</a>
            <a href="#horarios">Horarios</a>
            <a href="#membresias">Membresias</a>
            <a href="#contacto">Contacto</a>
            <a href="#ubicacion">Ubicacion</a>
          </div>
          <button className="nav-cta">Agenda tu clase</button>
        </nav>

        <div className="hero-content">
          <div>
            <p className="eyebrow">Sprint 1 listo para entrenar</p>
            <h1>Tu gimnasio, claro y accesible desde el primer dia.</h1>
            <p className="lead">
              Atlas Training ofrece un espacio moderno con zonas de fuerza, cardio, funcional y
              clases guiadas. Informacion ordenada, horarios visibles y contacto inmediato para
              que empieces hoy.
            </p>
            <div className="hero-actions">
              <button className="primary">Ver membresias</button>
              <button className="ghost">Explorar horarios</button>
            </div>
            <div className="hero-stats">
              <div>
                <p className="stat-number">+120</p>
                <p className="stat-label">clases al mes</p>
              </div>
              <div>
                <p className="stat-number">6:00 - 22:00</p>
                <p className="stat-label">horario extendido</p>
              </div>
              <div>
                <p className="stat-number">3 planes</p>
                <p className="stat-label">flexibles y claros</p>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <p className="card-title">Instalaciones destacadas</p>
            <ul>
              <li>Area de fuerza con racks olimpicos</li>
              <li>Zona funcional y box de entrenamiento</li>
              <li>Cardio con vistas y ventilacion natural</li>
              <li>Estudios para spinning y HIIT</li>
            </ul>
            <div className="card-info">
              <span>Av. Siempre Viva 742</span>
              <span>Monterrey, NL</span>
            </div>
          </div>
        </div>
      </header>

      <section className="section" id="informacion">
        <div className="section-head">
          <p className="eyebrow">HU-01 Informacion</p>
          <h2>Un gimnasio pensado para tu progreso</h2>
          <p>
            Nuestra pagina principal concentra lo esencial: instalaciones, servicios base,
            horarios y contacto. La navegacion esta disenada para que encuentres lo que
            necesitas en menos de un minuto.
          </p>
        </div>
        <div className="info-grid">
          <article>
            <h3>Ambiente motivador</h3>
            <p>
              Espacios amplios, musica con energia y equipos de ultima generacion para
              entrenamiento seguro.
            </p>
          </article>
          <article>
            <h3>Entrenadores certificados</h3>
            <p>
              Guia personalizada para metas de fuerza, recomposicion corporal o rendimiento.
            </p>
          </article>
          <article>
            <h3>Comunidad activa</h3>
            <p>
              Eventos mensuales, retos grupales y seguimiento continuo para mantener la
              motivacion.
            </p>
          </article>
        </div>
      </section>

      <section className="section dark" id="horarios">
        <div className="section-head">
          <p className="eyebrow">HU-02 Horarios</p>
          <h2>Organiza tus entrenamientos con claridad</h2>
          <p>Consulta los horarios disponibles para fuerza, clases y zona funcional.</p>
        </div>
        <div className="schedule">
          <div className="schedule-row">
            <span>Lunes a Viernes</span>
            <span>6:00 - 22:00</span>
          </div>
          <div className="schedule-row">
            <span>Sabados</span>
            <span>7:00 - 18:00</span>
          </div>
          <div className="schedule-row">
            <span>Domingos</span>
            <span>8:00 - 14:00</span>
          </div>
          <div className="schedule-note">
            Clases guiadas: 7:00, 9:00, 18:00 y 20:00. Consulta disponibilidad en recepcion.
          </div>
        </div>
      </section>

      <section className="section" id="membresias">
        <div className="section-head">
          <p className="eyebrow">HU-03 Membresias</p>
          <h2>Planes flexibles para cada objetivo</h2>
          <p>Elige el plan que mejor se adapte a tu ritmo y a tus metas.</p>
        </div>
        <div className="plans">
          <article className="plan">
            <h3>Base</h3>
            <p className="price">$499 MXN</p>
            <ul>
              <li>Acceso a sala de fuerza y cardio</li>
              <li>Rutina inicial incluida</li>
              <li>Asesoria cada 4 semanas</li>
            </ul>
          </article>
          <article className="plan featured">
            <h3>Progreso</h3>
            <p className="price">$699 MXN</p>
            <ul>
              <li>Todo lo del plan Base</li>
              <li>Clases guiadas ilimitadas</li>
              <li>Evaluacion corporal mensual</li>
            </ul>
          </article>
          <article className="plan">
            <h3>Elite</h3>
            <p className="price">$899 MXN</p>
            <ul>
              <li>Acceso total y entreno personalizado</li>
              <li>Nutricion deportiva con seguimiento</li>
              <li>Invita a un amigo 2 veces al mes</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section" id="contacto">
        <div className="section-head">
          <p className="eyebrow">HU-06 Contacto</p>
          <h2>Hablemos de tus metas</h2>
          <p>Dejanos tus datos y te contactamos con una propuesta personalizada.</p>
        </div>
        <form className="contact-form">
          <label>
            Nombre completo
            <input type="text" name="nombre" placeholder="Tu nombre" required />
          </label>
          <label>
            Correo
            <input type="email" name="correo" placeholder="correo@ejemplo.com" required />
          </label>
          <label>
            Telefono
            <input type="tel" name="telefono" placeholder="(81) 1234 5678" required />
          </label>
          <label>
            Mensaje
            <textarea name="mensaje" rows="4" placeholder="Cuentanos tu objetivo" required />
          </label>
          <button className="primary" type="submit">Enviar solicitud</button>
        </form>
      </section>

      <section className="section dark" id="ubicacion">
        <div className="section-head">
          <p className="eyebrow">HU-07 Ubicacion</p>
          <h2>Encuentranos facilmente</h2>
          <p>Estamos a 5 minutos del centro. Estacionamiento incluido.</p>
        </div>
        <div className="location">
          <div>
            <h3>Atlas Training</h3>
            <p>Av. Siempre Viva 742, Col. Centro</p>
            <p>Monterrey, Nuevo Leon</p>
            <p>Telefono: (81) 1234 5678</p>
          </div>
          <iframe
            title="Mapa de ubicacion"
            src="https://www.google.com/maps?q=Monterrey%2C%20Nuevo%20Leon&output=embed"
            loading="lazy"
          />
        </div>
      </section>

      <footer className="footer">
        <p>Atlas Training · Gimnasio & bienestar integral</p>
        <p>Horario extendido, comunidad activa y planes flexibles.</p>
      </footer>
    </div>
  )
}

export default App
