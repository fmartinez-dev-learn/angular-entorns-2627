import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
    nom: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    preu: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] }),
    estoc: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(0.01)] }),
    categoria: new FormControl('Informatica', { nonNullable: true, validators: [Validators.required] }),
    imatgeUrl: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    descripcio: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  desar(): void {
    if(this.form.invalid) {
      return;
    }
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
