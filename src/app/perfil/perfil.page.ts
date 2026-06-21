import { Component, OnInit, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardContent, IonIcon, IonButton,
  IonItem, IonLabel, IonAvatar, IonGrid, IonRow, IonCol,
  IonAlert, IonInput, IonModal, IonToolbar, IonTitle,
  IonButtons, IonHeader, IonSegment, IonSegmentButton,
  IonList, IonChip
} from '@ionic/angular/standalone';
import { ToastController } from '@ionic/angular/standalone';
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
import { Camera } from '@capacitor/camera';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';
import { DonationService } from '../services/donation.service';
import { RequestService } from '../services/request.service';
import { PublicUser } from '../models/user.model';
import { getApiErrorMessage } from '../services/api-error';

interface HistoricoItem {
  id: string;
  nome: string;
  data: string;
  status: string;
  tipo: 'doacao' | 'solicitacao';
}

interface SolicitacaoAtiva {
  id: string;       // donation id (for "ver medicamento")
  requestId: number; // request id (for cancellation)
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
export class PerfilPage implements OnInit {
  private router = inject(Router);
  private authService = inject(AuthService);
  private userService = inject(UserService);
  private donationService = inject(DonationService);
  private requestService = inject(RequestService);
  private toastController = inject(ToastController);
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  // The logged-in user record (kept for profile updates).
  private perfilUser: PublicUser | null = null;

  usuario = {
    nome: '',
    email: '',
    telefone: '',
    endereco: '',
    dataCadastro: '',
    foto: 'assets/ana-silva.webp',
    cartaoSus: '',
    documentoNome: '',
    documentoBase64: '',
    documentoTipo: ''
  };

  estatisticas = {
    doacoes: 0,
    solicitacoes: 0
  };

  solicitacaoAtiva: SolicitacaoAtiva | null = null;
  podeCancelar: boolean = true;

  historico: HistoricoItem[] = [];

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
  }

  ngOnInit() {
    this.carregarPerfil();
  }

  ionViewWillEnter() {
    if (this.authService.isAuthenticated()) {
      this.carregarPerfil();
    } else {
      this.router.navigate(['/tabs/login']);
    }
  }

  private carregarPerfil() {
    this.authService.me().subscribe({
      next: (user) => {
        this.perfilUser = user;
        this.aplicarUsuario(user);
        this.carregarHistorico(user);
      },
      error: (err) => {
        this.mostrarToast(getApiErrorMessage(err, 'Sessão expirada. Faça login novamente.'));
        this.router.navigate(['/tabs/login']);
      },
    });
  }

  private aplicarUsuario(user: PublicUser) {
    this.usuario = {
      nome: user.name,
      email: user.email,
      telefone: user.phone,
      endereco: `${user.address}, ${user.number} - ${user.neighborhood}, ${user.city}/${user.state}`,
      dataCadastro: this.formatarDataCurta(user.createdAt),
      foto: user.photo ?? 'assets/ana-silva.webp',
      cartaoSus: user.susCardNumber,
      documentoNome: user.identityDocumentName ?? '',
      documentoBase64: user.identityDocument ?? '',
      documentoTipo: user.identityDocumentType ?? '',
    };
  }

  private carregarHistorico(user: PublicUser) {
    // Donations made by this user.
    this.donationService.list().subscribe({
      next: (donations) => {
        const minhas = donations.filter((d) => d.donorId === user.id);
        const doacoes: HistoricoItem[] = minhas.map((d) => ({
          id: String(d.id),
          nome: `${d.name} ${d.concentration}`.trim(),
          data: this.formatarDataCurta(d.createdAt),
          status: this.statusDoacao(d.status),
          tipo: 'doacao',
        }));
        this.estatisticas.doacoes = doacoes.length;
        this.mesclarHistorico(doacoes, 'doacao');
      },
      error: () => {},
    });

    // Requests made by this user.
    this.requestService.list().subscribe({
      next: (requests) => {
        const solicitacoes: HistoricoItem[] = requests.map((r) => ({
          id: String(r.donation_id),
          nome: r.donation_name ?? 'Medicamento',
          data: this.formatarDataCurta(r.requested_at),
          status: r.status,
          tipo: 'solicitacao',
        }));
        this.estatisticas.solicitacoes = solicitacoes.length;
        this.mesclarHistorico(solicitacoes, 'solicitacao');

        // The most recent pending request becomes the active tracker.
        const ativa = requests.find((r) => r.status === 'pendente');
        if (ativa) {
          const ts = new Date(ativa.requested_at).getTime();
          this.solicitacaoAtiva = {
            id: String(ativa.donation_id),
            requestId: ativa.id,
            nome: ativa.donation_name ?? 'Medicamento',
            dataSolicitacao: this.formatarData(new Date(ts)),
            timestamp: ts,
          };
          this.verificarPrazoCancelamento();
        } else {
          this.solicitacaoAtiva = null;
        }
      },
      error: () => {},
    });
  }

