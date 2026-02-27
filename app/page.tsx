/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @next/next/no-html-link-for-pages */
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import './lobby.css';

export default function Home() {
  const [usuarioLogueado, setUsuarioLogueado] = useState(false);
  const [esAdmin, setEsAdmin] = useState(false);
  const [vistaActualAdmin, setVistaActualAdmin] = useState('usuario');
  const [filtroActivo, setFiltroActivo] = useState<string | null>(null);
  const [tipoFiltro, setTipoFiltro] = useState('dia');
  const [filtroFavoritosActivo, setFiltroFavoritosActivo] = useState(false);
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [filtrosPanelAbierto, setFiltrosPanelAbierto] = useState(false);
  const [mostrarSplash, setMostrarSplash] = useState(true);
  const [ocultarSplash, setOcultarSplash] = useState(false);
  const [menuMobileAbierto, setMenuMobileAbierto] = useState(false);

  // Obtener favoritos del localStorage
  const getFavoritos = () => {
    if (typeof window !== 'undefined') {
      const favoritosGuardados = localStorage.getItem('feriasFavoritas');
      return favoritosGuardados ? JSON.parse(favoritosGuardados) : [];
    }
    return [];
  };

  // Guardar favoritos
  const saveFavoritos = (newFavoritos: string[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('feriasFavoritas', JSON.stringify(newFavoritos));
      setFavoritos(newFavoritos);
    }
  };

  // Verificar sesión
  useEffect(() => {
    setFavoritos(getFavoritos());
    // Aquí iría la llamada a /api/sesion
    // Por ahora simulamos el estado

    // Iniciar animación de salida después de 2.8 segundos (animación + descanso)
    const timer1 = setTimeout(() => {
      setOcultarSplash(true);
    }, 1600);

    // Remover completamente el splash después de la transición (2.8 + 0.6)
    const timer2 = setTimeout(() => {
      setMostrarSplash(false);
    }, 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const toggleFavorito = (e: React.MouseEvent, feriaId: string) => {
    e.preventDefault();
    e.stopPropagation();

    const newFavoritos = [...favoritos];
    const index = newFavoritos.indexOf(feriaId);

    if (index === -1) {
      newFavoritos.push(feriaId);
    } else {
      newFavoritos.splice(index, 1);
    }

    saveFavoritos(newFavoritos);
  };

  const toggleFiltros = () => {
    setFiltrosPanelAbierto(!filtrosPanelAbierto);
  };

  const toggleMenuMobile = () => {
    setMenuMobileAbierto(!menuMobileAbierto);
  };

  const cerrarMenuMobile = () => {
    setMenuMobileAbierto(false);
  };
  const cambiarFiltro = (tipo: string) => {
    setTipoFiltro(tipo);
    setFiltroActivo(null);
  };

  const filtrarFerias = (valor: string) => {
    setFiltroActivo(valor);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('filtroActivo', valor);
      sessionStorage.setItem('tipoFiltro', tipoFiltro);
    }
    setFiltrosPanelAbierto(false);
  };

  const limpiarFiltros = () => {
    setFiltroActivo(null);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('filtroActivo');
      sessionStorage.removeItem('tipoFiltro');
    }
  };

  const filtrarPorFavoritos = () => {
    setFiltroFavoritosActivo(!filtroFavoritosActivo);
  };

  const limpiarFiltroFavoritos = () => {
    setFiltroFavoritosActivo(false);
  };

  const ferias = [
    { id: 'tristan-narvaja', nombre: 'Tristán Narvaja', icono: '📚', barrio: 'Cordón', dia: 'Domingos' },
    { id: 'juan-paullier', nombre: 'Juan Paullier', icono: '🥬', barrio: 'Tres Cruces', dia: 'Martes' },
    { id: 'tres-cruces', nombre: 'Tres Cruces', icono: '🛒', barrio: 'La Comercial', dia: 'Sábados' },
    { id: 'calle-salto', nombre: 'Calle Salto', icono: '🥕', barrio: 'Cordón', dia: 'Sábados' },
    { id: 'democracia', nombre: 'Democracia', icono: '🌽', barrio: 'Villa Muñoz', dia: 'Domingos' },
    { id: 'acevedo-diaz', nombre: 'Acevedo Díaz', icono: '🥦', barrio: 'Parque Rodó', dia: 'Martes' },
    { id: 'san-salvador', nombre: 'San Salvador', icono: '🍅', barrio: 'Parque Rodó', dia: 'Miércoles' },
    { id: 'isla-flores', nombre: 'Isla de Flores', icono: '🥗', barrio: 'Palermo', dia: 'Jueves' },
    { id: 'martinez-trueba', nombre: 'Martínez Trueba', icono: '🍇', barrio: 'Palermo', dia: 'Martes' },
    { id: 'julio-herrera', nombre: 'Julio Herrera y Obes', icono: '🍊', barrio: 'Centro', dia: 'Viernes' },
    { id: 'acevedo-diaz-sabados', nombre: 'Acevedo Díaz', icono: '🥬', barrio: 'Cordón', dia: 'Sábados' },
    { id: 'guana', nombre: 'Guaná', icono: '🌶️', barrio: 'Cordón', dia: 'Viernes' },
    { id: 'gaboto-viernes', nombre: 'Gaboto', icono: '🛠️', barrio: 'Cordón', dia: 'Viernes' },
  ];

  const puestos = [
    {
      id: 'eduardo-vintage',
      nombre: 'Eduardo Méndez',
      feria: 'Tristán Narvaja',
      rubro: 'Antigüedades',
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    },
    {
      id: 'maria-gonzalez',
      nombre: 'María González',
      feria: 'Juan Paullier',
      rubro: 'Frutas y Verduras',
      img: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=300&fit=crop',
    },
    {
      id: 'carlos-ropa',
      nombre: 'Carlos Rodríguez',
      feria: 'Tristán Narvaja',
      rubro: 'Ropa',
      img: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400&h=300&fit=crop',
    },
    {
      id: 'ana-antiguedades',
      nombre: 'Ana Martínez',
      feria: 'Tristán Narvaja',
      rubro: 'Antigüedades',
      img: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
    },
    {
      id: 'jorge-comida',
      nombre: 'Jorge Silva',
      feria: 'Calle Salto',
      rubro: 'Comida',
      img: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400&h=300&fit=crop',
    },
    {
      id: 'lucia-ropa',
      nombre: 'Lucía Fernández',
      feria: 'Tristán Narvaja',
      rubro: 'Ropa Vintage',
      img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    },
    {
      id: 'roberto-verduras',
      nombre: 'Roberto Pérez',
      feria: 'Democracia',
      rubro: 'Frutas y Verduras',
      img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop',
    },
    {
      id: 'carmen-antiguedades',
      nombre: 'Carmen López',
      feria: 'Tristán Narvaja',
      rubro: 'Libros',
      img: 'https://images.unsplash.com/photo-1524634126442-357e0eac3c14?w=400&h=300&fit=crop',
    },
    {
      id: 'pedro-ropa',
      nombre: 'Pedro Sánchez',
      feria: 'Acevedo Díaz',
      rubro: 'Calzado',
      img: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=300&fit=crop',
    },
  ];

  const equipo = [
    {
      id: 'esteban',
      nombre: 'Esteban Rodrigues',
      cargo: 'Fundador - CEO',
      estudio: 'Estudiante de Psicología en UCU',
      img: '/img/team/fundador.png',
    },
    {
      id: 'claudia',
      nombre: 'Claudia Fagundez',
      cargo: 'Co-Fundadora - COO',
      estudio: 'Project Manager - Scrum Master',
      img: '/img/team/directora-operativa.png',
    },
    {
      id: 'gonzalo',
      nombre: 'Gonzalo Moreira',
      cargo: 'Co-Fundador - CDO',
      estudio: 'Data Analyst - ORT',
      img: '/img/team/director-marketing.png',
    },
    {
      id: 'agustin',
      nombre: 'Agustin Araújo',
      cargo: 'CMO',
      estudio: 'Estudiante de Derecho en UDELAR',
      img: '/img/team/director-imagen.png',
    },
    {
      id: 'martin',
      nombre: 'Martin Coimbra',
      cargo: 'Co-Fundador – CTO',
      estudio: 'Full Stack Developer & Product Designer',
      img: '/img/team/cto.png',
    },
  ];

  // Filtrar ferias según filtros activos
  const feriasFiltradas = ferias.filter(feria => {
    if (filtroFavoritosActivo) {
      return favoritos.includes(feria.id);
    }
    if (filtroActivo) {
      if (tipoFiltro === 'dia') {
        return feria.dia === filtroActivo;
      } else if (tipoFiltro === 'barrio') {
        return feria.barrio === filtroActivo;
      }
    }
    return true;
  });

  return (
    <div className="lobby-page">
      {mostrarSplash && (
        <div className={`splash-screen ${ocultarSplash ? 'fade-out' : ''}`} id="splashScreen">
          <div className="splash-content">
            <Image
              src="/img/favicon.png"
              alt=""
              className="splash-favicon"
              width={80}
              height={80}
            />
            <div className="splash-text">
              <span className="splash-feriando">Feriando</span>
              <span className="splash-uy">.uy</span>
            </div>
          </div>
        </div>
      )}

      <header className="lobby-header">
        <a href="/" className="logo">
          <Image
            src="/img/favicon.png"
            alt=""
            className="logo-icon"
            width={42}
            height={42}
          />
          Feriando.uy
        </a>
        <nav className="header-nav">
          <a href="#" className="nav-btn" onClick={e => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}>
            Inicio
          </a>
          <a href="#seccion-puestos" className="nav-btn">Puestos</a>
          <a href="#porque-feriando" className="nav-btn">¿Por qué Feriando?</a>
          <a href="#como-funciona" className="nav-btn">¿Cómo funciona?</a>
          <a href="#nosotros" className="nav-btn">Nosotros</a>
          <a href="#contacto" className="nav-btn">Contacto</a>
        </nav>
        <div className="auth-links">
          <a href="/login" className="auth-link">Iniciar sesión</a>
          <a href="/registro" className="auth-link">Crear cuenta</a>
        </div>
        <button className="menu-hamburguesa" onClick={toggleMenuMobile}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Menú Mobile */}
      <div className={`menu-overlay ${menuMobileAbierto ? 'visible' : ''}`} onClick={cerrarMenuMobile}></div>
      <nav className={`menu-mobile ${menuMobileAbierto ? 'visible' : ''}`}>
        <a href="#" className="menu-mobile-btn" onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          cerrarMenuMobile();
        }}>Inicio</a>
        <a href="#seccion-puestos" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Puestos</a>
        <a href="#porque-feriando" className="menu-mobile-btn" onClick={cerrarMenuMobile}>¿Por qué Feriando?</a>
        <a href="#como-funciona" className="menu-mobile-btn" onClick={cerrarMenuMobile}>¿Cómo funciona?</a>
        <a href="#nosotros" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Nosotros</a>
        <a href="#contacto" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Contacto</a>
        <div className="menu-mobile-divider"></div>
        <a href="/login" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Iniciar sesión</a>
        <a href="/registro" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Crear cuenta</a>
      </nav>
      {/* Main Container */}
      <div className="lobby-container">
        {/* Sección Mapa */}
        <div className="seccion-mapa">
          <a href="/mapa" className="opcion-mapa">
            <h2>Mapa de ferias</h2>
          </a>
        </div>

        <h2 className="ferias-titulo">
          Explorá las <span className="texto-verde">ferias</span>
        </h2>

        {/* Filtros */}
        <div className="filtros-wrapper">
          <div className="filtros-botones">
            <div className="filtro-toggle" onClick={toggleFiltros}>
              <span className="filtro-texto">Filtrar</span>
              <span className="filtro-flecha">{filtrosPanelAbierto ? '▼' : '▲'}</span>
            </div>
            <div
              className={`filtro-favoritos ${filtroFavoritosActivo ? 'activo' : ''}`}
              onClick={filtrarPorFavoritos}
            >
              <span className="filtro-favoritos-estrella">★</span>
            </div>
          </div>

          {filtrosPanelAbierto && (
            <div className="filtros-panel">
              <div className="filtros-opciones">
                <button
                  className={`filtro-btn ${tipoFiltro === 'dia' ? 'active' : ''}`}
                  onClick={() => cambiarFiltro('dia')}
                >
                  Por día
                </button>
                <button
                  className={`filtro-btn ${tipoFiltro === 'barrio' ? 'active' : ''}`}
                  onClick={() => cambiarFiltro('barrio')}
                >
                  Por barrio
                </button>
              </div>

              {tipoFiltro === 'dia' && (
                <div className="filtros-items">
                  <div className="filtro-grupo">
                    {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábados', 'Domingos'].map(dia => (
                      <div
                        key={dia}
                        className={`filtro-item ${filtroActivo === dia ? 'active' : ''}`}
                        onClick={() => filtrarFerias(dia)}
                      >
                        {dia}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tipoFiltro === 'barrio' && (
                <div className="filtros-items">
                  <div className="filtro-grupo">
                    {['Cordón', 'Tres Cruces', 'La Comercial', 'Villa Muñoz', 'Parque Rodó', 'Palermo', 'Centro'].map(barrio => (
                      <div
                        key={barrio}
                        className={`filtro-item ${filtroActivo === barrio ? 'active' : ''}`}
                        onClick={() => filtrarFerias(barrio)}
                      >
                        {barrio}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button className="btn-limpiar" onClick={limpiarFiltros}>
                🔄 Limpiar filtros
              </button>
            </div>
          )}
        </div>

        {/* Hint Scroll */}
        <div className="scroll-hint">
          <span className="scroll-hint-arrow">←</span>
          <span className="scroll-hint-text">Deslizá</span>
          <span className="scroll-hint-arrow">→</span>
        </div>

        {/* Ferias */}
        {filtroFavoritosActivo && favoritos.length === 0 ? (
          <div className="mensaje-sin-favoritos">
            <span className="mensaje-icono">★</span>
            <p>Aún no seleccionaste tus ferias favoritas</p>
            <button className="btn-ver-todas" onClick={limpiarFiltroFavoritos}>
              Ver todas las ferias
            </button>
          </div>
        ) : (
          <div className="seccion-ferias-wrapper">
            <div className="seccion-ferias">
              {feriasFiltradas.map(feria => (
                <a
                  key={feria.id}
                  href={`/${feria.id}`}
                  className="opcion-card"
                  data-dia={feria.dia}
                  data-barrio={feria.barrio}
                  data-feria={feria.id}
                >
                  <div className="icono">{feria.icono}</div>
                  <div className="opcion-card-content">
                    <h2>{feria.nombre}</h2>
                    <p className="barrio">
                      {feria.barrio} • {feria.dia}
                    </p>
                  </div>
                  <span
                    className={`estrella-favorito ${favoritos.includes(feria.id) ? 'activa' : ''}`}
                    onClick={e => toggleFavorito(e, feria.id)}
                  >
                    {favoritos.includes(feria.id) ? '★' : '☆'}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sección Puestos */}
      <div className="seccion-puestos" id="seccion-puestos">
        <h2 className="puestos-titulo">
          Conocé los <span className="texto-verde">puestos</span>
        </h2>

        <div className="scroll-hint puestos-hint">
          <span className="scroll-hint-arrow">←</span>
          <span className="scroll-hint-text">Deslizá</span>
          <span className="scroll-hint-arrow">→</span>
        </div>

        <div className="puestos-wrapper">
          <div className="puestos-carousel">
            {puestos.map(puesto => (
              <div key={puesto.id} className="puesto-card">
                <div className="puesto-imagen">
                  <img src={puesto.img} alt={puesto.nombre} />
                  <span className={`puesto-rubro rubro-${puesto.rubro.toLowerCase().replace(/\s+/g, '-')}`}>
                    {puesto.rubro}
                  </span>
                </div>
                <div className="puesto-info">
                  <div className="puesto-avatar"></div>
                  <div className="puesto-datos">
                    <span className="puesto-nombre">{puesto.nombre}</span>
                    <span className="puesto-feria">{puesto.feria}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sección ¿Por qué Feriando? */}
      <div className="seccion-extra" id="porque-feriando">
        <h2 className="porque-titulo">
          ¿Por que <span className="texto-verde">Feriando</span>?
        </h2>

        <div className="porque-feriando">
          <div className="porque-contenido">
            <div className="porque-columna">
              <h3>Para quienes caminan la feria</h3>
              <p>
                Porque la feria no se recorre al azar: se vive. Feriando te ayuda a encontrar lo que buscás,
                descubrir lo que no sabías que querías y caminar cada cuadra con más sentido y menos vueltas.
              </p>
            </div>

            <div className="porque-columna">
              <h3>Para quienes la hacen posible</h3>
              <p>
                Porque cada puesto tiene una historia. Feriando te pone en el mapa para que más personas lleguen a
                vos, valoren tu rubro y mantengan viva la feria de siempre.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sección ¿Cómo funciona? */}
      <div className="seccion-nueva" id="como-funciona">
        <h2 className="como-titulo">
          ¿Cómo <span className="texto-oscuro">funciona</span>?
        </h2>

        <div className="como-funciona">
          <div className="como-card">
            <h3>Explorá la Feria</h3>
            <p>
              Entrás, conocés todas las ferias de Montevideo, y elegís la que más se ajuste a tus gustos y tiempos.
            </p>
          </div>

          <div className="como-card">
            <h3>Encontrá lo que buscás (y lo que no)</h3>
            <p>Recorré el mapa y descubrí, más que nuevas ofertas, nuevas experiencias.</p>
          </div>

          <div className="como-card">
            <h3>Conectá con quienes venden</h3>
            <p>
              Los feriantes muestran su rubro y su lugar. Vos ya sabes a donde ir. Contactalos para reservar tus
              productos favoritos.
            </p>
          </div>
        </div>
      </div>

      {/* Sección Equipo */}
      <div className="seccion-bordo" id="nosotros">
        <h2 className="equipo-titulo">
          Conocé a nuestro <span className="texto-rojo">equipo</span>
        </h2>
        <div className="equipo-grid">
          {equipo.map(miembro => (
            <div key={miembro.id} className="equipo-card">
              <Image
                src={miembro.img}
                alt={miembro.nombre}
                className="equipo-img"
                width={120}
                height={120}
              />
              <p className="equipo-nombre">{miembro.nombre}</p>
              <p className="equipo-cargo">{miembro.cargo}</p>
              <p className="equipo-estudio">{miembro.estudio}</p>
            </div>
          ))}
          <div className="equipo-card equipo-vacio">
            <div className="equipo-img-placeholder"></div>
            <p className="equipo-nombre">Próximamente</p>
            <p className="equipo-cargo">-</p>
          </div>
        </div>
      </div>

      {/* Sección Contacto */}
      <div className="seccion-contacto" id="contacto">
        <h2 className="contacto-titulo">Contactanos</h2>
        <form className="contacto-form" onSubmit={e => e.preventDefault()}>
          <div className="form-grupo">
            <label htmlFor="nombre">Nombre completo</label>
            <input type="text" id="nombre" name="nombre" required />
          </div>
          <div className="form-grupo">
            <label htmlFor="email">Correo Electrónico</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-grupo">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje" rows={5} required></textarea>
          </div>
          <button type="submit" className="btn-enviar">
            Enviar
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer className="footer-bar">
        <span>
          Feriando.uy<span className="copyright">©</span> 2026
        </span>
        <div className="footer-divider"></div>
        <a href="/terminos" className="footer-link">
          Terminos y condiciones
        </a>
        <div className="footer-divider"></div>
        <a href="/privacidad" className="footer-link">
          Politica de Privacidad
        </a>
      </footer>
    </div>
  );
}
