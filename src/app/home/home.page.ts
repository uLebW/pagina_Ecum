import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  

  rutas=[{
    nombre : "Inicio",
    ruta: "/home/inicio",
    icono: "home-outline"
  },{
    nombre : "Login",
    ruta: "/home/login",
    icono: "enter-outline"
  },{
    nombre : "Mis pedidos",
    ruta: "/home/mis-pedidos",
    icono: "cart-outline"
  },{
    nombre : "Mi perfil",
    ruta: "/home/profile",
    icono: "person-circle-outline"
  },
  
];

  constructor() {}

}
