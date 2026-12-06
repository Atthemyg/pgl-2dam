import { obtenerDb } from './database';

export type Producto = {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  descontinuado: number;
};

export type FiltrosProducto = {
  nombre: string;
  precioMin: number | null;
  precioMax: number | null;
  ordenarPorNombre: boolean;
};

let tablaPreparada: Promise<void> | null = null;

export function crearTablaProductos(): Promise<void> {
  if (!tablaPreparada) {
    tablaPreparada = (async () => {
      const db = await obtenerDb();
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS productos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nombre TEXT NOT NULL,
          precio REAL NOT NULL,
          stock INTEGER NOT NULL DEFAULT 0,
          descontinuado INTEGER NOT NULL DEFAULT 0
        );
      `);
    })();
    tablaPreparada.catch(() => {
      tablaPreparada = null;
    });
  }
  return tablaPreparada;
}

export async function insertarProducto(
  nombre: string,
  precio: number,
  stock: number,
  descontinuado: boolean
): Promise<number> {
  await crearTablaProductos();
  const db = await obtenerDb();
  const resultado = await db.runAsync(
    'INSERT INTO productos (nombre, precio, stock, descontinuado) VALUES (?, ?, ?, ?)',
    nombre,
    precio,
    stock,
    descontinuado ? 1 : 0
  );
  return resultado.lastInsertRowId;
}

export async function buscarProductos(filtros: FiltrosProducto): Promise<Producto[]> {
  await crearTablaProductos();
  const db = await obtenerDb();

  const condiciones: string[] = [];
  const parametros: (string | number)[] = [];

  if (filtros.nombre.trim() !== '') {
    condiciones.push('nombre LIKE ?');
    parametros.push(`%${filtros.nombre.trim()}%`);
  }
  if (filtros.precioMin !== null) {
    condiciones.push('precio >= ?');
    parametros.push(filtros.precioMin);
  }
  if (filtros.precioMax !== null) {
    condiciones.push('precio <= ?');
    parametros.push(filtros.precioMax);
  }

  const where = condiciones.length > 0 ? `WHERE ${condiciones.join(' AND ')}` : '';
  const orden = filtros.ordenarPorNombre ? 'ORDER BY nombre ASC' : 'ORDER BY id';

  return await db.getAllAsync<Producto>(
    `SELECT id, nombre, precio, stock, descontinuado FROM productos ${where} ${orden}`,
    parametros
  );
}