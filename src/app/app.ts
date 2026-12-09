import { Component, importProvidersFrom, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Producte } from './interfaces/producte'; //PER PODER USAR LA iterface DE TIPUS Producte s'ha d'importar
import { Producte as ProducteClass } from './producte'; //Importem la classe PRODUCTE ASSIGANT UN ALIAS
import { Tarjeta } from './components/tarjeta/tarjeta';
import { Perfil } from './components/perfil/perfil';
import { Info } from './components/info/info';
import { Botiga } from './bindings/botiga/botiga';
import { Inici } from './pages/inici/inici';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Tarjeta, Perfil, Info, Botiga, Inici],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-entorns-2627');
    //OBJECTIU DE LA SESSIÓ 2: Veure la diferència entre JS i TS --> TS = JS + tipus.
    //ELS TIPUS no canvien com funciona el codi --> AJUDEN A DETECTAR ERRORS abans d'executar.
    // " undefined is not a function? " --> AIXÒ ÉS EL QUE VOLEM EVITAR!!!!!

    /*function saluda (nom) {
      return nom.toUpperCase();
    }

    saluda (40);
    --> Parameter 'nom' implicitly has an 'any' type
    */

   
    /*function saluda(nom:string) {
      return nom.toUpperCase();
    }

    saluda(40);

    --> Argument of type 'number' is not assignable to parameter of type 'string'.
    */

    //TIPUS BASICS
    /*nom: string = 'Angular';
    nom2: string = 'Laravel';
    versio : number = 20;
    actiu: boolean = true;

    //ARRAYS TIPATS
    colors : string[] = ['vermell', 'verd', 'blau'];
    frameworks: string[] = [this.nom, this.nom2];
    punts : number[] = [10, 15, 20];

    //TypeScrips infereix (adivina) el tipus automàticament
    ciutat = 'Lleida'; //string
    codiP = 25605; //number

    //objecte de tipus Producte

    producte: Producte = {
      id: 1, 
      nom : 'PC', 
      preu : 999,
      estoc : 10,
      categoria: 'informatica'
    };

    p1 = new ProducteClass('Teclat', 89.99);
    
    constructor(){
        console.log(this.p1.toSting());
        console.log(this.p1.preuAmbIva());
        console.log(this.p1.toSting());
    }

    //1. AFEGIU UN MÈTODE A LA CLASSE PRODUCTE descripcio() que retorni un string amb nom i preu
    //2. MÈTODE descompte() que retorni el preu amb un 10% de rebaixa
    //3. creeu un nou producte i mostreu el descompte per consola
    //4. cerqueu la manera de mostrar el descompte amb un popup
  
*/
/*

ciutats: string[] = ['Barcelona', 'Madrid', 'Girona', 'Tarragona'];

productes: Producte[] = [
  { id: 1, nom: 'teclat', preu: 89.99, estoc: 12, categoria: 'perifèrics', disponible: true },
  { id: 2, nom: 'monitor', preu: 350, estoc: 3, categoria: 'pantallezs', disponible: true },
  { id: 3, nom: 'ratolí', preu: 45, estoc: 8, categoria: 'perifèrics', disponible: false },
];

*/
    
}