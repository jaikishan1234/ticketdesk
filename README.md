# TicketDesk

A full-stack support ticket management system built for a Full Stack Developer practical assignment.

## Project overview

TicketDesk lets users raise support tickets and track their progress, while administrators monitor every ticket, search and filter the queue, and update ticket statuses. The project is a separate React single-page frontend and a Node.js/Express REST API, backed by MongoDB, with cookie-based JWT authentication and role-based access control.

TicketDesk supports two roles:

- **User** — the default role for public registrations. Users manage only their own tickets and may edit or delete them while they are still open.
- **Administrator** — a seeded account that can view every ticket, see who raised it, search and filter the queue, and update ticket statuses. Administrators cannot create or edit tickets on behalf of users.

## Features

### Regular user

- Register a new account, sign in, and sign out.
- Create a ticket with a title, description, and priority (`Low`, `Medium`, `High`).
- View a personal ticket list with summary counts for total, open, in-progress, and resolved tickets.
- Page through the ticket list five tickets at a time; summary counts always cover every ticket.
- Open a ticket detail page showing status, priority, description, and timestamps.
- Edit or delete a ticket only while its status is `Open`.
- Track ticket status changes made by an administrator.
- Confirmation dialog before deleting a ticket.

### Administrator

- Sign in with a seeded administrator account.
- View every ticket in the system, including the creator's name and email.
- Open any ticket's detail page.
- Search tickets by title (case-insensitive substring match, with debounced input).
- Filter tickets by status and by priority.
- Combine search text with status and priority filters.
- Page through matching tickets five at a time; changing or clearing search and filters returns to the first page.
- Update a ticket's status to `Open`, `In Progress`, or `Resolved`.

### General

- HTTP-only cookie authentication with automatic session restoration on reload.
- Role-based route protection on the frontend and authorization middleware on the backend.
- Server-side validation for every write operation, with matching client-side validation.
- Responsive layout: stacked cards on mobile, tables on larger screens, collapsible mobile navigation.
- Loading, empty, error, and success states throughout the interface.
- Toast notifications for completed actions and failures.
- Persistent MongoDB storage.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, React Router 7, Tailwind CSS 4 |
| Frontend state | Zustand 5 (authentication state only) |
| HTTP client | Axios (with credentials enabled) |
| UI utilities | lucide-react icons, react-hot-toast |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose 9 |
| Authentication | JSON Web Tokens in HTTP-only cookies, bcrypt password hashing |
| Validation | express-validator |
| API security | Helmet, CORS, express-rate-limit, cookie-parser |
| Development tooling | ESLint 10, nodemon, npm, Git and GitHub |

## Project structure

```text
ticketdesk/
├── client/
│   ├── src/
│   │   ├── app/                  # App shell, routes, Zustand store, global styles
│   │   │   └── pages/            # 404 page
│   │   ├── assets/               # Auth page illustration
│   │   ├── features/
│   │   │   ├── auth/             # Auth slice, redirects, components, hooks, pages, services
│   │   │   ├── tickets/          # Ticket components, hooks, pages, services, helpers
│   │   │   └── admin/            # Admin components, hooks, pages, services
│   │   ├── shared/               # Reusable components and the shared Axios client
│   │   └── main.jsx              # React entry point
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/               # Environment validation and MongoDB connection
│   │   ├── controllers/          # Auth, ticket, and admin request handlers
│   │   ├── middleware/           # Authentication, validation, and error handling
│   │   ├── models/               # User and Ticket Mongoose models
│   │   ├── routes/               # Auth, ticket, and admin routers
│   │   ├── scripts/              # Administrator and demo data seed scripts
│   │   ├── validators/           # express-validator chains
│   │   ├── app.js                # Express app and global middleware
│   │   └── server.js             # Connects to MongoDB, then starts the server
│   ├── .env.example
│   └── package.json
├── .gitignore
├── AGENTS.md
└── README.md
```

## Architecture

### Frontend

The client follows a feature-based structure with four layers:

1. **Presentation** — pages and components in `src/features/*/pages` and `src/features/*/components`.
2. **Application logic** — custom hooks such as `useAuth`, `useTickets`, and `useAdminTickets` manage loading, errors, request de-duplication, and debounced search.
3. **State management** — a small Zustand store (`src/app/app.store.js` plus the auth slice) holds the authenticated user and the session-initialization flag. Everything else is local component state.
4. **Service layer** — one service module per feature wraps the API calls, so components never call Axios directly.

