import { XMLParser } from 'fast-xml-parser';

export const URL_RSS = 'https://feeds.bbci.co.uk/mundo/rss.xml';

export type Noticia = {
  titulo: string;
  enlace: string;
  fecha: string;
};

type ItemRss = {
  title?: string;
  link?: string;
  pubDate?: string;
};

export async function obtenerNoticias(): Promise<Noticia[]> {
  const respuesta = await fetch(URL_RSS);
  if (!respuesta.ok) throw new Error('No se pudo obtener el RSS');

  const xml = await respuesta.text();

  const parser = new XMLParser({ isArray: (nombre) => nombre === 'item' });
  const datos = parser.parse(xml);

  const items: ItemRss[] = datos?.rss?.channel?.item ?? [];

  return items
    .map((item) => ({
      titulo: String(item.title ?? 'Sin título'),
      enlace: String(item.link ?? ''),
      fecha: String(item.pubDate ?? ''),
    }))
    .filter((noticia) => noticia.enlace !== '');
}