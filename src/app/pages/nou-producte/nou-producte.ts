import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductesService } from '../../services/productes-service';

@Component({
  selector: 'app-nou-producte',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './nou-producte.html',
  styleUrl: './nou-producte.css',
})
export class NouProducte {
  private router = inject (Router);
  private productesService= inject(ProductesService);
  categories = ['Informàtica', 'Perifèrics', 'Pantalles', 'Àudio'];

  //FormControl - FormGroup
  form = new FormGroup ({
    nom: new FormControl ('', 
      {nonNullable:true, validators: [Validators.required, Validators.minLength(3)]},
    ),
    preu: new FormControl (0, {nonNullable:true,
      validators: [Validators.required, Validators.min(0.01)]
    }),
    estoc: new FormControl (0, {nonNullable:true}),
    categoria: new FormControl('Informàtica', {nonNullable:true}),
    imatgeUrl: new FormControl('', {nonNullable:true}),
    descripcio: new FormControl('', {nonNullable:true}),
  });

  desar(): void{
    if(this.form.invalid) return;
    this.productesService.afegir(this.form.getRawValue());
    this.form.reset();
    this.router.navigate(['/botiga']);
  }



}
