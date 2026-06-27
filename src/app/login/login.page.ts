import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardContent, IonItem,
  IonLabel, IonInput, IonButton, IonIcon, IonText
} from '@ionic/angular/standalone';
import { ToastController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, lockClosedOutline, logInOutline,
  personAddOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { AuthService } from '../services/auth.service';
import { getApiErrorMessage } from '../services/api-error';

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
  carregando = false;

  private authService = inject(AuthService);
  private toastController = inject(ToastController);

  constructor(private router: Router) {
    addIcons({ mailOutline, lockClosedOutline, logInOutline,
      personAddOutline, eyeOutline, eyeOffOutline });
  }

  fazerLogin() {
    if (!this.email || !this.senha) {
      this.mostrarToast('Informe e-mail e senha.', 'warning');
      return;
    }
    this.carregando = true;
    this.authService.login(this.email, this.senha).subscribe({
      next: () => {
        this.carregando = false;
        this.router.navigate(['/tabs/perfil']);
      },
      error: (err) => {
        this.carregando = false;
        this.mostrarToast(getApiErrorMessage(err, 'Não foi possível entrar.'), 'danger');
      },
    });
  }

  cadastrar() {
    this.router.navigate(['/tabs/cadastro']);
  }

  ionViewWillEnter() {
    this.email = '';
    this.senha = '';
    this.showPassword = false;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  private async mostrarToast(message: string, color: 'danger' | 'warning' | 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      color,
      position: 'top',
    });
    await toast.present();
  }
}
