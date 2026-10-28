import { Component, input } from '@angular/core';
import { ProductesLab } from '../../bindings/producte-lab';

@Component({
  selector: 'app-fitxa-producte',
  imports: [],
  templateUrl: './fitxa-producte.html',
  styleUrl: './fitxa-producte.css',
})
export class FitxaProducteComponent {
  producte = input.required<ProductesLab>();

  // Una sola propietat d'estat controla el [disabled] del botó i el [class.confirmat] de la fitxa
  afegitAlCarret = false;

  get teEstoc(): boolean {
    return this.producte().estoc > 0;
  }

  // Classe base de la fitxa segons l'estoc (conviu amb [class.confirmat])
  get classeEstoc(): string {
    return this.teEstoc ? 'fitxa' : 'fitxa sense-estoc';
  }

  afegir(): void {
    this.afegitAlCarret = true;
  }
}