  private mesclarHistorico(items: HistoricoItem[], tipo: 'doacao' | 'solicitacao') {
    this.historico = [...this.historico.filter((i) => i.tipo !== tipo), ...items];
  }

  private statusDoacao(status: string): string {
    switch (status) {
      case 'aprovado':
      case 'concluido':
        return 'concluído';
      case 'pendente':
        return 'pendente';
      case 'recusado':
        return 'recusado';
      default:
        return status;
    }
  }

  private formatarData(date: Date): string {
    return date.toLocaleDateString('pt-BR') + ' ' +
      date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  private formatarDataCurta(value: string): string {
    const d = new Date(value);
    return isNaN(d.getTime()) ? value : d.toLocaleDateString('pt-BR');
  }

  verificarPrazoCancelamento() {
    if (!this.solicitacaoAtiva) return;
    const diffHoras = (Date.now() - this.solicitacaoAtiva.timestamp) / (1000 * 60 * 60);
    this.podeCancelar = diffHoras <= 5;
  }

  verMedicamento(id: string) {
    this.router.navigate(['/tabs/detalhes-med', id]);
  }

  cancelarSolicitacao() {
    if (!this.solicitacaoAtiva) return;
    if (!this.podeCancelar) {
      this.presentAlert('Cancelamento não permitido', 'O prazo de 5 horas já expirou. Não é possível cancelar esta solicitação.');
      return;
    }
    this.cancelAlertMessage = 'Tem certeza que deseja cancelar esta solicitação? Esta ação não pode ser desfeita.';
    this.cancelAlertButtons = [
      { text: 'Cancelar', role: 'cancel' },
      {
        text: 'Confirmar',
        handler: () => {
          const reqId = this.solicitacaoAtiva!.requestId;
          this.requestService.cancel(reqId).subscribe({
            next: () => {
              this.solicitacaoAtiva = null;
              this.presentAlert('Cancelado', 'Solicitação cancelada com sucesso.');
              if (this.perfilUser) this.carregarHistorico(this.perfilUser);
            },
            error: (err) => this.presentAlert('Erro', getApiErrorMessage(err, 'Não foi possível cancelar.')),
          });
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
    if (!this.perfilUser) return;
    const u = this.perfilUser;
    this.userService.update(u.id, {
      name: this.editando.nome,
      phone: this.editando.telefone,
      cep: u.cep,
      address: this.editando.endereco || u.address,
      number: u.number,
      complement: u.complement ?? undefined,
      neighborhood: u.neighborhood,
      city: u.city,
      state: u.state,
      susCardNumber: this.editando.cartaoSus,
    }).subscribe({
      next: (updated) => {
        this.perfilUser = updated;
        this.aplicarUsuario(updated);
        this.isEditModalOpen = false;
        this.presentAlert('Sucesso', 'Perfil atualizado com sucesso!');
      },
      error: (err) => this.presentAlert('Erro', getApiErrorMessage(err, 'Não foi possível atualizar o perfil.')),
    });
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

  async tirarFotoPerfil() {
    if (!this.perfilUser) return;
    try {
      const result = await Camera.takePhoto({ quality: 85 });
      if (!result.webPath) return;
      const dataUrl = await fetch(result.webPath)
        .then(r => r.blob())
        .then(blob => new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        }));
      const u = this.perfilUser;
      this.userService.update(u.id, {
        name: u.name, phone: u.phone, cep: u.cep,
        address: u.address, number: u.number,
        complement: u.complement ?? undefined,
        neighborhood: u.neighborhood, city: u.city, state: u.state,
        susCardNumber: u.susCardNumber,
        photoBase64: dataUrl,
        photoName: 'perfil.jpg',
        photoType: 'image/jpeg',
      }).subscribe({
        next: (updated) => {
          this.perfilUser = updated;
          this.usuario.foto = dataUrl;
        },
        error: (err) => this.presentAlert('Erro', getApiErrorMessage(err, 'Não foi possível salvar a foto.')),
      });
    } catch { /* cancelado */ }
  }

  confirmarLogout() {
    this.showLogoutAlert = true;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/tabs/login']);
  }

  irParaAjuda() {
    this.router.navigate(['/tabs/ajuda']);
  }

  irParaConfiguracoes() {
    this.router.navigate(['/tabs/config']);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'concluído':
      case 'entregue':
        return 'success';
      case 'aprovado':
        return 'primary';
      case 'pendente':
        return 'warning';
      case 'recusado':
      case 'cancelado':
        return 'danger';
      default:
        return 'medium';
    }
  }

  private async mostrarToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      color: 'danger',
      position: 'top',
    });
    await toast.present();
  }
}
