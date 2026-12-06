import { obtenerDb } from './database';

export type Propietario = {
  id: number;
  nombre: string;
};

export type Casa = {
  referencia_catastral: string;
  direccion: string;
};

export type PropietarioConCasas = Propietario & {
  casas: Casa[];
};

let preparada: Promise<void> | null = null;

// Crea las tres tablas si faltan. Se puede llamar varias veces sin duplicar nada.
export function prepararPropietariosCasas(): Promise<void> {
  if (!preparada) {
    preparada = (async () => {
      const db = await obtenerDb();
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS propietarios (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nombre TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS casas (
          referencia_catastral TEXT PRIMARY KEY,
          direccion TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS propietarios_casas (
          propietario_id INTEGER NOT NULL,
          casa_ref TEXT NOT NULL,
          PRIMARY KEY (propietario_id, casa_ref),
          FOREIGN KEY (propietario_id) REFERENCES propietarios(id),
          FOREIGN KEY (casa_ref) REFERENCES casas(referencia_catastral)
        );
      `);
    })();
    preparada.catch(() => {
      preparada = null;
    });
  }
  return preparada;
}

export async function insertarPropietario(nombre: string): Promise<number> {
  await prepararPropietariosCasas();
  const db = await obtenerDb();
  const resultado = await db.runAsync('INSERT INTO propietarios (nombre) VALUES (?)', nombre);
  return resultado.lastInsertRowId;
}

export async function insertarCasa(referencia: string, direccion: string): Promise<void> {
  await prepararPropietariosCasas();
  const db = await obtenerDb();
  await db.runAsync(
    'INSERT INTO casas (referencia_catastral, direccion) VALUES (?, ?)',
    referencia,
    direccion
  );
}

export async function listarPropietarios(): Promise<Propietario[]> {
  await prepararPropietariosCasas();
  const db = await obtenerDb();
  return await db.getAllAsync<Propietario>('SELECT id, nombre FROM propietarios ORDER BY id');
}

export async function listarCasas(): Promise<Casa[]> {
  await prepararPropietariosCasas();
  const db = await obtenerDb();
  return await db.getAllAsync<Casa>(
    'SELECT referencia_catastral, direccion FROM casas ORDER BY direccion'
  );
}

// Una asociación es una fila independiente de la tabla intermedia.
export async function asociarPropietarioCasa(
  propietarioId: number,
  referencia: string
): Promise<void> {
  await prepararPropietariosCasas();
  const db = await obtenerDb();
  await db.runAsync(
    'INSERT INTO propietarios_casas (propietario_id, casa_ref) VALUES (?, ?)',
    propietarioId,
    referencia
  );
}

export async function obtenerCasasDePropietario(id: number): Promise<Casa[]> {
  await prepararPropietariosCasas();
  const db = await obtenerDb();
  return await db.getAllAsync<Casa>(
    `SELECT c.referencia_catastral, c.direccion
     FROM casas AS c
     JOIN propietarios_casas AS pc
       ON pc.casa_ref = c.referencia_catastral
     WHERE pc.propietario_id = ?
     ORDER BY c.direccion`,
    id
  );
}

export async function listarPropietariosConCasas(): Promise<PropietarioConCasas[]> {
  const propietarios = await listarPropietarios();
  const resultado: PropietarioConCasas[] = [];

  for (const propietario of propietarios) {
    const casas = await obtenerCasasDePropietario(propietario.id);
    resultado.push({ ...propietario, casas });
  }

  return resultado;
}