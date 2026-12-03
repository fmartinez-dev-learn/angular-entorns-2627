/*Aquest fitxer conté la lògica: propietats, mètodes, getters...*/

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producte } from '../../interfaces/producte';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tarjeta',  /* Per usar-lo al HTML d'altres components, com una etiqueta HTML personalitzada*/
  imports: [RouterLink],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css',
})
export class Tarjeta {
  @Input({ required: true }) producte!: Producte;   // pare → fill (2) rep el producte
  @Output() afegir = new EventEmitter<Producte>();  // fill → pare canal per avisar al pare

  /* Getter --> és un tipus especial de propietat calculada. En lloc de guardar un valor, el CALCULA cada cop que s'accedeix.
  get nomDelGetter(): TipusRetorn {
    retrun calcul;
  }
    Al TEMPLATE s'usa com una PROPIETAT, sense parentesis {{nomDelGetter}}
  */

  //Getter1: preu amb IVA del 21%
  get preuAmbIva(): number {
    return this.producte.preu * 1.21;
  }

  //Getter2: estat de disponibilitat en text
  get estatDisponibilitat(): string {
    if (this.producte.estoc === 0) return 'Esgotat';
    if (this.producte.estoc < 3) return 'Últimes unitats';
    return 'Disponible';
  }

  get imatge(): string {
    return this.producte.imatgeUrl || 'https://placehold.co/600x400?text=Sense+imatge';
  }

  afegirAlCarret(): void {
    this.afegir.emit(this.producte); //(4) avisa al pare i envia el producte
  }

}