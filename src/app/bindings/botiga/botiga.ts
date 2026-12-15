import { Component, inject } from '@angular/core';
import { Producte } from '../../interfaces/producte';
import { Tarjeta } from '../../components/tarjeta/tarjeta';
import { ProductesService } from '../../services/productes-service';

@Component({
  selector: 'app-botiga',
  imports: [Tarjeta],
  templateUrl: './botiga.html',
  styleUrl: './botiga.css',
})
export class Botiga {
  title = 'Botiga';
  private productesService= inject(ProductesService);
  productes: Producte[] = this.productesService.getAll();
  carret: Producte[] = [];

  afegirAlCarret(p: Producte): void {
    this.carret.push(p);
  }

  get totalCarret(): number {
    return this.carret.reduce((total, p) => total + p.preu, 0);
  }

}
