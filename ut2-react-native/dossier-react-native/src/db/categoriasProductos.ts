import { obtenerDb } from './database';
import { prepararTiendaConCategorias } from './productosCategorias';

export type ProductoDeCategoria = {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  descontinuado: number;
};

export type CategoriaConProductos = {
  id: number;
  nombre: string;
  productos: ProductoDeCategoria[];
};

type Fila = {
  categoria_id: number;
  categoria: string;
  producto_id: number | null;
  producto: string | null;
  precio: number | null;
  stock: number | null;
  descontinuado: number | null;
};

export async function listarCategoriasConProductos(): Promise<CategoriaConProductos[]> {
  await prepararTiendaConCategorias();
  const db = await obtenerDb();

  const filas = await db.getAllAsync<Fila>(
    `SELECT c.id AS categoria_id, c.nombre AS categoria,
            p.id AS producto_id, p.nombre AS producto,
            p.precio, p.stock, p.descontinuado
     FROM categorias AS c
     LEFT JOIN productos AS p ON p.categoria_id = c.id
     ORDER BY c.nombre, p.nombre`
  );

  const categorias: CategoriaConProductos[] = [];

  for (const fila of filas) {
    let categoria = categorias.find((c) => c.id === fila.categoria_id);
    if (!categoria) {
      categoria = { id: fila.categoria_id, nombre: fila.categoria, productos: [] };
      categorias.push(categoria);
    }
    if (fila.producto_id !== null) {
      categoria.productos.push({
        id: fila.producto_id,
        nombre: fila.producto ?? '',
        precio: fila.precio ?? 0,
        stock: fila.stock ?? 0,
        descontinuado: fila.descontinuado ?? 0,
      });
    }
  }

  return categorias;
}