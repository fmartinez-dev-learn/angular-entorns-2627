// Aquest fitxer  conté tota la lógica, dades i funcions de la nostra aplicació.
import { Component } from '@angular/core';
import { Producte } from '../../interfaces/producte';

@Component({
  selector: 'app-tarjeta', /* Per usar-lo al HTML d'altres components, com una etiqueta HTML personalizada */
  imports: [],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css',
})
export class Tarjeta {

producte : Producte = {
id: 1,
nom: 'Ordinador Gamer Pro',
preu: 1299,
estoc: 5,
categoria: 'Informàtica',
disponible: true,
};

/* Getter --> és un tipus especial de propietat calculada. En lloc de guardar un valor, el CALCULA cada cop que s'accedeix.
get nomDelGette{}: TipusRetorn {
return calcul;
}
Al TEMPLATE s'usa com una PROPIETAT. sense parentesis {{nomDelGetter}}

*/
}

/* INTERPOLACIÓ DE DADES
Permet conectar les dades del TS a l'HTML
Permet incrustar expresions TS dins de l'HTML, angular avalua l'expresio i miostra el resultat com a text.

{{nomPropietat}} --> mostra el valor d'una propietat de la classe
{{2 + 3}} --> Mostra 5
{{text.toUpperCase()}} --> Mostra el txt en majúscules
{{edad >= 18 ? 'Major d'edat'}} --> operador ternari.

amb {{nom}} --> el valor pot canviar i l'HTML s'actualizarà automàticament. Hardcoded és per sempre estàtic

*/