import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Producte as ProducteInterface } from './interfaces/producte';
import { Producte } from './producte';
import { findById, formatarElement, getActius, videojocs } from './models/videojocs';
import { ColeccioVideojocs } from './coleccio-videojocs';
import { Tarjeta } from "./components/tarjeta/tarjeta";
import { Perfil } from "./components/perfil/perfil";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Tarjeta, Perfil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-entorns-2627');
//OBJECTIU DE LA SESSIO 2: Veure la diferencia entre JS y TS ---> TS = JS + tipus.
//ELS TIPUS no canvien com funciona del codi ---> AJUDEN A DETECTAR ERRORS abans d'executar.
// "undefined is not a function? " ---> AIXÒ ES EL QUE VOLEM EVITAR.
/*
 function name(params: string) {
  function saluda(nom) {
    return nom.toUppercase{ };
  }

  saluda(40)
}
*/
  //TIPUS BASICS
  nom: string = 'Angular';
  nom2: string = 'Angular';
  versio: number = 20;
  actiu: boolean = true;

//ARRAYS TIPATS
colors: string[] = ['vermell', 'verd', 'blau'];
frameworks: string[] = [this.nom, this.nom2];
punts: number[] = [10, 15, 20];

//TypeScripts inteereix el tipus automáticament
ciutat = 'Lleida'; //string
codiP = 25605; //number

//objecte de tipus Producte
producte: ProducteInterface = {
  id: 1,
  nom: 'PC',
  preu: 999,
  disponible: true,
  descripcio: 'Gaming PC',

}

producte2: ProducteInterface = {
  id: 2,
  nom: 'IVAN',
  preu: 20,
  disponible: true,
  descripcio: 'Persona con derechos',
}

producte3: ProducteInterface = {
  id: 3,
  nom: 'Ordinador Gamer Pro',
  preu: 1299,
  estoc: 100,
  disponible: true,
  categoria: 'Perifèrics',
};

productes: ProducteInterface[] = [this.producte, this.producte2, this.producte3];


// == TASQUES DEL DIA 1: ==
//1. AFEGIU UN MÈTODE A LA CLASSE PRODUCTE descripcio() que retorni un string amb nom i preu
//2. MÈTODE descompte() que retorni el preu amb un 10% de rebaixa
//3. creeu un nou producte i mostreu el descompte per consola
//4. cerqueu la manera de mostrar el descompte amb un popup


// 3. Creem un nou producte i mostrem el descompte per consola
mostrarDescompte(): void {
  const nouProducte = new Producte('Monitor', 250);
  const preuDescomptat = nouProducte.descompte();

  console.log(`Descripció: ${nouProducte.descripcio()}`);
  console.log(`Preu amb descompte: ${preuDescomptat}€`);
}

constructor() {
  console.log(this.productes);
  this.mostrarDescompte();

  // PART B: Dades mock i funcions
  console.log('Jocs actius:', getActius(this.Llista));
  console.log('Joc amb id 3:', findById(this.Llista, 3));
  console.log('Format:', formatarElement(this.Llista[0]));

  // PART C: Creem una col·lecció i hi afegim videojocs
  const coleccio = new ColeccioVideojocs('La meva col·lecció');
  coleccio.afegirVideojoc(this.KAR);
  coleccio.afegirVideojoc(this.DKB);
  console.log('Videojoc de la col·lecció:', coleccio.buscarVideojoc(1));
  console.log('Total de videojocs:', coleccio.totalVideojocs);
}

// == TASQUES DEL DIA 1 REPTE S02: ==
KAR: videojocs = {
  id: 1,
  nom: 'Kirby Air Riders',
  preu: 999,
  segonaMa: true,
  descripcio: 'Joc de carreres amb Kirby i molt técnic'
}

DKB: videojocs = {
  id: 2,
  nom: 'Donkey Kong Bananza',
  preu: 69.99,
  segonaMa: true,
  descripcio: 'Destrucció massiva amb Donkey Kong i Pauline'
}

KTO: videojocs = {
  id: 3,
  nom: 'Kirby y la Tierra Olvidada',
  preu: 29.99,
  segonaMa: false,
  descripcio: 'Aventura en 3D en la Terra Olvidada amb Kirby'
}

KAC: videojocs = {
  id: 4,
  nom: 'Kirby Dream Cream',
  preu: 69.99,
  segonaMa: false,
}

AB: videojocs = {
  id: 5,
  nom: 'Amiibo Battle',
  preu: 19.99,
  segonaMa: false,
}

Llista: videojocs[] = [this.KAR, this.DKB, this.KTO, this.KAC, this.AB];

ciutats: string[] = ['Lleida', 'Barcelona', 'Madrid', 'València', 'Sevilla', 'Bilbao', 'Zaragoza', 'Málaga', 'Murcia', 'Palma de Mallorca'];

}