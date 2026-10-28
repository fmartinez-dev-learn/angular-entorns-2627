import { Component } from '@angular/core';
import { ProducteEX } from '../../interfaces/producteEX';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil {

  /*
  // --- DATOS ANTERIORES DEL PERFIL ---
  nom = 'Pere';
  cognom = 'Pérez';
  edat = 20;
  cicle = 'DAW2';
  nomComplet = 'Pere Pérez';
  inicials = 'P.P.';
  generacio = 'Gen Z';
  */

  // Variable para controlar si se muestra o no la descripción
  mostrarDescripcio: boolean = false;

  // Método void para cambiar el estado de la visibilidad
  toggleDescripcio(): void {
    this.mostrarDescripcio = !this.mostrarDescripcio;
  }

  // --- PRODUCTO INDIVIDUAL PARA EL @IF ---
  producteEX: ProducteEX = {
    id: 1,
    nom: 'Mesa Waddle Dee',
    preu: 15,
    estoc: 8,
    categoria: 'mobiliario',
    disponible: true,
    descripcio: 'Mesa de edicion limitada de Kirby'
  };

  // --- LISTA DE PRODUCTOS PARA EL @FOR ---
  productes: ProducteEX[] = [
    {
      id: 101,
      nom: 'Teclado Kirby',
      preu: 0,
      estoc: 15,
      categoria: 'gaming',
      disponible: true,
      descripcio: 'Teclado tematizado de Kirby, con sonidos relajantes'
    },
    {
      id: 102,
      nom: 'Monitor Transmorfosis (de KyLTO)',
      preu: 149.99,
      estoc: 5,
      categoria: 'informàtica',
      disponible: true,
      descripcio: 'Pantalla de Kirby y la Tierra Olvidada, un autentico gamer no puede quedarse sin esto.'
    },
    {
      id: 103,
      nom: 'Silla Waddle Dee',
      preu: 85,
      estoc: 10,
      categoria: 'moblari',
      disponible: true,
      descripcio: 'Con esta silla, sentiras la utilidad de un Waddle Dee. ¡Sientate sobre el!'
    },
    {
      id: 104,
      nom: 'Raton Maglor',
      preu: 18,
      estoc: 25,
      categoria: 'informàtica',
      disponible: true,
      descripcio: 'Raton magico basado en nuestro mago favorito Maglor'
    }
  ];

}