# Páginas de Autenticación - Feriando.uy

He creado dos hermosas páginas de autenticación siguiendo la temática de Feriando:

## 📋 Páginas Creadas

### 1. **Página de Login** (`/login`)
- Ubicación: `/app/login/page.tsx`
- Estilos: `/app/login/auth.css`
- Permite que usuarios existentes inicien sesión
- Incluye botones de inicio con Google y Facebook (deshabilitados por defecto)
- Toggle de visibilidad de contraseña
- Validación en tiempo real

### 2. **Página de Registro** (`/registro`)
- Ubicación: `/app/registro/page.tsx`
- Estilos: `/app/registro/auth.css`
- Selección de tipo de usuario (Comprador o Vendedor)
- Formulario dinámico que cambia según el tipo
- Para Vendedores: Campo adicional para número de feriante
- Validación de contraseñas
- Enlace a términos y condiciones

## 🎨 Diseño

Las páginas siguen la temática de Feriando con:
- **Colores**: Verde (#67723a), Naranja (#D9822B), gradientes suaves
- **Animaciones**: Decoraciones flotantes de fondo, transiciones suaves
- **Responsive**: Totalmente adaptado a mobile, tablet y desktop
- **Iconos**: Emojis intuitivos en los campos de entrada
- **Sombras**: Efectos de profundidad modernos

## 🔗 Endpoints de API

Se han creado dos endpoints base para la autenticación:

### `POST /api/auth/login`
```json
{
  "email": "usuario@email.com",
  "password": "contraseña"
}
```

**Respuesta exitosa (200):**
```json
{
  "message": "Login exitoso",
  "user": {
    "id": "1",
    "email": "usuario@email.com",
    "nombre": "Usuario"
  }
}
```

### `POST /api/auth/registro`
```json
{
  "nombre": "John Doe",
  "email": "usuario@email.com",
  "password": "contraseña",
  "tipo": "comprador" | "vendedor",
  "numeroFeriante": "12345" // solo si tipo = "vendedor"
}
```

**Respuesta exitosa (201):**
```json
{
  "message": "Registro exitoso",
  "user": {
    "id": "1",
    "nombre": "John Doe",
    "email": "usuario@email.com",
    "tipo": "comprador"
  }
}
```

## 📝 Próximos Pasos

Para completar la funcionalidad de autenticación, necesitas:

1. **Conectar Base de Datos**
   - Implementar lógica en `/app/api/auth/login/route.ts`
   - Implementar lógica en `/app/api/auth/registro/route.ts`
   - Usar bcrypt para hashear contraseñas

2. **Gestión de Sesiones**
   - Crear cookies de sesión o JWT tokens
   - Implementar middleware de autenticación
   - Crear endpoint `/api/auth/logout`

3. **Validación en Backend**
   - Verificar emails únicos
   - Validar números de feriante con la BD
   - Verificar credenciales en login

4. **OAuth (Opcional)**
   - Habilitar Google OAuth
   - Habilitar Facebook OAuth
   - Integrar con proveedores

5. **Recuperación de Contraseña**
   - Crear página `/forgot-password`
   - Implementar envío de emails
   - Crear página de reset

## 🎯 Características Implementadas

✅ Formularios completos y validados  
✅ Interfaz moderna y responsive  
✅ Manejo de errores  
✅ Toggle de visibilidad de contraseña  
✅ Selección de tipo de usuario  
✅ Campos dinámicos según tipo  
✅ Links a política y términos  
✅ Animaciones de fondo  
✅ Integración con página principal  

## 📱 Responsive Breakpoints

- **Desktop**: 768px y más
- **Tablet**: 480px - 768px
- **Mobile**: Menos de 480px

La interfaz se adapta automáticamente con mejoras para touch en móvil.

## 🔐 Seguridad

⚠️ **IMPORTANTE**: Los endpoints actualmente son placeholders. Para producción:
- Usa HTTPS siempre
- Valida todas las inputs en el backend
- Usa contraseñas hasheadas (bcrypt, argon2)
- Implementa rate limiting
- Usa CSRF tokens
- Valida CORS apropiadamente
- Implementa MFA opcional
