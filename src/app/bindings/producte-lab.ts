// Model i dades de prova per la sesió 7 - PROPETY BINDINGS
export interface ProductesLab {
  id: number;
  nom: string;
  descripcio: string;
  estoc: number;
  categoria: string;
  preu: number;
  imatgeUrl: string;
}

export const PRODUCTES_LAB: ProductesLab[] = [
  {
    id: 1,
    nom: 'Portàtil MacBook 21',
    descripcio: 'Portàtil lleuger per estudiar i treballar.',
    estoc: 10,
    categoria: 'Informàtica',
    preu: 19.99,
    imatgeUrl: 'https://placehold.co/320x180/1e3a8a/ffffff?text=Portatil'
  },
  {
    id: 2,
    nom: 'Teclat mecànic',
    descripcio: 'Teclat compacte amb retroil·luminació.',
    estoc: 3,
    categoria: 'Perifèrics',
    preu: 49.99,
    imatgeUrl: 'https://placehold.co/320x180/7c3aed/ffffff?text=Teclat'
  },
  {
    id: 3,
    nom: 'Ratolí sense fil',
    descripcio: 'Ratolí ergonòmic per a ús diari.',
    estoc: 0,
    categoria: 'Perifèrics',
    preu: 24.99,
    imatgeUrl: 'https://placehold.co/320x180/475569/ffffff?text=Ratoli'
  }
];