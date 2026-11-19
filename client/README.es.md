# Around The U.S. — React

**Español** | [English](README.md)

Aplicación responsiva para compartir fotografías, conectada a una API REST. El proyecto utiliza componentes reutilizables de React, modelos estrictos de TypeScript, contexto global y estado elevado para administrar un perfil y una galería personal de lugares.

[Repositorio en GitHub](https://github.com/Raulgarlem/web_project_around_react)

## Descripción

La aplicación carga desde el servidor al usuario conectado y sus tarjetas. Permite actualizar el perfil y el avatar, publicar lugares, dar o retirar likes, eliminar tarjetas propias después de una confirmación y ampliar fotografías.

El objetivo técnico es coordinar los datos remotos y el estado de la interfaz sin manipular el DOM directamente. `App` administra el estado compartido y los flujos de API, `CurrentUserContext` expone los datos y acciones del usuario, y los componentes popup especializados gestionan los formularios.

## Funcionalidades

- Carga inicial del perfil y las tarjetas mediante `Promise.all()`.
- Sincronización con una API REST.
- Actualización del perfil y del avatar.
- Creación de tarjetas al inicio de la galería.
- Likes actualizados de forma declarativa.
- Eliminación protegida por una ventana de confirmación.
- Formularios controlados y no controlados.
- Validación del lado del cliente con mensajes accesibles.
- Indicadores de carga y controles deshabilitados durante las solicitudes.
- Ventanas emergentes controladas mediante estado elevado.
- Vista ampliada de cada fotografía con título descriptivo.
- Cierre de las ventanas emergentes desde su botón de cierre.
- Diseño adaptativo para escritorio y dispositivos móviles.
- Textos alternativos y etiquetas accesibles en imágenes y controles.

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
| ---------- | ------------------- |
| React | Componentización, composición con `children`, eventos y renderizado declarativo |
| React Context API | Datos y acciones globales sin prop drilling |
| React Hooks | Estado, efectos, contexto y referencias DOM con `useState`, `useEffect`, `useContext` y `useRef` |
| TypeScript | Modelos estrictos de API, payloads de formularios, contratos de contexto, props y callbacks |
| Fetch API / REST | Solicitudes de perfil, avatar, tarjetas, likes y eliminación |
| JavaScript asíncrono | `async`/`await`, manejo de errores, `Promise.all` y estados de carga |
| Vite | Entorno de desarrollo, Hot Module Replacement y compilación de producción |
| HTML5 / TSX | Estructura semántica de la interfaz y formularios |
| CSS3 | Diseño responsivo, Grid, Flexbox y estados visuales |
| BEM | Convención para organizar y reutilizar las clases CSS |
| ESLint | Análisis estático y mantenimiento de la calidad del código |
| Git y GitHub | Control de versiones y publicación del código fuente |

## Habilidades demostradas

- Migración de una interfaz HTML a componentes funcionales de React.
- Diseño de componentes con responsabilidades claramente delimitadas.
- Comunicación entre componentes mediante props y callbacks tipados.
- Composición de interfaces mediante la prop `children`.
- Gestión de estado de interfaz con `useState`.
- Elevación del estado compartido desde `Main` hasta el componente raíz `App`.
- Diseño y consumo de un contexto de React tipado.
- Carga de recursos remotos durante el montaje mediante `useEffect`.
- Coordinación de solicitudes concurrentes con `Promise.all`.
- Actualización inmutable de colecciones con `map`, `filter` y spread.
- Formularios controlados y formulario no controlado mediante `useRef`.
- Validación reutilizable y retroalimentación accesible.
- Gestión de estados asíncronos de carga, éxito y error.
- Renderizado de colecciones con claves estables.
- Modelado de entidades y configuraciones con interfaces y tipos de TypeScript.
- Renderizado condicional y generación dinámica de clases CSS.
- Organización escalable de archivos por componente.
- Reutilización de una base visual existente sin acoplarla a la manipulación directa del DOM.
- Configuración de scripts de desarrollo, linting y compilación.

## Arquitectura de componentes

| Componente | Responsabilidad |
| ---------- | --------------- |
| `App` | Administra el estado global, realiza solicitudes, provee el contexto y coordina mutaciones |
| `Header` | Presenta el logotipo del proyecto |
| `Main` | Consume el contexto y renderiza el perfil, las tarjetas y el popup activo |
| `Card` | Consume el contexto, muestra controles según la propiedad y gestiona interacciones |
| `Popup` | Proporciona la estructura común, el cierre y las clases dinámicas de las ventanas emergentes |
| `NewCard` | Contiene el formulario visual para una nueva tarjeta |
| `EditProfile` | Contiene el formulario visual para editar nombre y descripción |
| `EditAvatar` | Contiene el formulario visual para actualizar el avatar |
| `ImagePopup` | Muestra una fotografía ampliada y su leyenda |
| `RemoveCard` | Confirma una eliminación destructiva antes de llamar a la API |
| `Footer` | Presenta la información de copyright |

El componente raíz `App` almacena `currentUser`, `cards`, `popup` e `isLoading`. `CurrentUserContext.Provider` distribuye el usuario y las acciones de formulario, mientras callbacks tipados conectan las operaciones de tarjetas con `Main` y `Card`. Cuando `popup` vale `null`, no se renderiza ninguna ventana modal.

## Estructura del proyecto

```text
web_project_around_react/
├── public/
│   ├── blocks/                 # Estilos organizados con BEM
│   ├── images/                 # Imágenes e iconos de la interfaz
│   └── vendor/                 # Normalize y fuentes tipográficas
├── src/
│   ├── components/
│   │   ├── App.tsx
│   │   ├── Footer/
│   │   │   └── Footer.tsx
│   │   ├── Header/
│   │   │   └── Header.tsx
│   │   └── Main/
│   │       ├── Card/
│   │       │   └── Card.tsx
│   │       ├── Popup/
│   │       │   ├── EditAvatar/
│   │       │   ├── EditProfile/
│   │       │   ├── ImagePopup/
│   │       │   ├── NewCard/
│   │       │   ├── RemoveCard/
│   │       │   └── Popup.tsx
│   │       └── Main.tsx
│   ├── contexts/
│   │   └── CurrentUserContext.tsx
│   ├── interfaces/
│   │   ├── ApiConfig.ts
│   │   ├── CardData.ts
│   │   ├── CurrentUserContextType.ts
│   │   ├── FormData.ts
│   │   ├── ModalData.ts
│   │   └── UserData.ts
│   ├── types/
│   │   └── types.ts            # Barrel de exportaciones tipadas
│   ├── utils/
│   │   ├── api.ts
│   │   └── validation.ts
│   ├── index.css
│   └── main.tsx
├── eslint.config.js
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Decisiones técnicas

- La aplicación exporta una única instancia configurada de la API; los componentes no crean clientes.
- Las interfaces estrictas reflejan las respuestas del servidor y los payloads de formularios.
- `CurrentUserContext` evita pasar datos y acciones del usuario por cada nivel de componentes.
- El estado se eleva a `App` para actualizar datos y cerrar popups después de respuestas exitosas.
- `PopupConfig` permite representar distintos tipos de ventanas con una sola variable de estado.
- `Popup` recibe contenido mediante `children`, evitando duplicar la estructura del fondo, el contenedor y el botón de cierre.
- La ausencia de título identifica el popup de imagen y aplica su variante visual correspondiente.
- Las tarjetas usan `_id` como clave y comparan `owner` con el usuario antes de mostrar el botón de borrar.
- Las colecciones se actualizan de forma inmutable con `map`, `filter` y spread.
- Los formularios impiden envíos inválidos o duplicados y exponen errores con `aria-describedby` y `aria-live`.
- Los recursos estáticos se sirven desde `public` y los estilos conservan la metodología BEM del proyecto original.

## Instalación y ejecución local

1. Clona el repositorio:

   ```bash
   git clone git@github.com:Raulgarlem/web_project_around_react.git
   cd web_project_around_react
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre `http://localhost:3000` si el navegador no se abre automáticamente.

## Scripts disponibles

| Comando | Descripción |
| ------- | ----------- |
| `npm run dev` | Inicia Vite en modo desarrollo |
| `npm run build` | Comprueba TypeScript y genera la versión de producción |
| `npm run lint` | Analiza el código con ESLint |
| `npm run preview` | Sirve localmente la compilación de producción |

## Próximas mejoras

- Mover las credenciales de la API a variables de entorno para el despliegue.
- Implementar actualizaciones optimistas con estrategias de reversión.
- Mostrar errores de API mediante notificaciones visibles.
- Cerrar popups al presionar `Escape` o hacer clic en el fondo.
- Añadir pruebas automatizadas de componentes e interacciones.
- Añadir autenticación y protección de rutas.
- Configurar despliegue continuo mediante GitHub Actions.

## Autor

**Raúl García Lemus**

- [GitHub](https://github.com/Raulgarlem)
- [LinkedIn](https://www.linkedin.com/in/raulg-lemus/)
