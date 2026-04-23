import { Component, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardContent, IonIcon, IonButton,
  IonItem, IonLabel, IonAvatar, IonGrid, IonRow, IonCol,
  IonAlert, IonInput, IonModal, IonToolbar, IonTitle,
  IonButtons, IonHeader, IonSegment, IonSegmentButton,
  IonList, IonChip
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import {
  personCircleOutline, mailOutline, callOutline, locationOutline,
  calendarOutline, logOutOutline, createOutline, closeOutline,
  checkmarkOutline, helpCircleOutline, notificationsOutline,
  lockClosedOutline, documentTextOutline, medkitOutline,
  heartOutline, timeOutline, settingsOutline, eyeOutline,
  closeCircleOutline, alertCircleOutline, warningOutline,
  cardOutline, documentAttachOutline, downloadOutline, cloudUploadOutline
} from 'ionicons/icons';

interface HistoricoItem {
  id: string;
  nome: string;
  data: string;
  status: 'concluído' | 'pendente' | 'entregue';
  tipo: 'doacao' | 'solicitacao';
}

interface SolicitacaoAtiva {
  id: string;
  nome: string;
  dataSolicitacao: string;
  timestamp: number;
}

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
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
    IonAvatar, 
    IonGrid, 
    IonRow, 
    IonCol,
    IonAlert, 
    IonInput, 
    IonModal, 
    IonToolbar, 
    IonTitle,
    IonButtons, 
    IonHeader, 
    IonSegment, 
    IonSegmentButton,
    IonList, 
    IonChip
  ]
})
export class PerfilPage {
  private router = inject(Router);
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  usuario = {
    nome: 'Ana Silva',
    email: 'ana.silva@email.com',
    telefone: '(11) 98765-4321',
    endereco: 'Rua das Flores, 123 - Novo Hamburgo, RS',
    dataCadastro: '15/03/2026',
    foto: 'assets/avatar.png',
    cartaoSus: '123456789012345',        
    documentoNome: 'rg_ana_silva.pdf',      
    documentoBase64: '',                   
    documentoTipo: 'application/pdf'      
  };

  estatisticas = {
    doacoes: 3,
    solicitacoes: 3
  };

  solicitacaoAtiva: SolicitacaoAtiva | null = null;
  podeCancelar: boolean = true;

  historico: HistoricoItem[] = [
    { id: '1', nome: 'Amoxilina 500mg', data: '10/04/2026', status: 'concluído', tipo: 'doacao' },
    { id: '2', nome: 'Salbutamol Xarope', data: '05/04/2026', status: 'entregue', tipo: 'solicitacao' },
    { id: '3', nome: 'Ozempic 1,34mg', data: '28/03/2026', status: 'concluído', tipo: 'doacao' },
    { id: '4', nome: 'Lamitor 100mg', data: '20/03/2026', status: 'pendente', tipo: 'solicitacao' },
    { id: '5', nome: 'Prozac 20mg', data: '15/03/2026', status: 'concluído', tipo: 'doacao' },
    { id: '6', nome: 'Forxiga 10mg', data: '10/03/2026', status: 'entregue', tipo: 'solicitacao' }
  ];

  segmentValue: 'doacoes' | 'solicitacoes' = 'doacoes';

  isEditModalOpen = false;
  editando: any = {}; 

  showLogoutAlert = false;
  showCancelAlert = false;
  cancelAlertMessage = '';
  cancelAlertButtons: any[] = [];

  constructor() {
    addIcons({
      createOutline, personCircleOutline, mailOutline, callOutline,
      locationOutline, cardOutline, documentAttachOutline, downloadOutline,
      calendarOutline, timeOutline, heartOutline, medkitOutline,
      helpCircleOutline, eyeOutline, closeCircleOutline, alertCircleOutline,
      warningOutline, settingsOutline, logOutOutline, closeOutline,
      cloudUploadOutline, checkmarkOutline, notificationsOutline,
      lockClosedOutline, documentTextOutline
    });

    const agora = Date.now();
    const duasHorasAtras = new Date(agora - 2 * 60 * 60 * 1000);
    this.solicitacaoAtiva = {
      id: 'lamitor', 
      nome: 'Lamitor 100 mg',
      dataSolicitacao: this.formatarData(duasHorasAtras),
      timestamp: duasHorasAtras.getTime()
    };
    this.verificarPrazoCancelamento();
  }

