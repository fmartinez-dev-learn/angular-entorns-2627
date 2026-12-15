import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producte } from '../../interfaces/producte';
import { NgClass } from '@angular/common';
import { ProductesService } from '../../services/productes-service';

@Component({
  selector: 'app-detall-producte',
  imports: [RouterLink, NgClass],
  templateUrl: './detall-producte.html',
  styleUrl: './detall-producte.css',
})
export class DetallProducte {
  //el router hi posa els :id de la URL. Arriba com a text 
  @Input() id = '';
  private productesService= inject(ProductesService);

  get producte(): Producte | undefined {
    return this.productesService.getById(Number(this.id));
  }

}
