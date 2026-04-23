import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonBackButton, IonCard, IonCardContent, IonItem, IonLabel,
  IonInput, IonTextarea, IonButton, IonIcon,
  IonAlert, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, businessOutline, personOutline, mailOutline,
  callOutline, locationOutline, timeOutline, checkmarkCircleOutline,
  starOutline, navigateOutline, addOutline
} from 'ionicons/icons';

interface Farmacia {
  id: number;
  nome: string;
  endereco: string;
  bairro: string;
  cidade: string;
  telefone: string;
  horario: string;
  latitude: number;
  longitude: number;
}

@Component({
  selector: 'app-parceiro',
  templateUrl: './parceiro.page.html',
  styleUrls: ['./parceiro.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent, 
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonButtons,
    IonBackButton, 
    IonCard, 
    IonCardContent, 
    IonItem, 
    IonLabel,
    IonInput, 
    IonTextarea, 
    IonButton, 
    IonIcon, 
    IonAlert, 
    IonRow, 
    IonCol
  ]
})
export class ParceiroPage {
  private router = inject(Router);

  parceiro = {
    nomeFantasia: '',
    razaoSocial: '',
    cnpj: '',
    responsavel: '',
    email: '',
    telefone: '',
    celular: '',
    cep: '',
    endereco: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
    horarioFuncionamento: '',
    observacoes: ''
  };

  showAlert = false;
  alertMessage = '';

  farmacias: Farmacia[] = [
    {
      id: 1,
      nome: 'Farmácia Solidária Centro',
      endereco: 'Rua Lírios, 1000',
      bairro: 'Bela Vista',
      cidade: 'São Leopoldo - RS',
      telefone: '(11) 3123-4567',
      horario: 'Seg-Sex: 8h-20h, Sáb: 8h-14h',
      latitude: -23.564,
      longitude: -46.653
    },
    {
      id: 2,
      nome: 'Farmácia Municipal Ivoti',
      endereco: 'Av. Presidente Lucena, 2000',
      bairro: 'Centro',
      cidade: 'Ivoti - RS',
      telefone: '(11) 5081-2345',
      horario: 'Seg-Sáb: 9h-19h',
      latitude: -23.590,
      longitude: -46.638
    },
    {
      id: 3,
      nome: 'Farmácia Esperança',
      endereco: 'Rua Augusta, 1500',
      bairro: 'Consolação',
      cidade: 'Estância Velha - RS',
      telefone: '(11) 3256-7890',
      horario: '24 horas',
      latitude: -23.554,
      longitude: -46.660
    },
    {
      id: 4,
      nome: 'Drogaria Saúde em Ação',
      endereco: 'Av. Interlagos, 4000',
      bairro: 'Interlagos',
      cidade: 'Novo Hamburgo',
      telefone: '(11) 5665-4321',
      horario: 'Seg-Dom: 8h-22h',
      latitude: -23.704,
      longitude: -46.696
    }
  ];

  constructor() {
    addIcons({
      arrowBackOutline, businessOutline, personOutline, mailOutline,
      callOutline, locationOutline, timeOutline, checkmarkCircleOutline,
      starOutline, navigateOutline, addOutline
    });
  }

  enviarCadastro() {
    if (!this.parceiro.nomeFantasia || !this.parceiro.responsavel || 
        !this.parceiro.email || !this.parceiro.endereco) {
      this.alertMessage = 'Por favor, preencha todos os campos obrigatórios.';
      this.showAlert = true;
      return;
    }

    console.log('Cadastro de parceiro:', this.parceiro);
    this.alertMessage = 'Cadastro enviado com sucesso! Entraremos em contato em breve.';
    this.showAlert = true;
    setTimeout(() => {
      this.router.navigate(['/tabs/home']);
    }, 2000);
  }

  abrirMapa(lat: number, lng: number) {
    window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank');
  }

  ligar(telefone: string) {
    window.location.href = `tel:${telefone}`;
  }

}