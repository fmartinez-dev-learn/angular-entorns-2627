import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producte } from '../../interfaces/producte';
import { PRODUCTES } from '../../data/productes';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-detall-producte',
  imports: [RouterLink, NgClass],
  templateUrl: './detall-producte.html',
  styleUrl: './detall-producte.css',
})
export class DetallProducte {
  //el router hi posa els :id de la URL. Arriba com a text 
  @Input() id = '';

  get producte(): Producte | undefined {
    return PRODUCTES.find(p => p.id === Number(this.id))
  }

}
