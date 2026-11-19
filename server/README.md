# Around the U.S. — API con Express, TypeScript y MongoDB

API REST desarrollada como parte del programa de Ingeniería de Software de
TripleTen. Proporciona endpoints JSON para administrar usuarios y tarjetas de
la aplicación Around the U.S.

## Funcionalidades

- Consulta, creación y actualización de usuarios.
- Consulta, creación y eliminación de tarjetas.
- Likes únicos por usuario y cálculo dinámico del campo `isLiked`.
- Validación de los datos mediante esquemas de Mongoose.
- Respuestas centralizadas para errores `400`, `404` y `500`.
- Autorización temporal mediante un usuario de prueba fijo.

## Tecnologías y técnicas utilizadas

- Node.js y Express 5.
- TypeScript y ES Modules.
- MongoDB y Mongoose.
- Expresiones regulares y validadores personalizados.
- Arquitectura modular con modelos, controladores, rutas y middleware.
- ESLint, Prettier y EditorConfig.
- `tsx` para desarrollo con hot reload.

## Estructura

```text
web_project_around_express/
├── src/
│   ├── controllers/
│   │   ├── cards.ts
│   │   └── users.ts
│   ├── middleware/
│   │   └── error-handler.ts
│   ├── models/
│   │   ├── card.ts
│   │   ├── url-pattern.ts
│   │   └── user.ts
│   ├── routes/
│   │   ├── cards.ts
│   │   ├── index.ts
│   │   └── users.ts
│   ├── types/
│   │   └── express/
│   │       └── index.d.ts
│   └── app.ts
├── .editorconfig
├── .gitignore
├── eslint.config.js
├── package.json
└── tsconfig.json
```

## Endpoints

### Usuarios

| Método  | Endpoint           | Descripción                    |
| ------- | ------------------ | ------------------------------ |
| `GET`   | `/users`           | Devuelve todos los usuarios.   |
| `GET`   | `/users/me`        | Devuelve el usuario actual.    |
| `GET`   | `/users/:id`       | Devuelve un usuario por `_id`. |
| `POST`  | `/users`           | Crea un usuario.               |
| `PATCH` | `/users/me`        | Actualiza `name` y `about`.    |
| `PATCH` | `/users/me/avatar` | Actualiza el avatar.           |

### Tarjetas

| Método   | Endpoint           | Descripción                         |
| -------- | ------------------ | ----------------------------------- |
| `GET`    | `/cards`           | Devuelve todas las tarjetas.        |
| `POST`   | `/cards`           | Crea una tarjeta.                   |
| `DELETE` | `/cards/:id`       | Elimina una tarjeta por `_id`.      |
| `PUT`    | `/cards/:id/likes` | Agrega el like del usuario actual.  |
| `DELETE` | `/cards/:id/likes` | Elimina el like del usuario actual. |

Todas las respuestas que contienen tarjetas incluyen el campo booleano
`isLiked`, calculado a partir del usuario temporal y el array `likes`.

## Instalación y ejecución

Requisitos: Node.js 20 o posterior, npm y MongoDB local.

```bash
npm install
npm run dev
```

El servidor se inicia en `http://localhost:3000` y se conecta a
`mongodb://localhost:27017/aroundb`.

## Comandos

| Comando         | Descripción                             |
| --------------- | --------------------------------------- |
| `npm run dev`   | Inicia el servidor con hot reload.      |
| `npm run build` | Compila TypeScript en `dist/`.          |
| `npm start`     | Ejecuta la versión compilada.           |
| `npm run lint`  | Ejecuta el análisis estático de `src/`. |

## Manejo de errores

- `400`: datos inválidos o `_id` con formato incorrecto.
- `404`: recurso o ruta inexistente.
- `500`: error interno inesperado.

Las respuestas de error contienen únicamente el campo `message`.

## Autor

**Raul Garcia Lemus**
