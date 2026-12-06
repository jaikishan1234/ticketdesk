# AGENTS.md

## Development Guidelines

- Follow KISS (Keep It Simple, Stupid) and YAGNI (You Aren't Gonna Need It) principles.
- This is a fresher-level full-stack CRUD assignment, not an enterprise application.
- Prioritize simple, readable, and interview-friendly code.
- Use JavaScript with ES modules.
- Follow the existing project structure and naming conventions.
- Avoid unnecessary abstractions, design patterns, wrappers, and helper functions.
- Do not introduce additional dependencies without approval.
- Maintain essential security, validation, and authorization.
- Implement only the requested functionality.
- Do not refactor unrelated files.
- Do not automatically commit or push changes.
- Verify implemented functionality and report any limitations.
- Ask before making significant architectural decisions.

## Frontend Development Guidelines

### Technology Stack

- React with Vite.
- JavaScript only, no TypeScript.
- Tailwind CSS v4.
- React Router for navigation.
- Axios for API communication.
- Zustand for global state management, introduced when required.
- Manual form validation.

### Architecture

Follow a feature-based four-layer architecture:

1. Presentation layer: pages and components.
2. Application logic layer: custom hooks.
3. State management layer: Zustand feature slices and a central app.store.js.
4. Service layer: API communication.

### Folder Organization

- `src/app/`: application entry component, routing, central Zustand store and global styles.
- `src/features/`: self-contained business features, including auth, tickets and admin.
- Each feature may contain `components/`, `hooks/`, `pages/`, `services/` and a feature-specific slice when necessary.
- `src/shared/`: reusable components, layouts, services and utilities.
- `src/assets/`: static assets.
- `src/main.jsx`: React entry point.

### Development Rules

- Follow KISS and YAGNI principles.
- Create folders and files only when required.
- Keep API requests inside service files.
- Keep reusable application logic inside custom hooks.
- Use Zustand only for genuinely shared state.
- Use local React state for component-specific state.
- Do not force every operation through all four layers.
- Do not store JWT tokens in localStorage, sessionStorage or Zustand.
- Configure Axios to send HTTP-only authentication cookies using withCredentials.
- Restore authentication using GET /api/auth/me.
- Avoid unnecessary abstractions, dependencies and circular imports.
- Follow the existing backend API contracts.
- Keep the code simple, readable and interview-friendly.
- Build features incrementally, starting with authentication.
