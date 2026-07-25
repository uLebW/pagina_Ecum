import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-mis-pedidos',
  templateUrl: './mis-pedidos.page.html',
  styleUrls: ['./mis-pedidos.page.scss'],
  standalone: false
})
export class MisPedidosPage implements OnInit {



  items = [
    {
      'Producto': 'Producto 1',
      'Precio': 10.99,
      'Imagen': '../assets/shapes.svg',
      'Estado': 'Entregado'
    },
    {
      'Producto': 'Producto 1',
      'Precio': 10.99,
      'Imagen': '../assets/shapes.svg',
      'Estado': 'En ruta'
    },
    {
      'Producto': 'Producto 1',
      'Precio': 10.99,
      'Imagen': '../assets/shapes.svg',
      'Estado': 'Cancelado'
    }
  ]
  constructor() { }

  ngOnInit() {
  }

}
