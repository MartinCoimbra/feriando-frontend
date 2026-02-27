 'use client';

 import { useState } from 'react';
 import Link from 'next/link';
 import Image from 'next/image';
 import './auth.css';
 import '../lobby.css';

 export default function RegistroPage() {
     const [tipoRegistro, setTipoRegistro] = useState<'seleccion' | 'comprador' | 'vendedor'>('seleccion');
     const [formData, setFormData] = useState({
         nombre: '',
         email: '',
         password: '',
         confirmPassword: '',
         numeroFeriante: '',
     });
     const [error, setError] = useState('');
     const [loading, setLoading] = useState(false);
     const [showPassword, setShowPassword] = useState(false);
     const [menuMobileAbierto, setMenuMobileAbierto] = useState(false);

     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
         const { name, value } = e.target;
         setFormData(prev => ({ ...prev, [name]: value }));
     };

     const toggleMenuMobile = () => {
         setMenuMobileAbierto(!menuMobileAbierto);
     };

     const cerrarMenuMobile = () => {
         setMenuMobileAbierto(false);
     };

     const handleSubmit = async (e: React.FormEvent) => {
         e.preventDefault();
         setError('');

         if (formData.password !== formData.confirmPassword) {
             setError('Las contraseñas no coinciden');
             return;
         }

         if (formData.password.length < 8) {
             setError('La contraseña debe tener al menos 8 caracteres');
             return;
         }

         if (tipoRegistro === 'vendedor' && !formData.numeroFeriante) {
             setError('Debes ingresar tu número de feriante');
             return;
         }

         setLoading(true);

         try {
             const response = await fetch('/api/auth/registro', {
                 method: 'POST',
                 headers: { 'Content-Type': 'application/json' },
                 body: JSON.stringify({
                     nombre: formData.nombre,
                     email: formData.email,
                     password: formData.password,
                     tipo: tipoRegistro,
                     numeroFeriante: formData.numeroFeriante || null,
                 }),
             });

             if (!response.ok) {
                 const data = await response.json();
                 setError(data.message || 'Error al crear la cuenta');
                 return;
             }

             window.location.href = '/';
         } catch {
             setError('Error de conexión. Intenta de nuevo.');
         } finally {
             setLoading(false);
         }
     };

     const CommonHeaderAndMenu = (
         <>
             <header className="lobby-header auth-mobile-header">
                 <a href="/" className="logo">
                     <Image src="/img/favicon.png" alt="" className="logo-icon" width={42} height={42} />
                     Feriando.uy
                 </a>
                 <button className="menu-hamburguesa" onClick={toggleMenuMobile} aria-label="Abrir menú mobile">
                     <span></span>
                     <span></span>
                     <span></span>
                 </button>
             </header>
             <div className={`menu-overlay ${menuMobileAbierto ? 'visible' : ''}`} onClick={cerrarMenuMobile}></div>
             <nav className={`menu-mobile ${menuMobileAbierto ? 'visible' : ''}`}>
                 <a href="#" className="menu-mobile-btn" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); cerrarMenuMobile(); }}>Inicio</a>
                 <a href="#seccion-puestos" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Puestos</a>
                 <a href="#porque-feriando" className="menu-mobile-btn" onClick={cerrarMenuMobile}>¿Por qué Feriando?</a>
                 <a href="#como-funciona" className="menu-mobile-btn" onClick={cerrarMenuMobile}>¿Cómo funciona?</a>
                 <a href="#nosotros" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Nosotros</a>
                 <a href="#contacto" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Contacto</a>
                 <div className="menu-mobile-divider"></div>
                 <a href="/login" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Iniciar sesión</a>
                 <a href="/registro" className="menu-mobile-btn" onClick={cerrarMenuMobile}>Crear cuenta</a>
             </nav>
         </>
     );

     if (tipoRegistro === 'seleccion') {
         return (
             <div className="auth-wrapper">
                 {CommonHeaderAndMenu}

                 {/* Panel Izquierdo - Logo y Decoración */}
                 <div className="auth-left-panel">
                     <div className="fruits-decoration">
                         <span className="fruit fruit-1">🍎</span>
                         <span className="fruit fruit-2">🍊</span>
                         <span className="fruit fruit-3">🍌</span>
                         <span className="fruit fruit-4">🍉</span>
                         <span className="fruit fruit-5">🍓</span>
                         <span className="fruit fruit-6">🥝</span>
                         <span className="fruit fruit-7">🍇</span>
                         <span className="fruit fruit-8">🍑</span>
                     </div>
                     <div className="left-content">
                         <Link href="/" className="auth-logo-link-left">
                             <div className="auth-logo-left">
                                 <Image
                                     src="/img/favicon.png"
                                     alt="Feriando"
                                     width={80}
                                     height={80}
                                 />
                                 <div className="logo-text-left">
                                     <h1>Feriando</h1>
                                     <p>.uy</p>
                                 </div>
                             </div>
                         </Link>
                         <p className="left-tagline">Tu plataforma de ferias y vendedores locales</p>
                     </div>
                 </div>

                 {/* Panel Derecho - Selección */}
                 <div className="auth-right-panel">
                     <div className="form-container">
                         <div className="auth-card-header">
                             <h1 className="auth-titulo">Únete a Feriando</h1>
                             <p className="auth-subtitulo">¿Qué tipo de cuenta deseas crear?</p>
                         </div>

                         <div className="registro-tipos">
                             <button
                                 className="tipo-card comprador"
                                 onClick={() => setTipoRegistro('comprador')}
                             >
                                 <div className="tipo-icono">🛍️</div>
                                 <h3>Comprador</h3>
                                 <p>Explora ferias y descubre nuevos puestos</p>
                             </button>

                             <button
                                 className="tipo-card vendedor"
                                 onClick={() => setTipoRegistro('vendedor')}
                             >
                                 <div className="tipo-icono">🏪</div>
                                 <h3>Vendedor</h3>
                                 <p>Monta tu puesto y vende en ferias</p>
                             </button>
                         </div>

                         <div className="auth-footer">
                             <p>¿Ya tienes cuenta? <Link href="/login" className="auth-link">Inicia sesión</Link></p>
                         </div>
                     </div>
                 </div>
             </div>
         );
     }

     return (
         <div className="auth-wrapper">
             {CommonHeaderAndMenu}

             {/* Panel Izquierdo - Logo y Decoración */}
             <div className="auth-left-panel">
                 <div className="fruits-decoration">
                     <span className="fruit fruit-1">🍎</span>
                     <span className="fruit fruit-2">🍊</span>
                     <span className="fruit fruit-3">🍌</span>
                     <span className="fruit fruit-4">🍉</span>
                     <span className="fruit fruit-5">🍓</span>
                     <span className="fruit fruit-6">🥝</span>
                     <span className="fruit fruit-7">🍇</span>
                     <span className="fruit fruit-8">🍑</span>
                 </div>
                 <div className="left-content">
                     <Link href="/" className="auth-logo-link-left">
                         <div className="auth-logo-left">
                             <Image
                                 src="/img/favicon.png"
                                 alt="Feriando"
                                 width={80}
                                 height={80}
                             />
                             <div className="logo-text-left">
                                 <h1>Feriando</h1>
                                 <p>.uy</p>
                             </div>
                         </div>
                     </Link>
                     <p className="left-tagline">Tu plataforma de ferias y vendedores locales</p>
                 </div>
             </div>

             {/* Panel Derecho - Formulario */}
             <div className="auth-right-panel">
                 <div className="form-container">
                     <button
                         className="btn-volver"
                         onClick={() => setTipoRegistro('seleccion')}
                     >
                         ← Volver
                     </button>

                     <div className="auth-card-header">
                         <h1 className="auth-titulo">
                             Registro de {tipoRegistro === 'comprador' ? 'Comprador' : 'Vendedor'}
                         </h1>
                         <p className="auth-subtitulo">
                             {tipoRegistro === 'comprador'
                                 ? 'Crea tu cuenta para explorar ferias'
                                 : 'Únete como vendedor a la comunidad'}
                         </p>
                     </div>

                     <form className="auth-form" onSubmit={handleSubmit}>
                         <div className="form-group">
                             <label htmlFor="nombre">Nombre completo</label>
                             <div className="input-wrapper">
                                 <span className="input-icon">👤</span>
                                 <input
                                     type="text"
                                     id="nombre"
                                     name="nombre"
                                     placeholder="Tu nombre"
                                     value={formData.nombre}
                                     onChange={handleInputChange}
                                     required
                                 />
                             </div>
                         </div>

                         <div className="form-group">
                             <label htmlFor="email">Correo electrónico</label>
                             <div className="input-wrapper">
                                 <span className="input-icon">✉️</span>
                                 <input
                                     type="email"
                                     id="email"
                                     name="email"
                                     placeholder="tu@email.com"
                                     value={formData.email}
                                     onChange={handleInputChange}
                                     required
                                 />
                             </div>
                         </div>

                         <div className="form-group">
                             <label htmlFor="password">Contraseña</label>
                             <div className="input-wrapper">
                                 <span className="input-icon">🔐</span>
                                 <input
                                     type={showPassword ? 'text' : 'password'}
                                     id="password"
                                     name="password"
                                     placeholder="Mínimo 8 caracteres"
                                     value={formData.password}
                                     onChange={handleInputChange}
                                     required
                                     minLength={8}
                                 />
                                 <button
                                     type="button"
                                     className="toggle-password"
                                     onClick={() => setShowPassword(!showPassword)}
                                     tabIndex={-1}
                                 >
                                     {showPassword ? '👁️‍🗨️' : '👁️'}
                                 </button>
                             </div>
                         </div>

                         <div className="form-group">
                             <label htmlFor="confirmPassword">Confirmar contraseña</label>
                             <div className="input-wrapper">
                                 <span className="input-icon">✓</span>
                                 <input
                                     type={showPassword ? 'text' : 'password'}
                                     id="confirmPassword"
                                     name="confirmPassword"
                                     placeholder="Repite tu contraseña"
                                     value={formData.confirmPassword}
                                     onChange={handleInputChange}
                                     required
                                 />
                             </div>
                         </div>

                         {tipoRegistro === 'vendedor' && (
                             <div className="form-group">
                                 <label htmlFor="numeroFeriante">Número de feriante</label>
                                 <div className="input-wrapper">
                                     <span className="input-icon">🏪</span>
                                     <input
                                         type="text"
                                         id="numeroFeriante"
                                         name="numeroFeriante"
                                         placeholder="Tu número de puesto"
                                         value={formData.numeroFeriante}
                                         onChange={handleInputChange}
                                         required
                                     />
                                 </div>
                                 <p className="form-help">Te contactaremos para verificar tu información</p>
                             </div>
                         )}

                         {error && <div className="error-message">{error}</div>}

                         <button
                             type="submit"
                             className="btn-submit"
                             disabled={loading}
                         >
                             {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                         </button>
                     </form>

                     <div className="auth-footer">
                         <p>¿Ya tienes cuenta? <Link href="/login" className="auth-link">Inicia sesión</Link></p>
                         <Link href="/terminos" className="auth-link-small">Términos y condiciones</Link>
                     </div>
                 </div>
             </div>
         </div>
     );
 }
