// migrate.ts — ejecuta las migraciones SQL al arrancar el backend
// Es un enfoque simple: un array de queries SQL que se ejecutan en orden.
// Cada migración crea una tabla o modifica el schema.
// Si la tabla ya existe, "IF NOT EXISTS" evita que falle.

import { pool } from "./database.js";

// Cada string es una migración SQL independiente.
// Se ejecutan en orden, una por una.
const migrations: string[] = [
  `CREATE TABLE IF NOT EXISTS applications (
    -- id autoincremental: SERIAL es un atajo de PostgreSQL para
    -- una columna integer con secuencia automática (como AUTOINCREMENT en SQLite)
    id            SERIAL PRIMARY KEY,

    -- Datos de la aplicación
    company       TEXT NOT NULL,                -- empresa (ej. "Spotify")
    position      TEXT NOT NULL,                -- puesto (ej. "Frontend Engineer")
    url           TEXT,                         -- link al job posting (opcional)
    source        TEXT,                         -- de dónde salió: linkedin, referral, web, etc.

    -- Estado actual de la aplicación
    -- CHECK restringe los valores posibles (como un Enum en Python)
    status        TEXT NOT NULL DEFAULT 'applied'
                  CHECK (status IN ('applied', 'interviewing', 'offered', 'rejected', 'ghosted')),

    applied_at    DATE NOT NULL DEFAULT CURRENT_DATE,  -- fecha en que aplicaste
    notes         TEXT,                                 -- notas libres

    -- Timestamps automáticos
    -- NOW() devuelve la fecha/hora actual del servidor
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
];

// Ejecuta todas las migraciones en secuencia
// Se llama desde main.ts al arrancar el servidor
export async function runMigrations(): Promise<void> {
  for (const sql of migrations) {
    await pool.query(sql);
  }
  console.log(`Migrations complete (${migrations.length} executed)`);
}
