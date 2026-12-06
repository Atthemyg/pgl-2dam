export type Viaje = {
  id: string;
  destino: string;
  pais: string;
  dias: number;
  precio: number;
  descripcion: string;
};

export const viajes: Viaje[] = [
  { id: '1', destino: 'Lisboa', pais: 'Portugal', dias: 4, precio: 420, descripcion: 'Tranvías, miradores y pasteles de nata junto al Tajo.' },
  { id: '2', destino: 'Roma', pais: 'Italia', dias: 5, precio: 580, descripcion: 'Coliseo, Vaticano y paseos por el Trastevere.' },
  { id: '3', destino: 'Praga', pais: 'República Checa', dias: 4, precio: 390, descripcion: 'Ciudad vieja, puente de Carlos y castillo.' },
  { id: '4', destino: 'Ámsterdam', pais: 'Países Bajos', dias: 3, precio: 470, descripcion: 'Canales, museos y rutas en bicicleta.' },
];

export const buscarViaje = (id?: string) => viajes.find((v) => v.id === id);