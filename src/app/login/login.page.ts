import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardContent, IonItem, 
  IonLabel, IonInput, IonButton, IonIcon, IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, lockClosedOutline, logInOutline, 
  personAddOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    IonContent, 
    IonCard, 
    IonCardContent, 
    IonItem, 
    IonLabel, 
    IonInput, 
    IonButton, 
    IonIcon, 
    IonText]
})
export class LoginPage {
  email: string = '';
  senha: string = '';
  showPassword: boolean = false;

  constructor(private router: Router) {
    addIcons({ mailOutline, lockClosedOutline, logInOutline, 
      personAddOutline, eyeOutline, eyeOffOutline });
  }

  fazerLogin() {
    this.router.navigate(['/tabs/perfil']);
  }

  cadastrar() {
    this.router.navigate(['/tabs/cadastro']);
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}