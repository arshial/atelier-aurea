# Atelier Aurea

<p align="center">
  <img src="docs/atelier-aurea-cover.jpg" alt="Atelier Aurea portfolio project cover" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-17-DD0031?logo=angular&logoColor=white" alt="Angular 17">
  <img src="https://img.shields.io/badge/Spring_Boot-3-6DB33F?logo=springboot&logoColor=white" alt="Spring Boot 3">
  <img src="https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk&logoColor=white" alt="Java 21">
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL 16">
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white" alt="Docker Compose">
</p>

Full-stack content platform built for a contemporary tailoring atelier. This monorepo combines a responsive public showcase, a protected content studio, media uploads, contact-request management, and the backend services needed to operate them.

> **Portfolio demo:** Atelier Aurea is a fictional brand. Names, contacts, domains, locations, credentials, and seed records in this repository are placeholders and do not represent a real business or customer.

## Project links

- Repository: [github.com/arshial/atelier-aurea](https://github.com/arshial/atelier-aurea)
- Live deployment: intentionally not published; production domains and credentials are placeholders
- Main applications: public atelier showcase and admin content studio

## Why this project is worth showing

- It delivers a refined customer-facing experience and a practical back-office editor in one codebase.
- It models a real content workflow: site settings, hero slides, services, gallery groups, media, and inquiries.
- It demonstrates end-to-end engineering across UI, API design, validation, persistence, authentication, migrations, uploads, and deployment.

## Engineering highlights

- Standalone Angular architecture with responsive SCSS and interactive hero and gallery experiences
- Protected Spring Boot admin endpoints using HTTP Basic authentication and BCrypt password hashing
- Structured CMS workflows for brand settings, slides, services, grouped galleries, and inquiry statuses
- Multipart image uploads with type and size validation, persistent storage, and public asset serving
- PostgreSQL schema managed through versioned Flyway migrations
- Dockerized three-service stack with Nginx reverse proxy and persistent volumes

## Product areas

### Public experience

- Brand-led landing page with animated hero content
- Tailoring method and service presentation
- Grouped image gallery with immersive viewer
- Contact form persisted as an admin-manageable inquiry
- Responsive layout for desktop and mobile

### Admin content studio

- Secure sign-in with credentials supplied outside the repository
- Live editing for atelier identity and contact settings
- Hero slide and service management
- Gallery group creation, media uploads, ordering, and deletion
- Inquiry review, contact status, and archiving workflows

### Platform services

- Spring Boot REST API with validation and centralized security rules
- PostgreSQL persistence through Spring Data JPA
- Flyway-managed schema and fictional seed content
- Nginx proxy for API and uploaded media paths
- Docker Compose orchestration for local or server deployment

## Architecture

```text
Angular public site + admin studio
                 |
              Nginx
                 |
          Spring Boot API
             /       \
    PostgreSQL     Upload volume
```

## Tech stack

- Frontend: Angular 17, TypeScript, RxJS, standalone components, SCSS
- Backend: Spring Boot 3, Java 21, Spring Security, Spring Data JPA, Bean Validation
- Database: PostgreSQL 16, Flyway
- Infrastructure: Docker Compose, Nginx
- Testing and build: Maven, Angular CLI, Jasmine/Karma

## Repository layout

- `/frontend` public site and admin content studio
- `/backend` REST API, authentication, persistence, uploads, and migrations
- `/backend/src/main/resources/db/migration` Flyway schema and fictional seed content
- `/docs` portfolio cover and repository media
- `/docker-compose.yml` complete local stack
- `/.env.example` safe environment template without real secrets

## Quick start

1. Clone the repository:

```bash
git clone https://github.com/arshial/atelier-aurea.git
cd atelier-aurea
```

2. Create a local environment file:

```bash
cp .env.example .env
```

3. Replace both password placeholders in `.env` with strong, unique values.

4. Start the stack:

```bash
docker compose up --build
```

5. Open:

- Public site: `http://localhost:8081`
- Admin studio: `http://localhost:8081/admin`

The application intentionally has no committed default password. Admin credentials come only from your local environment.

## Local development

Start PostgreSQL and load the local variables:

```bash
cp .env.example .env
# Replace the password placeholders before continuing.
docker compose up -d postgres
set -a
source .env
set +a
```

Start the API:

```bash
cd backend
mvn spring-boot:run
```

In another terminal, start Angular:

```bash
cd frontend
npm ci
npm start
```

The development frontend runs at `http://localhost:4200` and proxies API and upload requests to `http://localhost:8080`.

## Testing

Run backend checks:

```bash
mvn -q -f backend/pom.xml test
```

Run the frontend production build:

```bash
cd frontend
npm run build
```

## Environment and secrets

- `.env` is local-only and must remain untracked.
- Commit only templates, fictional seeds, and sanitized assets.
- Never commit credentials, customer data, exports, uploaded files, or screenshots containing personal information.
- For production, store secrets in platform-managed environment variables or a dedicated secret manager.
- Rotate any credential immediately if it is accidentally exposed.

## Security notes

- BCrypt-hashed credentials for the in-memory admin identity
- Authentication required for every `/api/admin/**` route
- Input validation on public inquiries and uploaded media
- Explicit CORS allow-list controlled through environment variables
- No real customer, contact, or authentication data in the repository

## Portfolio focus

Atelier Aurea demonstrates how visual craft and product engineering can live in the same system: a polished public experience, usable content operations, secure configuration, database evolution, uploads, and containerized delivery are designed as one coherent product.
