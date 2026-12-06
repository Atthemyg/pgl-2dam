import { obtenerDb } from './database';

export async function crearTablaPersonas(): Promise<void> {
  const db = await obtenerDb();
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS personas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL
    );
  `);
}

export async function insertarPersona(nombre: string): Promise<number> {
  const db = await obtenerDb();
  const resultado = await db.runAsync('INSERT INTO personas (nombre) VALUES (?)', nombre);
  return resultado.lastInsertRowId;
}

export async function contarPersonas(): Promise<number> {
  const db = await obtenerDb();
  const fila = await db.getFirstAsync<{ total: number }>(
    'SELECT COUNT(*) AS total FROM personas'
  );
  return fila?.total ?? 0;
}