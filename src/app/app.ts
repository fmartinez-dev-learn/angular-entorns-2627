import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Producte as ProducteInterface } from './interfaces/producte';
import { Producte } from './producte';
import { findById, formatarElement, getActius, videojocs } from './models/videojocs';
import { ColeccioVideojocs } from './coleccio-videojocs';
import { Perfil } from './components/perfil/perfil';
import { FitxaProducteComponent } from './components/fitxa-producte/fitxa-producte';
import { ProducteEX } from './interfaces/producteEX';
import { Info } from './info/info';
import { PRODUCTES_LAB, ProductesLab } from './bindings/producte-lab';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Perfil, Info, FitxaProducteComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-entorns-2627');

  // OBJECTIU DE LA SESSIO 2: Veure la diferencia entre JS y TS.
  nom: string = 'Angular';
  nom2: string = 'Angular';
  versio: number = 20;
  actiu: boolean = true;

  colors: string[] = ['vermell', 'verd', 'blau'];
  frameworks: string[] = [this.nom, this.nom2];
  punts: number[] = [10, 15, 20];
  ciutat = 'Lleida';
  codiP = 25605;

  producte: ProducteInterface = {
    id: 1,
    nom: 'PC',
    preu: 999,
    disponible: true,
    descripcio: 'Gaming PC'
  };

  producte2: ProducteInterface = {
    id: 2,
    nom: 'IVAN',
    preu: 20,
    disponible: true,
    descripcio: 'Persona con derechos'
  };

  producte3: ProducteInterface = {
    id: 3,
    nom: 'Ordinador Gamer Pro',
    preu: 1299,
    estoc: 100,
    disponible: true,
    categoria: 'Perifèrics'
  };

  productes: ProducteInterface[] = [this.producte, this.producte2, this.producte3];

  KAR: videojocs = {
    id: 1,
    nom: 'Kirby Air Riders',
    preu: 999,
    segonaMa: true,
    alCarret: false,
    descripcio: 'Joc de carreres amb Kirby i molt tècnic'
  };

  DKB: videojocs = {
    id: 2,
    nom: 'Donkey Kong Bananza',
    preu: 69.99,
    segonaMa: true,
    alCarret: false,
    descripcio: 'Destrucció massiva amb Donkey Kong i Pauline'
  };

  KTO: videojocs = {
    id: 3,
    nom: 'Kirby y la Tierra Olvidada',
    preu: 29.99,
    segonaMa: false,
    alCarret: false,
    descripcio: 'Aventura en 3D en la Terra Olvidada amb Kirby'
  };

  KAC: videojocs = {
    id: 4,
    nom: 'Kirby Dream Cream',
    preu: 69.99,
    segonaMa: false,
    alCarret: false
  };

  AB: videojocs = {
    id: 5,
    nom: 'Amiibo Battle',
    preu: 19.99,
    segonaMa: false,
    alCarret: false
  };

  Llista: videojocs[] = [this.KAR, this.DKB, this.KTO, this.KAC, this.AB];
  productesLab: ProductesLab[] = PRODUCTES_LAB;

  ciutats: string[] = ['Lleida', 'Barcelona', 'Madrid', 'València', 'Sevilla', 'Bilbao', 'Zaragoza', 'Málaga', 'Murcia', 'Palma de Mallorca'];

  producteEX: ProducteEX = {
    id: 1,
    nom: 'Portàtil',
    preu: 15,
    estoc: 10,
    categoria: 'informàtica',
    disponible: true,
    descripcio: 'Portàtil ràpid'
  };

  get totalAlCarret(): number {
    return this.Llista.filter((videojoc) => videojoc.alCarret).length;
  }

  afegirAlCarret(id: number): void {
    this.Llista = this.Llista.map((videojoc) =>
      videojoc.id === id ? { ...videojoc, alCarret: true } : videojoc
    );
  }

  mostrarDescompte(): void {
    const nouProducte = new Producte('Monitor', 250);
    const preuDescomptat = nouProducte.descompte();

    console.log(`Descripció: ${nouProducte.descripcio()}`);
    console.log(`Preu amb descompte: ${preuDescomptat}€`);
  }

  constructor() {
    console.log(this.productes);
    this.mostrarDescompte();
    console.log('Jocs actius:', getActius(this.Llista));
    console.log('Joc amb id 3:', findById(this.Llista, 3));
    console.log('Format:', formatarElement(this.Llista[0]));

    const coleccio = new ColeccioVideojocs('La meva col·lecció');
    coleccio.afegirVideojoc(this.KAR);
    coleccio.afegirVideojoc(this.DKB);
    console.log('Videojoc de la col·lecció:', coleccio.buscarVideojoc(1));
    console.log('Total de videojocs:', coleccio.totalVideojocs);
  }
}