Shared UI (dashboard layout, confirmation dialog, alert) and the configured Axios instance live in `src/shared`. Axios sends cookies with every request and takes its base URL from `VITE_API_URL`.

### Backend

A request travels through the following layers:

1. **Route** (`src/routes`) — declares the method, path, and middleware chain.
2. **Authentication middleware** — verifies the JWT cookie and loads the current user (`protect`); administrator routes also pass through `adminOnly`.
3. **Validator chain** — express-validator rules from `src/validators` check the body, query, or route parameter.
4. **Validation middleware** — returns a `400` response with field-level errors when a rule fails.
5. **Controller** (`src/controllers`) — applies ownership rules and queries the models.
6. **Model** (`src/models`) — Mongoose schemas enforce types, enums, lengths, and timestamps.

A central error handler returns a consistent JSON error shape (and hides internal details for server errors), while a 404 handler covers unknown routes.

### Frontend-to-backend communication

Pages call hooks, hooks call feature services, and services call the shared Axios instance. The backend answers with JSON that includes a `success` flag plus the response data. Authentication state lives entirely in an HTTP-only cookie, so frontend JavaScript never reads the token; on startup the app calls `GET /api/auth/me` to restore the session.

## Prerequisites

- **Node.js** 20.19.x or 22.13+ (developed with Node.js 22.13 and npm 11).
- **npm** (bundled with Node.js).
- **Git**.
- A **MongoDB** database: either a free MongoDB Atlas cluster or a local MongoDB server.
- A terminal. The commands below use Windows PowerShell.

## Local installation and setup

### 1. Clone the repository

```powershell
git clone https://github.com/jaikishan1234/ticketdesk.git
cd ticketdesk
```

### 2. Install backend dependencies

```powershell
cd server
npm install
```

### 3. Create and configure the backend environment file

```powershell
Copy-Item .env.example .env
```

