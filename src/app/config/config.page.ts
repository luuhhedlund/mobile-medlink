import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonCard, IonCardContent, IonIcon, IonButton,
  IonItem, IonLabel, IonToggle, IonSelect, IonSelectOption,
  IonList, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonBackButton, IonAlert
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  notificationsOutline, moonOutline, languageOutline, lockClosedOutline,
  documentTextOutline, trashOutline, informationCircleOutline,
  arrowBackOutline, checkmarkOutline, closeOutline, helpCircleOutline,
  timeOutline, logOutOutline, textOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-config',
  templateUrl: './config.page.html',
  styleUrls: ['./config.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent, 
    IonCard, 
    IonCardContent, 
    IonIcon, 
    IonButton,
    IonItem, 
    IonLabel, 
    IonToggle, 
    IonSelect, 
    IonSelectOption,
    IonList, 
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonButtons,
    IonBackButton, 
    IonAlert
  ]
})
export class ConfigPage implements OnInit {
  private router = inject(Router);

  settings = {
    notificacoes: true,
    temaEscuro: false,
    idioma: 'pt-BR',
    compartilharDados: false,
    salvarHistorico: true,
    tamanhoFonte: 16 
  };

  tamanhosFonte = [
    { label: 'Pequeno', value: 14 },
    { label: 'Médio', value: 16 },
    { label: 'Grande', value: 18 },
    { label: 'Extra grande', value: 20 }
  ];

  showClearAlert = false;
  alertButtons = [
    { text: 'Cancelar', role: 'cancel' },
    { text: 'Limpar', role: 'destructive', handler: () => this.confirmarLimpeza() }
  ];

  constructor() {
    addIcons({
      notificationsOutline, moonOutline, languageOutline, lockClosedOutline,
      documentTextOutline, timeOutline, trashOutline, informationCircleOutline,
      helpCircleOutline, logOutOutline, arrowBackOutline, checkmarkOutline,
      closeOutline, textOutline
    });
  }

  ngOnInit() {
    this.carregarConfiguracoes();
  }

  carregarConfiguracoes() {
    const saved = localStorage.getItem('medlink_config');
    if (saved) {
      const config = JSON.parse(saved);
      this.settings = { ...this.settings, ...config };
      this.aplicarTema();
      this.aplicarTamanhoFonte();
    }
  }

  salvarConfiguracoes() {
    localStorage.setItem('medlink_config', JSON.stringify(this.settings));
  }

  toggleTema() {
    this.salvarConfiguracoes();
    this.aplicarTema();
  }

  aplicarTema() {
    if (this.settings.temaEscuro) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  mudarTamanhoFonte() {
    this.salvarConfiguracoes();
    this.aplicarTamanhoFonte();
  }

  aplicarTamanhoFonte() {
    document.documentElement.style.setProperty('--font-size-base', `${this.settings.tamanhoFonte}px`);
    document.documentElement.style.setProperty('--font-size-small', `${this.settings.tamanhoFonte * 0.85}px`);
    document.documentElement.style.setProperty('--font-size-large', `${this.settings.tamanhoFonte * 1.2}px`);
  }

  limparDados() {
    this.showClearAlert = true;
  }

  confirmarLimpeza() {
    console.log('Dados do app limpos');
    localStorage.removeItem('medlink_config');
    localStorage.removeItem('historico');
    this.settings = {
      notificacoes: true,
      temaEscuro: false,
      idioma: 'pt-BR',
      compartilharDados: false,
      salvarHistorico: true,
      tamanhoFonte: 16
    };
    this.aplicarTema();
    this.aplicarTamanhoFonte();
    this.salvarConfiguracoes();
    this.showClearAlert = false;
  }

  sair() {
    this.router.navigate(['/tabs/perfil']);
  }
}