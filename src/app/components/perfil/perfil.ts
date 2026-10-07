import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  imports: [],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {
  nom: string = 'Pere';
  cognom: string = 'Boloix';
  edat: number = 19;
  cicle: string = 'FP - DAW';

  get nomComplet(): string {
    return this.nom + ' ' + this.cognom;
  }

  get inicials(): string {
    const paraules = (this.nom + ' ' + this.cognom).split(' ');
    return paraules
      .map((paraula) => paraula.charAt(0).toUpperCase())
      .join('.');
  }

  get generacio(): string {
    if (this.edat >= 25 && this.edat <= 40) {
      return 'Milennial';
    }

    if (this.edat >= 10 && this.edat <= 24) {
      return 'Gen Z';
    }

    return 'Altre';
  }
}