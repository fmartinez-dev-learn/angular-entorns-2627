import { Producte } from '../../../../interfaces/producte';

// Dades de prova de la botiga.
export const PRODUCTES: Producte[] = [
  { id: 1, nom: 'Portàtil ProBook 14', preu: 899, estoc: 3, categoria: 'Informàtica',
    imatgeUrl: 'https://picsum.photos/id/0/600/400', descripcio: 'Portàtil lleuger per estudiar i programar.' },
  { id: 2, nom: 'Ratolí sense fil', preu: 24.9, estoc: 15, categoria: 'Perifèrics',
    imatgeUrl: 'https://picsum.photos/id/119/600/400', descripcio: 'Ratolí ergonòmic amb connexió Bluetooth.' },
  { id: 3, nom: 'Monitor 27"', preu: 329, estoc: 0, categoria: 'Pantalles',
    imatgeUrl: 'https://picsum.photos/id/180/600/400', descripcio: 'Monitor QHD de 27 polzades.' },
  { id: 4, nom: 'Teclat mecànic', preu: 79, estoc: 8, categoria: 'Perifèrics',
    imatgeUrl: 'https://picsum.photos/id/366/600/400', descripcio: 'Teclat mecànic amb interruptors silenciosos.' },
  { id: 5, nom: 'Auriculars', preu: 45, estoc: 0, categoria: 'Àudio',
    imatgeUrl: '', descripcio: 'Auriculars amb cancel·lació de soroll.' },
  { id: 6, nom: 'Webcam HD', preu: 39.5, estoc: 2, categoria: 'Perifèrics',
    imatgeUrl: 'https://picsum.photos/id/250/600/400', descripcio: 'Càmera 1080p per a videotrucades.' },
];