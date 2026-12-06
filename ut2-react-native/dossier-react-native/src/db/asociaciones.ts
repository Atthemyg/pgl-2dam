import { obtenerDb } from './database';
import { prepararPropietariosCasas } from './propietariosCasas';

export type Asociacion = {
  propietario_id: number;
  propietario: string;
  casa_ref: string;
  direccion: string;
};

export async function eliminarAsociacion(
  propietarioId: number,
  referencia: string
): Promise<number> {
  await prepararPropietariosCasas();
  const db = await obtenerDb();
  const resultado = await db.runAsync(
    'DELETE FROM propietarios_casas WHERE propietario_id = ? AND casa_ref = ?',
    propietarioId,
    referencia
  );
  return resultado.changes;
}

export async function listarAsociaciones(): Promise<Asociacion[]> {
  await prepararPropietariosCasas();
  const db = await obtenerDb();
  return await db.getAllAsync<Asociacion>(
    `SELECT pc.propietario_id, p.nombre AS propietario, pc.casa_ref, c.direccion
     FROM propietarios_casas AS pc
     JOIN propietarios AS p ON p.id = pc.propietario_id
     JOIN casas AS c ON c.referencia_catastral = pc.casa_ref
     ORDER BY p.nombre, c.direccion`
  );
}