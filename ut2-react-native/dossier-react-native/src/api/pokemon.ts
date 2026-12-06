const BASE = 'https://pokeapi.co/api/v2';

export type PokemonResumen = {
  id: number;
  nombre: string;
  imagen: string;
};

export type PokemonDetalle = {
  id: number;
  nombre: string;
  peso: number;
  altura: number;
  tipos: string[];
  imagen: string;
  sprites: string[];
};

export const capitalizar = (texto: string) =>
  texto.charAt(0).toUpperCase() + texto.slice(1);

export const urlImagen = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

const idDesdeUrl = (url: string) => Number(url.split('/').filter(Boolean).pop());

export async function cargarPokemons(limite = 40): Promise<PokemonResumen[]> {
  const respuesta = await fetch(`${BASE}/pokemon?limit=${limite}`);
  if (!respuesta.ok) throw new Error('No se pudieron obtener los datos');

  const datos = await respuesta.json();
  return datos.results.map((p: { name: string; url: string }) => {
    const id = idDesdeUrl(p.url);
    return { id, nombre: p.name, imagen: urlImagen(id) };
  });
}

export async function cargarPokemon(nombre: string): Promise<PokemonDetalle> {
  const respuesta = await fetch(`${BASE}/pokemon/${nombre}`);
  if (!respuesta.ok) throw new Error('No se pudieron obtener los datos');

  const datos = await respuesta.json();
  const sprites: string[] = [
    datos.sprites.front_default,
    datos.sprites.back_default,
    datos.sprites.front_shiny,
    datos.sprites.back_shiny,
  ].filter((s: string | null) => s);

  return {
    id: datos.id,
    nombre: datos.name,
    peso: datos.weight,
    altura: datos.height,
    tipos: datos.types.map((t: { type: { name: string } }) => t.type.name),
    imagen: urlImagen(datos.id),
    sprites,
  };
}