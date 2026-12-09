import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PRODUCTES } from '../../bindings/botiga/data/producte/producte';
import { Producte } from '../../interfaces/producte';

@Component({
  selector: 'app-nou-producte',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './nou-producte.html',
  styleUrl: './nou-producte.css',
})
export class NouProducte {

  private router = inject(Router);

  categories = ['Informàtica', 'Perifèrics', 'Pantalles', 'Àudio'];

  form = new FormGroup({
    nom: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    preu: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0.01)],
    }),
    estoc: new FormControl(0, { nonNullable: true }),
    categoria: new FormControl('Informàtica', { nonNullable: true }),
    imatgeUrl: new FormControl('', { nonNullable: true }),
    descripcio: new FormControl('', { nonNullable: true }),
  });

  desar(): void {
    if (this.form.invalid) return;

    const nouId = Math.max(0, ...PRODUCTES.map(p => p.id)) + 1;
    const nouProducte: Producte = { id: nouId, ...this.form.getRawValue() };

    PRODUCTES.push(nouProducte);
    this.form.reset();
    this.router.navigate(['/botiga']);
  }
}
