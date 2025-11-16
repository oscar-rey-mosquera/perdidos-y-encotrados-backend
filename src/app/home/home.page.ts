import { Component } from '@angular/core';


interface Services {
  link : string,
  title : string
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

 public services : Services[] = [
   {
     link : '/tabs/animales-perdidos',
     title: '¿Perdiste a tu animal?'
   },
   {
     link : '/tabs/animales-encontrados',
     title: '¿Encontraste a un animal?'
   },
   {
     link : '/tabs/animales-vistos',
     title: '¿Viste a un animal?'
   }
  ]

  constructor() {}



}
