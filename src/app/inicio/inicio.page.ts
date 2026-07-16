import { Component, OnInit } from '@angular/core';
import { SegmentChangeEventDetail } from '@ionic/angular';
import { IonSegmentCustomEvent } from '@ionic/core';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false
})
export class InicioPage implements OnInit {

goToDetalle(_t35: any) {
throw new Error('Method not implemented.');
}
segmentChanged($event: IonSegmentCustomEvent<SegmentChangeEventDetail>) {
throw new Error('Method not implemented.');
}

  categorias = ['Ciencia', 'Tecnología', 'Ingeniería', 'Matemáticas', 'Arte', 'Historia', 'Literatura'];

  items= [
    {
      'Producto': 'Producto 1',
      'Categoria': 'Ciencia',
      'Precio': 10.99,
      'Descripcion': 'Descripción del producto 1',
      'Imagen': '../assets/shapes.svg'
    },
    {
      'Producto': 'Producto 1',
      'Categoria': 'Ciencia',
      'Precio': 10.99,
      'Descripcion': 'Descripción del producto 1',
      'Imagen': '../assets/shapes.svg'
    },
    {
      'Producto': 'Producto 1',
      'Categoria': 'Ciencia',
      'Precio': 10.99,
      'Descripcion': 'Descripción del producto 1',
      'Imagen': '../assets/shapes.svg'
    }
  ]

  constructor() { }

  ngOnInit() {
  }

}
