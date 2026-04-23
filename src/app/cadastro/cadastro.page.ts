import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardContent, IonItem, IonLabel,
  IonInput, IonButton, IonIcon, IonText, IonGrid,
  IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  personOutline, mailOutline, lockClosedOutline, documentTextOutline, 
  homeOutline, medkitOutline, checkmarkCircleOutline, cloudUploadOutline,
  closeCircleOutline, eyeOutline, eyeOffOutline, personAddOutline,
  calendarOutline, callOutline, cardOutline, locationOutline, businessOutline
} from 'ionicons/icons';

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
  numeroCartaoSus: string = ''; // número digitado

  showPassword = false;
  showConfirmPassword = false;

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
      const fileName = `identidade_${Date.now()}.pdf`;
      this.identidade.anexado = true;
      this.identidade.nome = fileName;
    }
  }

  removerDocumento(tipo: string) {
    if (tipo === 'identidade') {
      this.identidade.anexado = false;
      this.identidade.nome = '';
    }
  }

  cadastrar() {
    console.log('Cadastro realizado', {
      nome: this.nome,
      cpf: this.cpf,
      dataNascimento: this.dataNascimento,
      celular: this.celular,
      email: this.email,
      endereco: this.endereco,
      cidade: this.cidade,
      estado: this.estado,
      identidade: this.identidade,
      numeroCartaoSus: this.numeroCartaoSus
    });
    this.router.navigate(['/tabs/perfil']);
  }

  irParaLogin() {
    this.router.navigate(['/login']);
  }
}