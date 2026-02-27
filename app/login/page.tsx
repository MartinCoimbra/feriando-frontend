'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './auth.css';
import '../lobby.css';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [menuMobileAbierto, setMenuMobileAbierto] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                const data = await response.json();
                setError(data.message || 'Error al iniciar sesión');
                return;
            }

            window.location.href = '/';
        } catch {
            setError('Error de conexión. Intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    const toggleMenuMobile = () => {
        setMenuMobileAbierto(!menuMobileAbierto);
    };

    const cerrarMenuMobile = () => {
        setMenuMobileAbierto(false);
    };

    return (
        <div className="auth-wrapper">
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
                    <div className="auth-card-header">
                        <h1 className="auth-titulo">Iniciar sesión</h1>
                        <p className="auth-subtitulo">Bienvenido de vuelta a Feriando</p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="email">Correo electrónico</label>
                            <div className="input-wrapper">
                                <span className="input-icon">✉️</span>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="tu@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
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
                                    placeholder="Tu contraseña"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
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

                        {error && <div className="error-message">{error}</div>}

                        <button
                            type="submit"
                            className="btn-submit"
                            disabled={loading}
                        >
                            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
                        </button>
                    </form>

                    <div className="auth-divider">
                        <span>o</span>
                    </div>

                    <div className="social-buttons">
                        <button className="btn-social btn-google" disabled>
                            <svg viewBox="0 0 24 24" className="social-icon">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Google
                        </button>
                        <button className="btn-social btn-facebook" disabled>
                            <svg viewBox="0 0 24 24" className="social-icon">
                                <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            Facebook
                        </button>
                    </div>

                    <div className="auth-footer">
                        <p>¿No tienes cuenta? <Link href="/registro" className="auth-link">Regístrate aquí</Link></p>
                        <Link href="/privacidad" className="auth-link-small">Política de privacidad</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
