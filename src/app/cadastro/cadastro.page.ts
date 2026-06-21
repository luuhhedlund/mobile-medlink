import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardContent, IonItem, IonLabel,
  IonInput, IonButton, IonIcon, IonText, IonGrid,
  IonRow, IonCol
} from '@ionic/angular/standalone';
import { ToastController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline, mailOutline, lockClosedOutline, documentTextOutline,
  homeOutline, medkitOutline, checkmarkCircleOutline, cloudUploadOutline,
  closeCircleOutline, eyeOutline, eyeOffOutline, personAddOutline,
  calendarOutline, callOutline, cardOutline, locationOutline, businessOutline
} from 'ionicons/icons';
import { AuthService } from '../services/auth.service';
import { getApiErrorMessage } from '../services/api-error';
import { RegisterPayload } from '../models/user.model';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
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
    IonText,
    IonGrid,
    IonRow,
    IonCol
  ]
})
export class CadastroPage {
  nome: string = '';
  cpf: string = '';
  dataNascimento: string = '';
  celular: string = '';

  email: string = '';
  senha: string = '';
  confirmarSenha: string = '';

  cep: string = '';
  endereco: string = '';
  numero: string = '';
  complemento: string = '';
  bairro: string = '';
  cidade: string = '';
  estado: string = '';

  identidade = { anexado: false, nome: '' };
  private documentoBase64 = '';
  private documentoTipo = '';
  numeroCartaoSus: string = ''; // número digitado

  showPassword = false;
  showConfirmPassword = false;
  carregando = false;

  private authService = inject(AuthService);
  private toastController = inject(ToastController);

  constructor(private router: Router) {
    addIcons({
      personOutline, mailOutline, lockClosedOutline, documentTextOutline,
      homeOutline, medkitOutline, checkmarkCircleOutline, calendarOutline,
      callOutline, cardOutline, cloudUploadOutline, closeCircleOutline,
      eyeOutline, eyeOffOutline, personAddOutline, locationOutline, businessOutline
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  anexarDocumento(tipo: string) {
    if (tipo === 'identidade') {
      document.getElementById('identidadeInput')?.click();
    }
  }

  onDocumentoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.documentoBase64 = reader.result as string;
        this.documentoTipo = file.type;
        this.identidade.anexado = true;
        this.identidade.nome = file.name;
      };
      reader.readAsDataURL(file);
    }
  }

  removerDocumento(tipo: string) {
    if (tipo === 'identidade') {
      this.identidade.anexado = false;
      this.identidade.nome = '';
      this.documentoBase64 = '';
      this.documentoTipo = '';
    }
  }

  cadastrar() {
    if (!this.nome || !this.cpf || !this.dataNascimento || !this.celular ||
        !this.email || !this.senha || !this.endereco || !this.cidade ||
        !this.numeroCartaoSus) {
      this.mostrarToast('Preencha todos os campos obrigatórios (*).', 'warning');
      return;
    }
    if (this.senha.length < 6) {
      this.mostrarToast('A senha deve ter pelo menos 6 caracteres.', 'warning');
      return;
    }
    if (this.senha !== this.confirmarSenha) {
      this.mostrarToast('As senhas não coincidem.', 'warning');
      return;
    }
    if (this.estado.trim().length !== 2) {
      this.mostrarToast('Informe a UF com 2 letras (ex.: RS).', 'warning');
      return;
    }
    if (!this.identidade.anexado || !this.documentoBase64) {
      this.mostrarToast('Anexe o documento de identidade.', 'warning');
      return;
    }

    const payload: RegisterPayload = {
      name: this.nome,
      cpf: this.cpf,
      birthDate: this.dataNascimento,
      phone: this.celular,
      email: this.email,
      password: this.senha,
      cep: this.cep || '00000-000',
      address: this.endereco,
      number: this.numero || 'S/N',
      complement: this.complemento || undefined,
      neighborhood: this.bairro || 'Centro',
      city: this.cidade,
      state: this.estado.trim().toUpperCase(),
      susCardNumber: this.numeroCartaoSus,
      identityDocumentBase64: this.documentoBase64,
      identityDocumentName: this.identidade.nome,
      identityDocumentType: this.documentoTipo,
    };

    this.carregando = true;
    this.authService.register(payload).subscribe({
      next: () => {
        // Auto-login after a successful registration.
        this.authService.login(this.email, this.senha).subscribe({
          next: () => {
            this.carregando = false;
            this.mostrarToast('Conta criada com sucesso!', 'success');
            this.router.navigate(['/tabs/perfil']);
          },
          error: () => {
            this.carregando = false;
            this.router.navigate(['/tabs/login']);
          },
        });
      },
      error: (err) => {
        this.carregando = false;
        this.mostrarToast(getApiErrorMessage(err, 'Não foi possível criar a conta.'), 'danger');
      },
    });
  }

  irParaLogin() {
    this.router.navigate(['/tabs/login']);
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
