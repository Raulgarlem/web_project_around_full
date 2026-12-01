# Around the U.S.

**Una galería privada de lugares, desde la interfaz hasta la base de datos.** Regístrate, personaliza tu perfil y guarda fotos de los lugares que quieras recordar. Cada cuenta tiene su propia colección de tarjetas.

[Probar la aplicación](https://web-project-around-full-q5lv.vercel.app/) · [Explorar la API](#api-rest) · [Consultar el estado de la API](https://web-project-around-full-phi.vercel.app/health)

Proyecto full stack de **Raúl García Lemus**, desarrollado como parte de TripleTen. [Perfil de GitHub](https://github.com/Raulgarlem)

## Qué puedes probar

1. Crea una cuenta e inicia sesión. Al recargar, la aplicación recupera el perfil y la galería.
2. Edita el nombre, la descripción y el avatar desde el perfil.
3. Añade una tarjeta con el nombre de un lugar y la URL de una imagen. Puedes ampliar la foto, dar o quitar «me gusta» y eliminar la tarjeta.
4. Cierra sesión y entra con otra cuenta para ver una galería independiente.

## Arquitectura y decisiones técnicas

| Capa | Herramientas | Cómo se usan |
| --- | --- | --- |
| Interfaz | React, TypeScript, Vite y React Router | Componentes para perfil, galería y formularios. React Context comparte el perfil. Las rutas privadas esperan a que se restaure la sesión. |
| API | Node.js, Express y TypeScript | Rutas REST, middleware de JWT, CORS y un manejador central para los errores que propagan los controladores. |
| Persistencia | MongoDB Atlas y Mongoose | Esquemas con validaciones, índice único para el correo y tarjetas vinculadas a su dueño. |
| Autenticación | bcrypt, JWT y express-rate-limit | Hash con costo 10, tokens de siete días y límites independientes en registro e inicio de sesión. |
| Despliegue | Vercel | Dos proyectos del mismo repositorio, con `client` y `server` como directorios raíz. |

El cliente envía el JWT en `Authorization: Bearer <token>`. El middleware verifica el token y deja el identificador en `req.user._id`. La API usa ese identificador para filtrar la galería y verificar la propiedad antes de borrar tarjetas o cambiar sus «me gusta». Las respuestas de usuario enumeran campos explícitos. El correo solo se expone al dueño y el hash se mantiene en la base.

## API REST

**URL base de producción:** [web-project-around-full-phi.vercel.app](https://web-project-around-full-phi.vercel.app/health).

| Acceso | Rutas | Operación |
| --- | --- | --- |
| Público | `GET /health` | Devuelve el estado del proceso sin consultar MongoDB. |
| Público | `POST /signup`, `POST /signin` | Registro e inicio de sesión. El límite por IP es de 20 peticiones por hora para registro y 10 cada 15 minutos para inicio de sesión. |
| JWT | `GET /users/me`, `PATCH /users/me`, `PATCH /users/me/avatar` | Consultar o actualizar el perfil propio. |
| JWT | `GET /users`, `GET /users/:id` | Consultar perfiles con campos limitados según quién hace la petición. |
| JWT | `GET /cards`, `POST /cards` | Listar las tarjetas propias, de más reciente a más antigua, o crear una. |
| JWT y propiedad | `DELETE /cards/:id`, `PUT /cards/:id/likes`, `DELETE /cards/:id/likes` | Borrar una tarjeta propia o cambiar su «me gusta». |

## Desarrollo local

Necesitas Node.js 24, npm y una instancia de MongoDB. Desde la raíz del repositorio, instala cada parte y copia las plantillas de configuración:

```powershell
npm ci --prefix server
npm ci --prefix client
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
node -p "require('node:crypto').randomBytes(32).toString('hex')"
```

Coloca el valor generado en `JWT_SECRET` de `server/.env`. Ejecuta `npm --prefix server run dev` y `npm --prefix client run dev` en terminales separadas. Con las plantillas, el cliente escucha en `http://localhost:3000` y la API en `http://localhost:3001`.

| Archivo | Variables |
| --- | --- |
| [`server/.env.example`](server/.env.example) | `MONGO_URI`, `PORT` local, `CLIENT_ORIGIN` y `JWT_SECRET`. |
| [`client/.env.example`](client/.env.example) | `VITE_API_URL`, la URL pública de la API que Vite incorpora al compilar. |

En Vercel, configura un `JWT_SECRET` distinto del local y una `MONGO_URI` de Atlas que apunte a `/aroundb`. Usa el origen exacto del frontend como `CLIENT_ORIGIN` y la URL del backend como `VITE_API_URL`. Vuelve a desplegar el proyecto que corresponda después de cambiar una variable.

## Verificación

```sh
npm --prefix server run build
npm --prefix server run lint
npm --prefix client run build
npm --prefix client run lint
```

Para comprobar la separación de datos, crea una tarjeta con una cuenta y consulta `GET /cards` con otra. La tarjeta queda fuera de la segunda galería y cualquier intento de borrarla o cambiar su «me gusta» recibe `403`.