Open `server/.env` and fill in the values described in [Environment variables](#environment-variables). At minimum, set `MONGODB_URI` and `JWT_SECRET`.

### 4. Configure MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write permissions.
3. Add your current IP address under **Network Access**.
4. Copy the cluster's connection string and use it as `MONGODB_URI`, replacing `<username>`, `<password>`, and `<cluster-host>` with your own values. Add a database name (for example `ticketdesk`) before the query string:

```text
mongodb+srv://<username>:<password>@<cluster-host>/ticketdesk?retryWrites=true&w=majority
```

If your password contains special characters such as `@`, `:`, or `/`, URL-encode them first.

### 5. Generate a JWT secret

Run the following command and copy the output into `JWT_SECRET` in `server/.env`:

```powershell
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 6. Seed the administrator account

Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `server/.env`, then run the seed script from the `server` directory:

```powershell
npm run seed:admin
```

The script connects to the configured database and creates one account with the `admin` role. Re-running it is safe: if the administrator already exists it skips creation, and if a regular user already owns the email it stops without changing anything.

### 7. Seed demo data (optional)

To populate the database with three fictional regular users and 15 sample tickets, run the demo seed script from the `server` directory:

```powershell
npm run seed:demo
```

This is optional and intended for demonstration databases only. Re-running it is safe: existing demo accounts and sample tickets are detected and skipped, never duplicated or overwritten. See [Demo accounts](#demo-accounts) for the account details.

### 8. Start the backend

From the `server` directory:

```powershell
npm run dev
```

The API starts on `http://localhost:5000`. Confirm it with `http://localhost:5000/api/health`. (`npm start` runs the server without nodemon.)

### 9. Start the frontend

Open a second PowerShell terminal and run:

```powershell
cd ticketdesk/client
npm install
Copy-Item .env.example .env
npm run dev
```

`client/.env` should contain `VITE_API_URL=http://localhost:5000/api`. The value must include the `/api` suffix.

### 10. Open the application

Visit `http://localhost:5173`, register a regular account, or sign in with the administrator account created in step 6.

For a production-style frontend check, stop the development frontend first, then rebuild and serve the production bundle:

```powershell
npm run build
npm run preview -- --port 5173
```

The preview server must run on an origin that the backend's `CLIENT_URL` allows (`http://localhost:5173` by default). Vite's default preview port is not permitted by that configuration, so passing `--port 5173` avoids CORS failures.

## Environment variables

Both `.env` files are ignored by Git and must never be committed. The values below are safe local examples; use your own credentials.

### Backend (`server/.env`)

| Variable | Purpose | Example |
| --- | --- | --- |
| `NODE_ENV` | Runtime environment. In `production` the auth cookie is marked `Secure`. | `development` |
| `PORT` | Port for the Express server. | `5000` |
| `MONGODB_URI` | MongoDB connection string used by the API and the seed script. | `mongodb+srv://<user>:<password>@<cluster-host>/ticketdesk?retryWrites=true&w=majority` |
| `CLIENT_URL` | The single frontend origin allowed by CORS. Must match the URL the browser uses. | `http://localhost:5173` |
| `JWT_SECRET` | Secret used to sign and verify JSON Web Tokens. Use a long random value. | Output of the `crypto.randomBytes(64)` command |
| `ADMIN_NAME` | Display name for the seeded administrator. | `TicketDesk Admin` |
| `ADMIN_EMAIL` | Email address for the seeded administrator. | `admin@example.com` |
| `ADMIN_PASSWORD` | Password for the seeded administrator. Minimum 8 characters, maximum 72 bytes. | A strong password you choose |

`MONGODB_URI` and `JWT_SECRET` are required at startup; the server exits with a clear error if either is missing. The seed script loads the same configuration file and additionally requires the three `ADMIN_*` variables.

### Frontend (`client/.env`)

| Variable | Purpose | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the backend API, including the `/api` prefix. Vite embeds it at build time. | `http://localhost:5000/api` |

## Database design

TicketDesk uses two MongoDB collections with a simple one-to-many relationship.

### User

| Field | Type | Rules |
| --- | --- | --- |
| `name` | String | Required, trimmed, 2–50 characters |
| `email` | String | Required, trimmed, lowercased, unique index |
| `password` | String | Required, bcrypt hash, excluded from queries by default (`select: false`) |
| `role` | String | Enum of `user` or `admin`, defaults to `user` |
| `createdAt`, `updatedAt` | Date | Added automatically by Mongoose timestamps |

The unique index on `email` prevents duplicate registrations, and the controller also returns a `409` for a duplicate email.

### Ticket

| Field | Type | Rules |
| --- | --- | --- |
| `title` | String | Required, trimmed, 5–100 characters |
| `description` | String | Required, trimmed, 10–2000 characters |
| `priority` | String | Required, enum of `Low`, `Medium`, `High` |
| `status` | String | Enum of `Open`, `In Progress`, `Resolved`, defaults to `Open` |
| `creator` | ObjectId | Required reference to the `User` collection, indexed |
| `createdAt`, `updatedAt` | Date | Added automatically by Mongoose timestamps |

`Ticket.creator` links each ticket to exactly one user. There is no denormalized copy of the creator's details; administrator responses populate the creator's name and email at query time.

### Why MongoDB

The ticket documents map naturally onto JSON API responses, so the models stay close to the data the frontend consumes. Mongoose gives schema-level requirements, enums, and timestamps without a separate migration step, and MongoDB Atlas provides a free managed database that is quick to set up for a local assignment. No performance claims are made here; the choice reflects simplicity and fit for this project's size.

## Authentication and authorization

- **Password hashing** — passwords are hashed with bcrypt before storage and are never returned by any endpoint.
- **JWT in HTTP-only browser cookies** — a successful login signs a token containing the user ID and sets it in an HTTP-only cookie (`SameSite=Lax`, `Path=/`, one-day lifetime), marked `Secure` when `NODE_ENV=production`. Because the cookie is HTTP-only, the JWT is inaccessible to frontend JavaScript and is never placed in local storage or session storage. Zustand holds only the authenticated user's information (ID, name, email, role) for rendering and route protection, not the token.
- **Session restoration** — on startup the frontend calls `GET /api/auth/me`; a `401` leaves the user signed out, while a successful response repopulates the user in the Zustand store.
- **Role-based authorization** — the `protect` middleware verifies the cookie and loads the current user; `adminOnly` then rejects non-administrators on every administrator route. The frontend mirrors this with role-aware protected routes and redirects.
- **Ticket ownership** — every user-ticket query includes `creator: req.user._id`, so another user's ticket ID returns `404` rather than exposing data.
- **Open-only changes** — the backend rejects updates and deletions of tickets whose status is not `Open`, and re-checks the status inside the write query. The interface hides edit and delete actions for other statuses.
- **Administrator seeding** — administrators are never created through public registration. Registration always assigns the `user` role, and the seed script is the only way to create an administrator.
- **Validation and protected fields** — every write endpoint validates its input with express-validator. Ticket creation forces `status: "Open"` and takes `creator` from the authenticated user; ticket updates copy only `title`, `description`, and `priority`, and administrator status updates accept only the three valid statuses. Mass-assignment of role, creator, or status is therefore not possible.
- **Supporting middleware** — Helmet sets security headers, CORS allows only `CLIENT_URL` with credentials, and login and registration are rate limited to 20 requests per 15 minutes per IP.

## API documentation

All endpoints are prefixed with `/api` and return JSON containing `success` plus their payload. Most responses also include a human-readable `message`, but not all do; for example, `GET /api/auth/me` returns only `success` and `user`. Validation failures return `400` with `errors: [{ field, message }]`.

### Authentication

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Create a regular user account | Public |
| `POST` | `/api/auth/login` | Verify credentials and set the auth cookie | Public |
| `POST` | `/api/auth/logout` | Clear the auth cookie | Public |
| `GET` | `/api/auth/me` | Return the authenticated user for session restoration | Authenticated |

`POST /api/auth/register` and `POST /api/auth/login` share a rate limit of 20 requests per 15 minutes per IP (`429` when exceeded).

### User ticket management

All endpoints require an authenticated session. Ownership is enforced by the backend on every query and write, so another user's ticket ID returns `404`. The frontend additionally restricts the corresponding pages to the regular-user role, while administrators use the administrator endpoints below.

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| `POST` | `/api/tickets` | Create a ticket (`title`, `description`, `priority`) | Authenticated |
| `GET` | `/api/tickets` | List the current user's tickets, newest first | Authenticated |
| `GET` | `/api/tickets/:id` | Get one of the current user's tickets | Authenticated |
| `PATCH` | `/api/tickets/:id` | Update `title`, `description`, or `priority` of an `Open` ticket | Authenticated |
| `DELETE` | `/api/tickets/:id` | Delete an `Open` ticket | Authenticated |

### Administrator ticket management

All endpoints require an authenticated administrator.

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| `GET` | `/api/admin/tickets` | List all tickets, including creator name and email. Optional query parameters: `status`, `priority`, `search` | Administrator |
| `GET` | `/api/admin/tickets/:id` | Get any ticket with creator details | Administrator |
| `PATCH` | `/api/admin/tickets/:id/status` | Set the ticket status (`status` in body) | Administrator |

`status` accepts `Open`, `In Progress`, or `Resolved`; `priority` accepts `Low`, `Medium`, or `High`; `search` is a title substring of up to 100 characters and is treated literally.

### Other

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Basic health check | Public |

### Status codes

| Code | Meaning |
| --- | --- |
| `200` | Successful read, update, or delete |
| `201` | Ticket or user created |
| `400` | Validation error, invalid ticket ID, or missing fields |
| `401` | Missing, invalid, or expired session |
| `403` | Authenticated but not allowed (non-administrator, or ticket not open) |
| `404` | Ticket or route not found |
| `409` | Email already registered |
| `429` | Authentication rate limit exceeded |
| `500` | Unexpected server error |

## Demo accounts

No real credentials are committed to this repository. The three accounts below are fictional and must only be used for local demonstrations.

### Sample demo accounts

Run `npm run seed:demo` from the `server` directory to create these regular users:

| Name | Email | Password |
| --- | --- | --- |
| Alex Morgan | `alex@ticketdesk.example` | `TicketDesk@Demo123` |
| Sarah Chen | `sarah@ticketdesk.example` | `TicketDesk@Demo123` |
| James Wilson | `james@ticketdesk.example` | `TicketDesk@Demo123` |

`TicketDesk@Demo123` is a demo-only password and must never be used for real accounts. Sign in through the normal login page.

The same command creates 15 sample tickets, distributed evenly:

| Status | Tickets |
| --- | --- |
| Open | 5 |
| In Progress | 5 |
| Resolved | 5 |

Priorities are balanced as well: 5 Low, 5 Medium, and 5 High. The tickets cover realistic scenarios such as login problems, notification issues, dashboard errors, profile settings, billing questions, and interface problems, and every ticket belongs to one of the demo users.

The demo seed is safe to run multiple times. Accounts are matched by email and tickets by creator and title; existing records are skipped rather than duplicated or overwritten. The script never creates administrators and never changes existing users or tickets. It is intended for demonstration databases, not for databases that hold real user data.

### Administrator account

Administrators are created only with the existing seed command. Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `server/.env`, then run `npm run seed:admin` from the `server` directory and sign in through the same login page.

### Regular accounts

You can also register a new account at `http://localhost:5173/register`; registration always produces the `user` role.

## Testing and verification

**Manual testing during development**

- Backend endpoints were exercised with Postman, including the login cookie flow, ticket CRUD, administrator filtering and status updates, validation failures, unauthorized access, and invalid ticket IDs.
- The frontend was tested manually in the browser: registration, login, logout, session restoration on reload, ticket create/edit/delete, open-ticket restrictions, administrator search and combined filters, and responsive layouts at desktop and mobile widths.

**Final verification (after the last code changes)**

- `npm run lint` in `client/` — passed with no ESLint errors or warnings.
- `npm run build` in `client/` — production build completed successfully.
- `node --check` on every JavaScript file in `server/src/` — all files passed syntax validation.
- A final static source-code and security audit was performed, reviewing authentication, authorization, validation, query handling, secrets, and Git tracking.

The final verification after the last code changes was static audit, lint, build, and syntax checking; no fresh full end-to-end regression run was performed.

**Automated tests**

No automated test suite is configured in either project, so no automated coverage is claimed. Verification consists of the manual testing performed during development plus the final lint, build, syntax, and audit checks.

## Known limitations

All required assignment functionality is implemented. The following are optional enhancements or deployment considerations, not missing mandatory features:

- Pagination is client-side only: both dashboards display five tickets per page, but the API still returns every matching ticket in a single response. This keeps the interaction simple and is fine for small datasets; server-side pagination would be the next improvement for large ticket volumes.
- There are no ticket comments, attachments, or activity history.
- There is no automated test suite (unit, integration, or end-to-end).
- When the authentication cookie expires while the app is open, the interface shows request errors until the page is reloaded and the user signs in again; there is no automatic session-expiry redirect.
- If the frontend and API are hosted on different sites in production, the cookie `SameSite`/`Secure` settings and `CLIENT_URL` CORS origin must be configured for that cross-site setup. The current defaults target local development and same-site hosting.
- Login and registration rate limiting is in-memory and per process; a multi-instance deployment would need shared storage for limits.

## Screenshots

Screenshots are not included in the repository yet; the planned set covers:

- Login and registration pages.
- User ticket list with summary cards.
- Create and edit ticket forms.
- User ticket detail page.
- Administrator ticket list with search and filters applied.
- Administrator ticket detail page with the status panel.
- Mobile layout.

## AI assistance disclosure

AI tools were used during this project, and this is disclosed deliberately:

- **OpenCode** was used as an agentic coding assistant for implementation support, structured code review, and documentation drafting.
- **ChatGPT** was used for planning, explaining concepts, debugging assistance, and reviewing approaches.

AI-assisted output was reviewed against the project requirements, tested manually, and corrected where needed.

## Deployment

TicketDesk is currently intended to run locally with the two-terminal setup described above. No live deployment URL is available yet.

When the application is deployed, the main requirements will be:

- Setting all backend environment variables, including a production `JWT_SECRET` and `CLIENT_URL`.
- Serving the built frontend with an SPA fallback so client-side routes such as `/tickets/:id` resolve to `index.html`.
- Using HTTPS, since the authentication cookie is `Secure` in production.
- Deciding whether the frontend and API share a site; cross-site hosting requires adjusting the cookie `SameSite` setting and any related CSRF protection.
- Allowing the hosting platform to reach the MongoDB cluster and seeding the administrator once.
