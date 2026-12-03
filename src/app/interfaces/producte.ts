//Una interficie defineix l'estructura d'un objecte
//QUALSEVOL OBJECTE de tipus Producte HA de tenir aquests camps

export interface Producte {
    id: number;
    nom: string;
    preu: number;
    estoc: number;
    categoria: string;
    imatgeUrl: string;
    descripcio?: string; // opcional
}