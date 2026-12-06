import { obtenerDb } from './database';

export type Categoria = {
  id: number;
  nombre: string;
};

let tablaPreparada: Promise<void> | null = null;

export function crearTablaCategorias(): Promise<void> {
  if (!tablaPreparada) {
    tablaPreparada = (async () => {
      const db = await obtenerDb();
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS categorias (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nombre TEXT NOT NULL UNIQUE
        );
      `);
    })();
    tablaPreparada.catch(() => {
      tablaPreparada = null;
    });
  }
  return tablaPreparada;
}

export async function insertarCategoria(nombre: string): Promise<number> {
  await crearTablaCategorias();
  const db = await obtenerDb();
  const resultado = await db.runAsync('INSERT INTO categorias (nombre) VALUES (?)', nombre);
  return resultado.lastInsertRowId;
}

export async function listarCategorias(): Promise<Categoria[]> {
  await crearTablaCategorias();
  const db = await obtenerDb();
  return await db.getAllAsync<Categoria>('SELECT id, nombre FROM categorias ORDER BY nombre');
}