# Career Tracker

Web app para hacer seguimiento de aplicaciones de empleo, feedback recibido, métricas y análisis de gaps de skills.

## Stack
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Hono (TypeScript) + PostgreSQL
- **Dev environment**: Docker Compose (3 servicios: db, backend, frontend)

## Arrancar el proyecto
```bash
docker compose up --build
```
- Frontend: http://localhost:5174
- Backend API: http://localhost:8000
- PostgreSQL: localhost:5432

## Estructura
```
backend/
  src/
    main.ts          — App Hono, rutas, middlewares
    database.ts      — Pool de conexiones PostgreSQL
frontend/
  src/
    App.tsx          — Componente principal
    pages/           — Páginas de la app
    components/      — Componentes reutilizables
    api/             — Cliente HTTP y hooks
docker-compose.yml   — Orquestación de servicios
```

## Reglas
- Backend y frontend en TypeScript
- Explicar cada archivo nuevo paso a paso (proyecto de aprendizaje)
- Desarrollo iterativo: incrementos pequeños y funcionales
- No incluir datos personales en el código
