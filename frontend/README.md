# Atelier Aurea Web

Angular 17 frontend for the Atelier Aurea portfolio demo. It contains the responsive public showcase and the protected admin content studio.

## Commands

```bash
npm ci
npm start
npm run build
```

During development, `/api` and `/uploads` are proxied to `http://localhost:8080`.

The visible identity and contact details are fictional demo content defined in `src/app/demo-content.ts` and mirrored by the backend Flyway seed migration.
