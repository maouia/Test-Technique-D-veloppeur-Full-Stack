# CRM module demo

Small CRM module for tracking sales opportunities.

## Stack

- Backend: NestJS, Prisma, PostgreSQL
- Frontend: Next.js App Router, TypeScript, Tailwind, shadcn/ui

## Run With Docker

```bash
docker compose up --build
```

Then open:

- Frontend: `http://localhost:3001`
- API: `http://localhost:3000`

The Docker setup starts PostgreSQL, applies Prisma migrations, seeds demo data if the database is empty, starts the API, and starts the frontend.

## Quick Test After Docker Start

After `docker compose up --build`, check these URLs:

- `http://localhost:3001` for the app
- `http://localhost:3000/opportunities` for the opportunities API
- `http://localhost:3000/clients` for the clients API
- `http://localhost:3000/pipeline/summary` for the pipeline summary API

Suggested quick manual test:

- open the opportunities list
- open the clients page
- create a new client
- create a new opportunity linked to that client
- open the opportunity detail page and verify the client link, summary cards, and problematic badges

To stop everything:

```bash
docker compose down
```

To remove the database volume and start fresh:

```bash
docker compose down -v
```

## Backend

```bash
cd api
npm install
npm run prisma:generate
npm run prisma:migrate
npm run db:seed
npm run start:dev
```

The API runs on `http://localhost:3000` by default.

## Frontend

```bash
cd web
npm install
npm run dev
```

The frontend runs on `http://localhost:3001` if port `3000` is already used by the API.

Set `NEXT_PUBLIC_API_URL` if the API runs somewhere else:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Main Routes

- `GET /opportunities`
- `GET /opportunities/:id`
- `POST /opportunities`
- `PATCH /opportunities/:id`
- `DELETE /opportunities/:id`
- `GET /pipeline/summary`
- `GET /clients`
- `GET /clients/:id`
- `POST /clients`
- `PATCH /clients/:id`

Clients can now be created and edited from the frontend at `/clients`.
