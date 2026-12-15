import { Injectable } from '@angular/core';
import { Producte } from '../interfaces/producte';
import { PRODUCTES } from '../data/productes';

@Injectable({
  providedIn: 'root',
})
export class ProductesService {
  private productes: Producte[] = PRODUCTES; //LES DADES NOMÉS AQUí

  constructor(){
    console.log('SERVEI DE PRODUCTES CREAT'); // per veure quantes vegades es crea
  }

  getAll(): Producte[]{
    return this.productes;
  }

  getById(id: number): Producte | undefined{
    return this.productes.find(p => p.id === id);
  }
}
