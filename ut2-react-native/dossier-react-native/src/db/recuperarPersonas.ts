import { obtenerDb } from './database';

export type Persona = {
  id: number;
  nombre: string;
};

export async function listarPersonas(): Promise<Persona[]> {
  const db = await obtenerDb();
  return await db.getAllAsync<Persona>('SELECT id, nombre FROM personas ORDER BY id');
}