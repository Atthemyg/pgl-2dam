import { obtenerDb } from './database';
import { crearTablaProductos, FiltrosProducto, Producto } from './productos';
import { crearTablaCategorias } from './categorias';

export type ProductoConCategoria = Producto & {
  categoria_id: number | null;
  categoria: string | null;
};

let tiendaPreparada: Promise<void> | null = null;

export function prepararTiendaConCategorias(): Promise<void> {
  if (!tiendaPreparada) {
    tiendaPreparada = (async () => {
      await crearTablaCategorias();
      await crearTablaProductos();

      const db = await obtenerDb();
      const columnas = await db.getAllAsync<{ name: string }>('PRAGMA table_info(productos)');
      const tieneCategoria = columnas.some((columna) => columna.name === 'categoria_id');

      if (!tieneCategoria) {
        await db.execAsync(
          'ALTER TABLE productos ADD COLUMN categoria_id INTEGER REFERENCES categorias(id);'
        );
      }
    })();
    tiendaPreparada.catch(() => {
      tiendaPreparada = null;
    });
  }
  return tiendaPreparada;
}

export async function insertarProductoConCategoria(
  nombre: string,
  precio: number,
  stock: number,
  descontinuado: boolean,
  categoriaId: number
): Promise<number> {
  await prepararTiendaConCategorias();
  const db = await obtenerDb();
  const resultado = await db.runAsync(
    'INSERT INTO productos (nombre, precio, stock, descontinuado, categoria_id) VALUES (?, ?, ?, ?, ?)',
    nombre,
    precio,
    stock,
    descontinuado ? 1 : 0,
    categoriaId
  );
  return resultado.lastInsertRowId;
}

export async function buscarProductosConCategoria(
  filtros: FiltrosProducto
): Promise<ProductoConCategoria[]> {
  await prepararTiendaConCategorias();
  const db = await obtenerDb();

  const condiciones: string[] = [];
  const parametros: (string | number)[] = [];

  if (filtros.nombre.trim() !== '') {
    condiciones.push('p.nombre LIKE ?');
    parametros.push(`%${filtros.nombre.trim()}%`);
  }
  if (filtros.precioMin !== null) {
    condiciones.push('p.precio >= ?');
    parametros.push(filtros.precioMin);
  }
  if (filtros.precioMax !== null) {
    condiciones.push('p.precio <= ?');
    parametros.push(filtros.precioMax);
  }

  const where = condiciones.length > 0 ? `WHERE ${condiciones.join(' AND ')}` : '';
  const orden = filtros.ordenarPorNombre ? 'ORDER BY p.nombre ASC' : 'ORDER BY p.id';

  return await db.getAllAsync<ProductoConCategoria>(
    `SELECT p.id, p.nombre, p.precio, p.stock, p.descontinuado,
            p.categoria_id, c.nombre AS categoria
     FROM productos AS p
     LEFT JOIN categorias AS c ON c.id = p.categoria_id
     ${where} ${orden}`,
    parametros
  );
}