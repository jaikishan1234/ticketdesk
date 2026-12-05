
# TicketDesk

A full-stack Support Ticket Management System that allows users to raise and manage support tickets while administrators monitor, organize, and resolve them.

## Project Overview

TicketDesk is developed as part of a Full Stack Developer practical assignment. The project focuses on end-to-end functionality, secure authentication, role-based access control, database persistence, and responsive user interfaces.

## Planned Features

### User
- User registration, login, and logout.
- Create support tickets with a title, description, and priority.
- View personal tickets and ticket details.
- Edit or delete personal tickets while they are open.
- Track ticket status.

### Administrator
- Secure login using a seeded administrator account.
- View all support tickets.
- Search tickets by title.
- Filter tickets by status and priority.
- Update ticket status.

### General
- Role-based access control.
- Server-side input validation.
- Secure password hashing.
- Responsive desktop and mobile interfaces.
- Loading states, empty states, and error handling.
- Persistent database storage.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, HTTP-only cookies |
| Validation | Zod |
| Password Hashing | bcrypt |
| Version Control | Git, GitHub |

## Project Structure

```text
ticketdesk/
├── client/          # Frontend application
├── server/          # Backend application
├── docs/            # Documentation and screenshots
├── PROJECT_PLAN.md  # Development plan
├── README.md
└── .gitignore
```

## Ticket Lifecycle

Tickets can have the following statuses:

- Open (default)
- In Progress
- Resolved

Supported priority levels:

- Low
- Medium
- High

## Security

- Passwords are securely hashed before storage.
- New registrations are restricted to the regular user role.
- Authentication and authorization are enforced on the backend.
- Users can only access their own tickets.
- Sensitive credentials are managed through environment variables.

## Development Status

The project is currently under development.

Installation instructions, environment configuration, database setup, demo credentials, and screenshots will be added as implementation progresses.

## AI Assistance

AI tools are used to assist with project planning and technical guidance. Significant implementation assistance will be documented here as development progresses.
