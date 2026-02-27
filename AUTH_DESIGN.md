# 🎨 Guía Visual de las Páginas de Autenticación

## Vista Previa

### Página de Login

```
┌─────────────────────────────────────────┐
│                                         │
│           [Logo] Feriando.uy            │
│                                         │
│   ┌───────────────────────────────────┐ │
│   │      Iniciar sesión               │ │
│   │  Bienvenido de vuelta a Feriando  │ │
│   │                                   │ │
│   │  [✉️] tu@email.com               │ │
│   │  [🔐] Contraseña        [👁️]    │ │
│   │                                   │ │
│   │  [═══ INICIAR SESIÓN ═══]        │ │
│   │                                   │ │
│   │  ────────── o ──────────          │ │
│   │                                   │ │
│   │  [🔵 Google] [🔵 Facebook]       │ │
│   │                                   │ │
│   │  ¿No tienes cuenta?              │ │
│   │  Regístrate aquí                 │ │
│   │                                   │ │
│   └───────────────────────────────────┘ │
│                                         │
│   Política de privacidad                │
│                                         │
└─────────────────────────────────────────┘
```

### Página de Registro (Paso 1: Selección)

```
┌─────────────────────────────────────────┐
│                                         │
│           [Logo] Feriando.uy            │
│                                         │
│   ┌───────────────────────────────────┐ │
│   │      Únete a Feriando             │ │
│   │  ¿Qué tipo de cuenta deseas?      │ │
│   │                                   │ │
│   │  ┌──────────┐  ┌──────────┐      │ │
│   │  │    🛍️   │  │   🏪    │      │ │
│   │  │ Comprador│  │ Vendedor │      │ │
│   │  │ Explora  │  │ Monta tu │      │ │
│   │  │ ferias   │  │ puesto   │      │ │
│   │  └──────────┘  └──────────┘      │ │
│   │                                   │ │
│   │  ¿Ya tienes cuenta?              │ │
│   │  Inicia sesión                   │ │
│   │                                   │ │
│   └───────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

### Página de Registro (Paso 2: Formulario)

```
┌─────────────────────────────────────────┐
│                                         │
│           [Logo] Feriando.uy            │
│                                         │
│   ┌───────────────────────────────────┐ │
│   │ ← Volver                          │ │
│   │                                   │ │
│   │   Registro de Comprador            │ │
│   │  Crea tu cuenta para explorar    │ │
│   │                                   │ │
│   │  [👤] John Doe                   │ │
│   │  [✉️] tu@email.com               │ │
│   │  [🔐] Contraseña        [👁️]    │ │
│   │  [✓] Confirmar contras           │ │
│   │                                   │ │
│   │  [═════ CREAR CUENTA ═════]      │ │
│   │                                   │ │
│   │  ¿Ya tienes cuenta?              │ │
│   │  Inicia sesión                   │ │
│   │  Términos y condiciones          │ │
│   │                                   │ │
│   └───────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

## 🎯 Características de Diseño

### Colores Principales
- **Fondo**: Gradiente verde (de #67723a a #5a9a47)
- **Tarjeta**: Blanco con sombra suave
- **Textos**: Gris oscuro (#333), Gris (#666)
- **Acentos**: Verde (#67723a), Naranja (#D9822B)

### Animaciones
- ✨ Decoraciones flotantes en el fondo
- 🎯 Hover suave en botones
- 📱 Transiciones en inputs
- ✓ Toggle de visibilidad de contraseña

### Responsive
- **Desktop** (1200px+): Ancho máximo 450px, texto grande
- **Tablet** (768px-1200px): Mejor uso del espacio
- **Mobile** (<768px): 
  - Padding reducido
  - Botones sociales en columna en mobile
  - Font-size 16px para evitar zoom iOS
  - Tipografía optimizada

## 🔌 Integración con el Sistema

### Flujo de Usuario

1. **Desde la página principal**
   - Click en "Iniciar sesión" → `/login`
   - Click en "Crear cuenta" → `/registro`

2. **En Login**
   - Ingresa email y contraseña
   - Opcionalmente usa Google/Facebook
   - Redirige a `/` si es exitoso

3. **En Registro**
   - Selecciona tipo (Comprador/Vendedor)
   - Completa formulario según tipo
   - Redirige a `/` si es exitoso

### Estados y Mensajes

- ❌ **Error**: Fondo rojo suave, texto rojo
- ⏳ **Loading**: Botón deshabilitado, texto cambia
- ✅ **Éxito**: Redirección automática

## 📦 Archivos Creados

```
feriando-next/
├── app/
│   ├── login/
│   │   ├── page.tsx          (Componente Login)
│   │   └── auth.css          (Estilos)
│   ├── registro/
│   │   ├── page.tsx          (Componente Registro)
│   │   └── auth.css          (Estilos)
│   └── api/
│       └── auth/
│           ├── login/
│           │   └── route.ts   (Endpoint POST /api/auth/login)
│           └── registro/
│               └── route.ts   (Endpoint POST /api/auth/registro)
└── AUTH_PAGES.md             (Este archivo)
```

## 🧪 Pruebas Locales

Para probar las nuevas páginas:

1. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

2. **Abre en tu navegador**
   - Login: `http://localhost:3000/login`
   - Registro: `http://localhost:3000/registro`

3. **Prueba responsividad**
   - Abre DevTools (F12)
   - Toggle device toolbar (Ctrl+Shift+M)
   - Prueba en diferentes resoluciones

4. **Verifica interacciones**
   - Haz click en los inputs
   - Prueba toggle de contraseña
   - Intenta enviar el formulario
   - Verifica mensajes de error

## 💡 Personalizaciones Posibles

### Cambiar Colores
En `auth.css`, busca:
```css
background: linear-gradient(135deg, #67723a 0%, #5a9a47 100%);
border-color: #67723a;
color: #67723a;
```

### Cambiar Iconos
En los componentes TSX, reemplaza los emojis:
```jsx
<span className="input-icon">✉️</span> {/* Cambiar emoji aquí */}
```

### Agregar Logo Personalizado
Reemplaza la imagen en:
```jsx
<Image src="/img/favicon.png" alt="Feriando" width={50} height={50} />
```

### Agregar Más Proveedores OAuth
Duplica los botones y agrega nuevos:
```jsx
<button className="btn-social btn-apple" disabled>
  <svg>...</svg>
  Apple
</button>
```

## ⚠️ Próximos Pasos

1. Implementar lógica de autenticación en los endpoints
2. Conectar con base de datos
3. Agregar validación adicional
4. Implementar OAuth real
5. Agregar página de recuperación de contraseña
6. Agregar confirmación de email
