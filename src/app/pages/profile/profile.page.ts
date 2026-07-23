import { Component, OnInit } from '@angular/core';

interface Direccion {
  calle: string,
  numero: string,
  numInterno: string | null,
  ciudad: string,
  pais: string
  };


@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone:false
})
export class ProfilePage implements OnInit {

  ea = [{
    calle: 'Aqui',
    numero: '212',
    numInterno: null,
    ciudad: 'Tlaxcala',
    pais: 'Mexico'
  },
  {
    calle: 'Avenida Principal',
    numero: '456',
    numInterno: 'A',
    ciudad: 'Ciudad de México',
    pais: 'Mexico'
  },
  {
    calle: 'Calle Secundaria',
    numero: '789',
    numInterno: null,
    ciudad: 'Guadalajara',
    pais: 'Mexico'
  },
  {
    calle: 'Boulevard Central',
    numero: '321',
    numInterno: 'B2',
    ciudad: 'Monterrey',
    pais: 'Mexico'
  },
  {
    calle: 'Paseo Norte',
    numero: '654',
    numInterno: null,
    ciudad: 'Puebla',
    pais: 'Mexico'
  },
  {
    calle: 'Carrera Oriente',
    numero: '987',
    numInterno: 'C5',
    ciudad: 'Cancún',
    pais: 'Mexico'
  }
];

  constructor() { }

  ngOnInit() {
  }

}
