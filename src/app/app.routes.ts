import { Routes } from '@angular/router';
import { Botiga } from './bindings/botiga/botiga';
import { Inici } from './pages/inici/inici';
import { DetallProducte } from './pages/detall-producte/detall-producte';
import { NoTrobat } from './pages/no-trobat/no-trobat';

// app.routes.ts -- fitxer on definirem les rutes i les mostrarem amb <router-outlet> a app.component.html
// routerLink + routerLinkActive + router-outlet
// casos especials -- rutes buides, ruta al 404, rutes redirecció, ruta per defecte


export const routes: Routes = [
    {
        path: '', component: Inici, title: 'Inici'

    },

   
    {
        path: 'botiga/nou', component: Botiga, title: 'Botiga'
    }, 
    {
        path: 'home', redirectTo: '', pathMatch: 'full'

    },

     {
         path: 'botiga/:id', component: DetallProducte, title: 'Detall producte'
     }, 
    {
        path: '**', component: NoTrobat, title: 'Pàgina no trobada' //sempre ha d'anar l'ultima
    },

    
  
];
