import { videojocs } from './models/videojocs';

export class ColeccioVideojocs {
  nom: string;
  llista: videojocs[];

  constructor(nom: string) {
    this.nom = nom;
    this.llista = [];
  }

  afegirVideojoc(videojoc: videojocs): void {
    this.llista.push(videojoc);
  }

  buscarVideojoc(id: number): videojocs | undefined {
    return this.llista.find((joc) => joc.id === id);
  }

  get totalVideojocs(): number {
    return this.llista.length;
  }
}
