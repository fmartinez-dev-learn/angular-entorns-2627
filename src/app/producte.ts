// Primera Classe
export class Producte {
  nom: string;
  preu: number;

  constructor(nom: string, preu: number) {
    this.nom = nom;
    this.preu = preu;
  }

  // 1. MÈTODE descripcio() que retorna un string amb nom i preu
  descripcio(): string {
    return `${this.nom} - ${this.preu}€`;
  }

  // Mètode per convertir el producte a text
  toString(): string {
    return this.descripcio();
  }

  // 2. MÈTODE descompte() que retorna el preu amb un 10% de rebaixa
  descompte(): number {
    return this.preu * 0.9;
  }

  // Getter que calcula el preu amb IVA
  get preuAmbIva(): number {
    return this.preu * 1.21;
  }



  
  
}