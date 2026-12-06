export type Especie = 'gato' | 'perro';

export type Mascota = {
  id: string;
  nombre: string;
  especie: Especie;
  raza: string;
  edad: number;
  descripcion: string;
};

export const mascotas: Mascota[] = [
  { id: 'g1', nombre: 'Mica', especie: 'gato', raza: 'Siamés', edad: 3, descripcion: 'Muy cariñosa y curiosa. Le encanta dormir al sol.' },
  { id: 'g2', nombre: 'Garfield', especie: 'gato', raza: 'Naranja europeo', edad: 5, descripcion: 'Tranquilo y glotón. Siempre está cerca de la cocina.' },
  { id: 'g3', nombre: 'Peluso', especie: 'gato', raza: 'Persa', edad: 2, descripcion: 'Pelo largo y mucho carácter. Se deja cepillar solo si quiere.' },
  { id: 'g4', nombre: 'Kira', especie: 'gato', raza: 'Angora', edad: 4, descripcion: 'Blanca y silenciosa. Caza cualquier cosa que se mueva.' },
  { id: 'p1', nombre: 'Rocky', especie: 'perro', raza: 'Labrador', edad: 4, descripcion: 'Enérgico y leal. Necesita paseos largos todos los días.' },
  { id: 'p2', nombre: 'Yume', especie: 'perro', raza: 'Border Collie', edad: 5, descripcion: 'Mediana y lista. Aprende trucos con mucha facilidad.' },
  { id: 'p3', nombre: 'Tyson', especie: 'perro', raza: 'American Bully', edad: 3, descripcion: 'Protector y obediente. Muy bueno con los niños.' },
  { id: 'p4', nombre: 'Gary', especie: 'perro', raza: 'Yorkshire', edad: 7, descripcion: 'Curiosa y olfateadora. Se escapa tras cualquier olor.' },
];

export const mascotasPorEspecie = (especie: Especie) =>
  mascotas.filter((m) => m.especie === especie);

export const buscarMascota = (id?: string) =>
  mascotas.find((m) => m.id === id);

export const colorEspecie = (especie: Especie) =>
  especie === 'gato' ? '#6f42c1' : '#14abfd';