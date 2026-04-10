// pg es el driver de PostgreSQL para Node.js
// Pool mantiene un "pool" de conexiones reutilizables (como create_async_engine en SQLAlchemy)
import { Pool } from "pg";

// Leemos la URL de la base de datos de la variable de entorno
// process.env es el equivalente a os.environ en Python
// El "!" al final (non-null assertion) le dice a TS: "confía, esta variable existe"
const DATABASE_URL = process.env.DATABASE_URL!;

// Creamos el pool de conexiones
// connectionString es la URL completa: postgresql://user:pass@host:port/db
export const pool = new Pool({
  connectionString: DATABASE_URL,
});

// Función para verificar que la DB está accesible
// ": Promise<boolean>" es el type annotation del retorno
// En Python sería: async def check_db_connection() -> bool:
export async function checkDbConnection(): Promise<boolean> {
  try {
    // pool.query ejecuta una query SQL
    // await funciona igual que en Python — espera a que termine la operación async
    await pool.query("SELECT 1");
    return true;
  } catch {
    return false;
  }
}
