import { Component } from '@angular/core';
import { Producte } from '../../interfaces/producte';
import { PRODUCTES } from '../../data/productes';
import { Tarjeta } from '../../components/tarjeta/tarjeta';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-botiga',
  imports: [Tarjeta],
  templateUrl: './botiga.html',
  styleUrl: './botiga.css',
})
export class Botiga {
  title = 'Botiga';
  productes: Producte[] = PRODUCTES;
  carret: Producte[] = [];

  afegirAlCarret(p: Producte): void {
    this.carret.push(p);
  }

  get totalCarret(): number {
    return this.carret.reduce((total, p) => total + p.preu, 0);
  }

}
