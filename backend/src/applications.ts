// applications.ts — rutas CRUD para aplicaciones de empleo
// Hono permite crear "sub-apps" con new Hono() y montarlas en la app principal.
// Es como APIRouter en FastAPI: agrupa rutas relacionadas.

import { Hono } from "hono";
import { pool } from "./database.js";

const app = new Hono();

// GET /  — listar todas las aplicaciones
// Ordenadas por fecha de aplicación descendente (más recientes primero)
app.get("/", async (c) => {
  const result = await pool.query(
    "SELECT * FROM applications ORDER BY applied_at DESC"
  );
  // result.rows es un array de objetos, cada uno es una fila de la tabla
  return c.json(result.rows);
});

// POST /  — crear una nueva aplicación
// El body del request debe ser JSON con los campos de la tabla
// c.req.json() parsea el body, como request.json() en FastAPI
app.post("/", async (c) => {
  const body = await c.req.json();

  const result = await pool.query(
    `INSERT INTO applications (company, position, url, source, status, applied_at, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [
      body.company,
      body.position,
      body.url || null,
      body.source || null,
      body.status || "applied",
      body.applied_at || new Date().toISOString().split("T")[0],
      body.notes || null,
    ]
  );

  // 201 = Created, el estándar HTTP para "recurso creado con éxito"
  return c.json(result.rows[0], 201);
});

// PATCH /:id  — actualizar campos de una aplicación existente
// PATCH (no PUT) porque actualizamos solo los campos que vienen en el body,
// no reemplazamos el recurso entero.
app.patch("/:id", async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();

  // Construimos el SET dinámicamente solo con los campos que vienen en el body.
  // Object.entries convierte { company: "X", status: "Y" } en [["company","X"], ["status","Y"]]
  // Filtramos undefined para no sobrescribir campos con null por accidente.
  const fields = Object.entries(body).filter(
    ([key, val]) => val !== undefined && key !== "id"
  );

  if (fields.length === 0) {
    return c.json({ error: "No fields to update" }, 400);
  }

  // Generamos: "company = $1, status = $2, updated_at = $3"
  // Los $N son parámetros posicionales de PostgreSQL (previenen SQL injection)
  const setClause = fields
    .map(([key], i) => `${key} = $${i + 1}`)
    .join(", ");
  const values = fields.map(([, val]) => val);

  // Siempre actualizamos updated_at al momento actual
  const paramIndex = values.length + 1;
  const query = `UPDATE applications SET ${setClause}, updated_at = NOW() WHERE id = $${paramIndex} RETURNING *`;
  values.push(id);

  const result = await pool.query(query, values);

  if (result.rows.length === 0) {
    return c.json({ error: "Application not found" }, 404);
  }

  return c.json(result.rows[0]);
});

// DELETE /:id  — eliminar una aplicación
app.delete("/:id", async (c) => {
  const id = c.req.param("id");

  const result = await pool.query(
    "DELETE FROM applications WHERE id = $1 RETURNING *",
    [id]
  );

  if (result.rows.length === 0) {
    return c.json({ error: "Application not found" }, 404);
  }

  // 200 con el recurso eliminado, para confirmar qué se borró
  return c.json(result.rows[0]);
});

export default app;
