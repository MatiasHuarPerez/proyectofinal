# Sistema de Autenticación - Full Stack

Sistema simple de registro e inicio de sesión con React (Next.js) y MongoDB.

## Descripción

Proyecto Full Stack básico que incluye:
- Registro de usuarios
- Inicio de sesión
- Ruta protegida (perfil de usuario)
- Autenticación con JWT
- Base de datos MongoDB

## Librerías Utilizadas

### Frontend
- React (Next.js 15)
- Tailwind CSS

### Backend
- Next.js API Routes
- Mongoose (MongoDB)
- bcryptjs (hash de contraseñas)
- jsonwebtoken (JWT)
- nodemailer (envío de emails)

## Estructura del Proyecto

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts      # Ruta de login
│   │   │   └── registro/route.ts   # Ruta de registro
│   │   └── usuarios/
│   │       └── perfil/route.ts     # Ruta protegida
│   ├── login/page.tsx              # Página de login
│   ├── registro/page.tsx           # Página de registro
│   ├── perfil/page.tsx             # Página de perfil
│   └── usuario/[id]/page.tsx       # Ejemplo de useParams
├── lib/
│   ├── mongodb.ts                  # Conexión a MongoDB
│   ├── email.ts                    # Servicio de email
│   └── models/
│       └── User.ts                 # Modelo de usuario
```

## Instalación Local

1. Clonar el repositorio:
```bash
git clone <tu-repositorio>
cd orchids-auth-react-express
```

2. Instalar dependencias:
```bash
npm install
```

3. Crear archivo `.env.local` con las variables:
```
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/basedatos
JWT_SECRET=tu_secreto_super_seguro_aqui
```

4. Ejecutar el proyecto:
```bash
npm run dev
```

5. Abrir http://localhost:3000

## Despliegue en Vercel

1. Subir el código a GitHub
2. Ir a [vercel.com](https://vercel.com)
3. Importar el repositorio de GitHub
4. Agregar las variables de entorno:
   - `MONGODB_URI`
   - `JWT_SECRET`
5. Click en "Deploy"

## Rutas de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/auth/registro | Registrar usuario |
| POST | /api/auth/login | Iniciar sesión |
| GET | /api/usuarios/perfil | Obtener perfil (protegida) |

## Funcionalidades

- [x] Registro de usuarios
- [x] Login con email y contraseña
- [x] Hash de contraseñas con bcrypt
- [x] Autenticación JWT
- [x] Ruta protegida
- [x] localStorage para token
- [x] Validación de formularios
- [x] Diseño responsive
- [x] Interfaz en español

## Lo que NO se pudo implementar completamente

1. **Envío real de emails**: El código para enviar emails está implementado (`src/lib/email.ts`), pero requiere configurar credenciales SMTP reales (Gmail, SendGrid, etc.). Para probarlo localmente se puede usar [Ethereal](https://ethereal.email/) para crear credenciales de prueba.

2. **Variables de entorno de email**: Se necesita configurar:
   - `EMAIL_HOST`
   - `EMAIL_PORT`
   - `EMAIL_USER`
   - `EMAIL_PASS`
