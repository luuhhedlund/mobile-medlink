import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonCard, IonCardContent, IonIcon,
  IonButton, IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  callOutline, mailOutline, locationOutline, logoWhatsapp,
  logoInstagram, logoFacebook, timeOutline, chatbubbleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.page.html',
  styleUrls: ['./contato.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, 
    IonCard, 
    IonCardContent, 
    IonIcon, 
    IonButton, 
    IonGrid, 
    IonRow, 
    IonCol
  ]
})
export class ContatoPage {
  constructor() {
    addIcons({
      callOutline, mailOutline, locationOutline, logoWhatsapp,
      logoInstagram, logoFacebook, timeOutline, chatbubbleOutline
    });
  }

  ligar() {
    window.location.href = '';
  }

  enviarEmail() {
    window.location.href = '';
  }

  abrirWhatsapp() {
    window.open('', '_blank');
  }

  abrirInstagram() {
    window.open('', '_blank');
  }

  abrirFacebook() {
    window.open('', '_blank');
  }
}