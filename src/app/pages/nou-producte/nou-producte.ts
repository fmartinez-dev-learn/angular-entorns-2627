import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Producte } from '../../interfaces/producte';
import { PRODUCTES } from '../../bindings/botiga/data/producte/producte';

@Component({
  selector: 'app-nou-producte',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './nou-producte.html',
  styleUrl: './nou-producte.css',
})
export class NouProducte {

  private router = inject(Router);

  categories = ['Informatica', 'Electrònica', 'Llar', 'Roba', 'Esports'];

  form = new FormGroup({
    nom: new FormControl(''),
    preu: new FormControl(0),
    estoc: new FormControl(0),
    categoria: new FormControl('Informatica'),
    imatgeUrl: new FormControl(''),
    descripcio: new FormControl(''),

  });

  desar(): void {
    const nouId = Math.max(0, ...PRODUCTES.map(p => p.id)) + 1;
    const nouProducte: Producte = {
      id: nouId,
      nom: this.form.getRawValue().nom || '',
      preu: this.form.getRawValue().preu || 0,
      estoc: this.form.getRawValue().estoc || 0,
      categoria: this.form.getRawValue().categoria || '',
      imatgeUrl: this.form.getRawValue().imatgeUrl || '',
      descripcio: this.form.getRawValue().descripcio || '',
    };
    PRODUCTES.push(nouProducte);
    this.router.navigate(['/botiga']);
  }

  



}
