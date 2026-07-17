import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  registrar : boolean = false;
  isAnimated: boolean = false;

  correoFocus: boolean = false;
  passFocus: boolean = false;
  nombreFocus: boolean = false;
  constructor(private alertController: AlertController) {}
  ngOnInit(): void {
    this.registrar = false;
  }



  cambiarPantalla() {
    this.isAnimated = true;

    setTimeout(() => {
      this.registrar = !this.registrar;
    },300);

    setTimeout(() => {
      this.isAnimated = false;
    },600)
  }

  onLogin() {
  this.registrar = false;
}
onRegister() {

  if (this.registrar == false) {
  this.registrar = true;
  }else{
    this.Alert();
  }
}

  async Alert() {
    const alert = await this.alertController.create({
      header: 'Exito',
      message: 'Te has registrado correctamente',
      buttons: ['OK']
    });
    await alert.present();
  }


}