  private formatarData(date: Date): string {
    return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  verificarPrazoCancelamento() {
    if (!this.solicitacaoAtiva) return;
    const agora = Date.now();
    const diffHoras = (agora - this.solicitacaoAtiva.timestamp) / (1000 * 60 * 60);
    this.podeCancelar = diffHoras <= 5;
  }

  verMedicamento(id: string) {
    this.router.navigate(['/tabs/detalhes-med', id]);
  }

  cancelarSolicitacao() {
    if (!this.podeCancelar) {
      this.presentAlert('Cancelamento não permitido', 'O prazo de 5 horas já expirou. Não é possível cancelar esta solicitação.');
      return;
    }
    this.cancelAlertMessage = 'Tem certeza que deseja cancelar esta solicitação? Esta ação não pode ser desfeita.';
    this.cancelAlertButtons = [
      {
        text: 'Cancelar',
        role: 'cancel'
      },
      {
        text: 'Confirmar',
        handler: () => {
          console.log('Solicitação cancelada:', this.solicitacaoAtiva);
          this.solicitacaoAtiva = null;
          this.presentAlert('Cancelado', 'Solicitação cancelada com sucesso.');
        }
      }
    ];
    this.showCancelAlert = true;
  }

  private async presentAlert(header: string, message: string) {
    const alert = document.createElement('ion-alert');
    alert.header = header;
    alert.message = message;
    alert.buttons = ['OK'];
    document.body.appendChild(alert);
    await alert.present();
  }

  get doacoesHistorico() {
    return this.historico.filter(item => item.tipo === 'doacao');
  }

  get solicitacoesHistorico() {
    return this.historico.filter(item => item.tipo === 'solicitacao');
  }

  abrirEdicao() {
    this.editando = {
      nome: this.usuario.nome,
      email: this.usuario.email,
      telefone: this.usuario.telefone,
      endereco: this.usuario.endereco,
      cartaoSus: this.usuario.cartaoSus,
      documentoNome: this.usuario.documentoNome,
      documentoBase64: this.usuario.documentoBase64,
      documentoTipo: this.usuario.documentoTipo
    };
    this.isEditModalOpen = true;
  }

  salvarEdicao() {
    this.usuario.nome = this.editando.nome;
    this.usuario.email = this.editando.email;
    this.usuario.telefone = this.editando.telefone;
    this.usuario.endereco = this.editando.endereco;
    this.usuario.cartaoSus = this.editando.cartaoSus;
    if (this.editando.documentoBase64) {
      this.usuario.documentoBase64 = this.editando.documentoBase64;
      this.usuario.documentoNome = this.editando.documentoNome;
      this.usuario.documentoTipo = this.editando.documentoTipo;
    }
    this.isEditModalOpen = false;
    this.presentAlert('Sucesso', 'Perfil atualizado com sucesso!');
  }

  fecharModal() {
    this.isEditModalOpen = false;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.editando.documentoBase64 = reader.result as string;
        this.editando.documentoNome = file.name;
        this.editando.documentoTipo = file.type;
      };
      reader.readAsDataURL(file);
    }
  }

  baixarDocumento() {
    if (this.usuario.documentoBase64) {
      const link = document.createElement('a');
      link.href = this.usuario.documentoBase64;
      link.download = this.usuario.documentoNome;
      link.click();
    } else {
      this.presentAlert('Aviso', 'Nenhum documento anexado.');
    }
  }

  baixarDocumentoEdit() {
    if (this.editando.documentoBase64) {
      const link = document.createElement('a');
      link.href = this.editando.documentoBase64;
      link.download = this.editando.documentoNome;
      link.click();
    } else if (this.usuario.documentoBase64) {
      const link = document.createElement('a');
      link.href = this.usuario.documentoBase64;
      link.download = this.usuario.documentoNome;
      link.click();
    } else {
      this.presentAlert('Aviso', 'Nenhum documento disponível.');
    }
  }

  confirmarLogout() {
    this.showLogoutAlert = true;
  }

  logout() {
    console.log('Usuário deslogado');
    this.router.navigate(['/tabs/home']);
  }

  irParaAjuda() {
    this.router.navigate(['/tabs/ajuda']);
  }

  irParaConfiguracoes() {
    this.router.navigate(['/tabs/config']);
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'concluído': return 'success';
      case 'entregue': return 'primary';
      case 'pendente': return 'warning';
      default: return 'medium';
    }
  }
}