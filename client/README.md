# Around The U.S. — React

**English** | [Español](README.es.md)

A responsive photo-sharing application connected to a REST API. The project uses reusable React components, strict TypeScript models, global context, lifted state, and declarative updates to manage a user profile and a personal gallery of places.

[GitHub repository](https://github.com/Raulgarlem/web_project_around_react)

## Overview

The application loads the signed-in user and cards from the server. Users can update their profile and avatar, publish new places, like or unlike cards, remove their own cards after confirmation, and open photographs in an expanded view.

The main technical goal is to coordinate remote data and interface state without manipulating the DOM directly. `App` owns the shared state and API workflows, `CurrentUserContext` exposes user-related actions, and specialized popup components manage form input and submission.

## Features

- Initial profile and card loading with `Promise.all()`.
- Live synchronization with a REST API.
- Profile and avatar updates.
- Creation of new cards at the beginning of the gallery.
- Like and unlike operations with declarative state replacement.
- Protected card deletion with an explicit confirmation popup.
- Controlled and uncontrolled React forms.
- Client-side validation with accessible error messages.
- Loading indicators and disabled controls during requests.
- Popup visibility controlled with lifted React state.
- Expanded image view with a descriptive caption.
- Popup closing through a shared close control.
- Responsive layout for desktop and mobile screens.
- Alternative text and accessible labels for images and controls.

## Technologies

| Technology | Use in the project |
| ---------- | ------------------ |
| React | Component composition, `children`, events, and declarative rendering |
| React Context API | Shared user data and mutation handlers without prop drilling |
| React Hooks | State, effects, context consumption, and DOM references with `useState`, `useEffect`, `useContext`, and `useRef` |
| TypeScript | Strict API models, form payloads, context contracts, props, and callbacks |
| Fetch API / REST | Profile, avatar, card, like, and delete requests |
| Async JavaScript | `async`/`await`, error handling, `Promise.all`, and loading states |
| Vite | Development environment, Hot Module Replacement, and production builds |
| HTML5 / TSX | Semantic interface and form structure |
| CSS3 | Responsive design, Grid, Flexbox, and interaction states |
| BEM | Predictable and reusable CSS class organization |
| ESLint | Static analysis and code-quality checks |
| Git and GitHub | Version control and source-code publishing |

## Skills demonstrated

- Migrating an HTML interface to functional React components.
- Designing components with clearly defined responsibilities.
- Communicating between components through typed props and callbacks.
- Composing interfaces through the `children` prop.
- Managing interface state with `useState`.
- Lifting shared state from `Main` to the root `App` component.
- Designing and consuming a typed React context.
- Loading remote resources once during mounting with `useEffect`.
- Coordinating concurrent requests with `Promise.all`.
- Updating immutable collections with `map`, `filter`, and spread syntax.
- Implementing controlled forms and an uncontrolled form with `useRef`.
- Building reusable validation and accessible feedback states.
- Managing asynchronous loading, success, and failure paths.
- Rendering collections with stable keys.
- Modeling entities and configurations with TypeScript interfaces and types.
- Conditional rendering and dynamic CSS class generation.
- Organizing files by component for improved scalability.
- Reusing an existing visual foundation without direct DOM manipulation.
- Configuring development, linting, and production build scripts.

## Component architecture

| Component | Responsibility |
| --------- | -------------- |
| `App` | Owns global state, performs API requests, provides context, and coordinates mutations |
| `Header` | Displays the project logo |
| `Main` | Consumes the user context and renders the profile, cards, and active popup |
| `Card` | Consumes context, renders ownership-aware controls, and handles card interactions |
| `Popup` | Provides the shared popup structure, close control, and dynamic classes |
| `NewCard` | Contains the visual form for creating a card |
| `EditProfile` | Contains the visual form for editing the name and description |
| `EditAvatar` | Contains the visual form for updating the avatar |
| `ImagePopup` | Displays an expanded photograph and its caption |
| `RemoveCard` | Confirms a destructive card deletion before the API request |
| `Footer` | Displays copyright information |

The root `App` component stores `currentUser`, `cards`, `popup`, and `isLoading`. `CurrentUserContext.Provider` distributes the user and form actions, while typed callbacks pass card operations to `Main` and `Card`. When `popup` is `null`, no modal is rendered.

## Project structure

```text
web_project_around_react/
├── public/
│   ├── blocks/                 # BEM-organized styles
│   ├── images/                 # Interface images and icons
│   └── vendor/                 # Normalize and font files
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
│   │   └── types.ts            # Typed export barrel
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

## Technical decisions

- The application exports one configured API instance; components never create API clients.
- Strict interfaces mirror the server responses and form payloads.
- `CurrentUserContext` prevents user data and form actions from being passed through every component level.
- State is lifted to `App` so successful requests can update local data and close popups centrally.
- `PopupConfig` represents different popup types with a single state variable.
- `Popup` receives content through `children`, preventing duplication of the overlay, container, and close button.
- A missing title identifies the image popup and applies its corresponding visual variant.
- Cards use `_id` as a stable key and compare `owner` with the current user before showing delete controls.
- Collection updates use immutable `map`, `filter`, and spread operations.
- Forms disable submission while invalid or loading and expose errors through `aria-describedby` and `aria-live`.
- Static resources are served from `public`, while styles retain the BEM methodology used by the original project.

## Local setup

1. Clone the repository:

   ```bash
   git clone git@github.com:Raulgarlem/web_project_around_react.git
   cd web_project_around_react
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` if the browser does not open automatically.

## Available scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Starts Vite in development mode |
| `npm run build` | Checks TypeScript and generates a production build |
| `npm run lint` | Analyzes the source code with ESLint |
| `npm run preview` | Serves the production build locally |

## Planned improvements

- Move API credentials to environment variables for deployment.
- Add optimistic UI updates with rollback strategies.
- Present API errors through user-facing notifications.
- Close popups by pressing `Escape` or clicking the overlay.
- Add automated component and interaction tests.
- Add authentication and route protection.
- Configure continuous deployment with GitHub Actions.

## Author

**Raúl García Lemus**

- [GitHub](https://github.com/Raulgarlem)
- [LinkedIn](https://www.linkedin.com/in/raulg-lemus/)
