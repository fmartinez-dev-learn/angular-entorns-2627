import { Component } from '@angular/core';

@Component({
  selector: 'app-info',
  imports: [],
  templateUrl: './info.html',
  styleUrl: './info.css',
})
export class Info {
titol = 'Informacio de la sesió 6';
versioAngular = 21;
actiu=true;
}

/*
AGEFIR ETIQUETA OFERTA I GRATUÏT 
si el preu es inferior a 20 --> oferta
si el preu es 0 --> gratuït
si el preu es superior a 100 --> premium
*/

/*
if dins d'un for per marcar productes especials
si la categoria es informàtica --> div amb "destacat"
*/