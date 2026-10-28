export interface videojocs {
  id: number;
  nom: string;
  preu: number;
  segonaMa: boolean;
  alCarret: boolean;
  descripcio?: string; //el ? vol dir que es opcional
}

// 1. Funció getActius() que retorna els videojocs amb segonaMa = true
export function getActius(llista: videojocs[]): videojocs[] {
  return llista.filter((joc) => joc.segonaMa === true);
}

// 2. Funció findById(id: number) que retorna un joc o undefined
export function findById(llista: videojocs[], id: number): videojocs | undefined {
  return llista.find((joc) => joc.id === id);
}

// 3. Funció formatarElement(element) que retorna un string amb informació del joc
export function formatarElement(element: videojocs): string {
  return `${element.nom} - ${element.preu}€ - ${element.segonaMa ? 'Segona mà' : 'Nou'}`;
}

