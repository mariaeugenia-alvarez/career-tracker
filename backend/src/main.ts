// Hono es el framework web — como FastAPI pero para TypeScript
// serve() arranca un servidor HTTP en Node.js
import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";
import { checkDbConnection } from "./database.js";
import { runMigrations } from "./migrate.js";
import applications from "./applications.js";

// Creamos la app Hono
// En Python sería: app = FastAPI()
const app = new Hono();

// Middleware CORS — permite que el frontend (otro puerto) haga peticiones aquí
// En FastAPI sería: app.add_middleware(CORSMiddleware, allow_origins=[...])
app.use(cors({ origin: "http://localhost:5174" }));

// GET /api/v1/health
// Nota la diferencia con Express:
// - En Express: app.get("/path", (req, res) => { res.json({...}) })
// - En Hono:    app.get("/path", async (c) => c.json({...}))
//
// "c" es el Context — un único objeto que combina request + response
// c.json() devuelve JSON directamente, como return {} en FastAPI
app.get("/api/v1/health", async (c) => {
  const dbOk = await checkDbConnection();

  return c.json({
    status: dbOk ? "ok" : "degraded",
    db: dbOk ? "connected" : "disconnected",
  });
});

// Montamos las rutas de applications bajo /api/v1/applications
// .route() es como app.include_router() en FastAPI
// Todas las rutas definidas en applications.ts quedan bajo este prefijo
app.route("/api/v1/applications", applications);

// Arrancamos el servidor
// Primero ejecutamos las migraciones para asegurar que las tablas existen
// Después arrancamos el servidor HTTP
const PORT = 8000;

runMigrations().then(() => {
  serve({ fetch: app.fetch, port: PORT, hostname: "0.0.0.0" }, () => {
    console.log(`Career Tracker API running on http://localhost:${PORT}`);
  });
});
