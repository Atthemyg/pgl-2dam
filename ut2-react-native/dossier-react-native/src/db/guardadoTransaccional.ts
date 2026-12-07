import { obtenerDb } from './database';
import { Casa, prepararPropietariosCasas } from './propietariosCasas';

export async function saveAtOnce(casas: Casa[]): Promise<void> {
  if (casas.length === 0) {
    throw new Error('No hay casas que guardar.');
  }

  for (const casa of casas) {
    if (!casa.referencia_catastral.trim() || !casa.direccion.trim()) {
      throw new Error('Todas las casas necesitan referencia catastral y dirección.');
    }
  }

  await prepararPropietariosCasas();
  const db = await obtenerDb();

  await db.withExclusiveTransactionAsync(async (tx) => {
    for (const casa of casas) {
      try {
        await tx.runAsync(
          'INSERT INTO casas (referencia_catastral, direccion) VALUES (?, ?)',
          casa.referencia_catastral.trim(),
          casa.direccion.trim()
        );
      } catch (e) {
        const texto = e instanceof Error ? e.message : String(e);
        if (texto.includes('UNIQUE') || texto.includes('PRIMARY KEY')) {
          throw new Error(
            `La referencia catastral ${casa.referencia_catastral} está repetida.`
          );
        }
        throw e;
      }
    }
  });
}