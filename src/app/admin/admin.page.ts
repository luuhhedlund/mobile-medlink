import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonCard, IonCardContent, IonItem, IonLabel,
  IonButton, IonIcon, IonChip, IonList, IonHeader, IonToolbar,
  IonTitle, IonModal, IonButtons, IonInput, IonTextarea,
  IonGrid, IonRow, IonCol, IonAlert, IonAvatar, IonSegment, IonSegmentButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  medkitOutline, checkmarkCircleOutline, timeOutline, personOutline,
  locationOutline, calendarOutline, closeCircleOutline, createOutline,
  eyeOutline, trashOutline, saveOutline, addOutline, alertCircleOutline,
  flaskOutline, cubeOutline, documentTextOutline, warningOutline,
  heartOutline, closeOutline, cameraOutline, peopleOutline, lockClosedOutline,
  idCardOutline, homeOutline, mailOutline, callOutline, personCircleOutline,
  lockOpenOutline, downloadOutline } from 'ionicons/icons';
import { DonationService } from '../services/donation.service';
import { UserService } from '../services/user.service';
import { DonationListItem } from '../models/donation.model';
import { getApiErrorMessage } from '../services/api-error';

interface MedicamentoDoado {
  id: number;
  nome: string;
  principioAtivo: string;
  concentracao: string;
  forma: string;
  laboratorio: string;
  categoria: string;
  validade: string;
  tarja: string;
  quantidade: number;
  enderecoDoador: string;
  foto: string;
  bula: string;
  status: 'pendente' | 'aprovado' | 'recusado' | 'concluido';
  doador: string;
  dataDoacao: string;
  indicacao: string;
  contraIndicacao: string;
  cuidados: string;
}

interface Usuario {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
  dataCadastro: string;
  status: 'ativo' | 'bloqueado';
  documentos: {
    identidade: string;
    cartaoSus: string;
  };
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonCard,
    IonCardContent,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    IonChip,
    IonList,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonModal,
    IonButtons,
    IonInput,
    IonTextarea,
    IonGrid,
    IonRow,
    IonCol,
    IonAlert,
    IonAvatar,
    IonSegment,
    IonSegmentButton
  ]
})
export class AdminPage implements OnInit {
  private donationService = inject(DonationService);
  private userService = inject(UserService);

  abaPrincipal: 'medicamentos' | 'usuarios' = 'medicamentos';
  segmento: 'pendentes' | 'aprovados' | 'recusados' = 'pendentes';

  medicamentos: MedicamentoDoado[] = [];
  medicamentoEditando: MedicamentoDoado | null = null;
  showEditModal = false;
  fotoPreview: string = '';

  usuarios: Usuario[] = [];
  usuarioSelecionado: Usuario | null = null;
  showUsuarioModal = false;

  showAlert = false;
  alertMessage = '';
  alertButtons = ['OK'];

  constructor() {
    addIcons({medkitOutline,peopleOutline,personOutline,locationOutline,
      calendarOutline,flaskOutline,cubeOutline,createOutline,checkmarkCircleOutline,
      closeCircleOutline,documentTextOutline,warningOutline,heartOutline,lockClosedOutline,
      personCircleOutline,eyeOutline,lockOpenOutline,closeOutline,mailOutline,callOutline,
      homeOutline,idCardOutline,downloadOutline,saveOutline,timeOutline,trashOutline,addOutline,
      alertCircleOutline,cameraOutline});
  }

  ngOnInit() {
    this.carregarMedicamentos();
    this.carregarUsuarios();
  }

  ionViewWillEnter() {
    this.carregarMedicamentos();
    this.carregarUsuarios();
  }

  private carregarMedicamentos() {
    this.donationService.list().subscribe({
      next: (rows) => (this.medicamentos = rows.map((r) => this.toMedicamento(r))),
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Erro ao carregar doações.')),
    });
  }

  private carregarUsuarios() {
    this.userService.list().subscribe({
      next: (rows) => (this.usuarios = rows.map((u) => ({
        id: u.id,
        nome: u.name,
        email: u.email,
        telefone: u.phone,
        endereco: '',
        dataCadastro: this.formatarData(u.created_at),
        status: u.status,
        documentos: { identidade: '', cartaoSus: '' },
      }))),
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Erro ao carregar usuários.')),
    });
  }

  private toMedicamento(r: DonationListItem): MedicamentoDoado {
    return {
      id: r.id,
      nome: r.name,
      principioAtivo: r.activeIngredient,
      concentracao: r.concentration,
      forma: r.dosageForm,
      laboratorio: r.laboratory,
      categoria: r.category,
      validade: this.validadeMesAno(r.expirationDate),
      tarja: r.tarja,
      quantidade: r.quantity,
      enderecoDoador: r.donorAddress,
      foto: '',
      bula: '',
      status: r.status,
      doador: r.donorName ?? '—',
      dataDoacao: this.formatarData(r.createdAt),
      indicacao: r.indication ?? '',
      contraIndicacao: r.contraindication ?? '',
      cuidados: r.careNotes ?? '',
    };
  }

  private formatarData(value: string): string {
    const d = new Date(value);
    return isNaN(d.getTime()) ? value : d.toLocaleDateString('pt-BR');
  }

  // 'YYYY-MM-DD' -> 'MM/YYYY'
  private validadeMesAno(date: string): string {
    const p = (date ?? '').split('-');
    return p.length >= 2 ? `${p[1]}/${p[0]}` : date;
  }

  // 'MM/YYYY' -> 'YYYY-MM-01'
  private validadeParaData(mesAno: string): string {
    const p = (mesAno ?? '').split('/');
    return p.length === 2 ? `${p[1]}-${p[0].padStart(2, '0')}-01` : mesAno;
  }

  baixarDocumento(_userId: number, _tipo: string) {
    if (this.usuarioSelecionado?.documentos.identidade) {
      const link = document.createElement('a');
      link.href = this.usuarioSelecionado.documentos.identidade;
      link.download = `documento_${this.usuarioSelecionado.id}.png`;
      link.click();
    } else {
      this.mostrarMensagem('Nenhum documento disponível para este usuário.');
    }
  }

  get estoqueTotal(): number {
    return this.medicamentos
      .filter(m => m.status === 'aprovado')
      .reduce((acc, m) => acc + m.quantidade, 0);
  }

  get medicamentosPendentes(): MedicamentoDoado[] {
    return this.medicamentos.filter(m => m.status === 'pendente');
  }

  get medicamentosAprovados(): MedicamentoDoado[] {
    return this.medicamentos.filter(m => m.status === 'aprovado');
  }

  get medicamentosRecusados(): MedicamentoDoado[] {
    return this.medicamentos.filter(m => m.status === 'recusado');
  }

  aprovarDoacao(med: MedicamentoDoado) {
    this.donationService.updateStatus(med.id, 'aprovado').subscribe({
      next: () => {
        this.carregarMedicamentos();
        this.mostrarMensagem(`Doação de ${med.nome} aprovada com sucesso!`);
      },
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Não foi possível aprovar.')),
    });
  }

  recusarDoacao(med: MedicamentoDoado) {
    this.donationService.updateStatus(med.id, 'recusado').subscribe({
      next: () => {
        this.carregarMedicamentos();
        this.mostrarMensagem(`Doação de ${med.nome} recusada.`);
      },
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Não foi possível recusar.')),
    });
  }

  marcarConcluido(med: MedicamentoDoado) {
    this.donationService.updateStatus(med.id, 'concluido').subscribe({
      next: () => {
        this.carregarMedicamentos();
        this.mostrarMensagem(`Retirada de ${med.nome} confirmada.`);
      },
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Não foi possível confirmar a retirada.')),
    });
  }

  editarMedicamento(med: MedicamentoDoado) {
    this.medicamentoEditando = { ...med };
    this.fotoPreview = '';
    this.showEditModal = true;
  }

  uploadFotoEdit(event: any) {
    const file = event.target.files[0];
    if (file && this.medicamentoEditando) {
      this.medicamentoEditando.foto = file.name;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.fotoPreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  uploadBulaEdit(event: any) {
    const file = event.target.files[0];
    if (file && this.medicamentoEditando) {
      this.medicamentoEditando.bula = file.name;
    }
  }

  abrirInputFoto() {
    document.getElementById('editFotoInput')?.click();
  }

  abrirInputBula() {
    document.getElementById('editBulaInput')?.click();
  }

  salvarEdicao() {
    if (!this.medicamentoEditando) return;
    const m = this.medicamentoEditando;
    this.donationService.update(m.id, {
      name: m.nome,
      activeIngredient: m.principioAtivo,
      concentration: m.concentracao,
      dosageForm: m.forma,
      laboratory: m.laboratorio,
      category: m.categoria,
      tarja: m.tarja,
      quantity: Number(m.quantidade),
      expirationDate: this.validadeParaData(m.validade),
      requiresPrescription: m.tarja !== 'Sem tarja',
      indication: m.indicacao || undefined,
      contraindication: m.contraIndicacao || undefined,
      careNotes: m.cuidados || undefined,
    }).subscribe({
      next: () => {
        this.showEditModal = false;
        this.medicamentoEditando = null;
        this.fotoPreview = '';
        this.carregarMedicamentos();
        this.mostrarMensagem('Informações atualizadas com sucesso!');
      },
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Não foi possível salvar as alterações.')),
    });
  }

  get totalUsuarios(): number {
    return this.usuarios.length;
  }

  get usuariosAtivos(): number {
    return this.usuarios.filter(u => u.status === 'ativo').length;
  }

  get usuariosBloqueados(): number {
    return this.usuarios.filter(u => u.status === 'bloqueado').length;
  }

  verUsuario(usuario: Usuario) {
    // Fetch the full record (address, SUS card, identity document) for the modal.
    this.userService.getById(usuario.id).subscribe({
      next: (u) => {
        this.usuarioSelecionado = {
          id: u.id,
          nome: u.name,
          email: u.email,
          telefone: u.phone,
          endereco: `${u.address}, ${u.number} - ${u.neighborhood}, ${u.city}/${u.state}`,
          dataCadastro: this.formatarData(u.createdAt),
          status: u.status,
          documentos: {
            identidade: u.identityDocument ?? '',
            cartaoSus: u.susCardNumber,
          },
        };
        this.showUsuarioModal = true;
      },
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Erro ao carregar usuário.')),
    });
  }

  bloquearUsuario(usuario: Usuario) {
    this.userService.updateStatus(usuario.id, 'bloqueado').subscribe({
      next: () => {
        usuario.status = 'bloqueado';
        this.mostrarMensagem(`Usuário ${usuario.nome} bloqueado.`);
      },
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Não foi possível bloquear.')),
    });
  }

  desbloquearUsuario(usuario: Usuario) {
    this.userService.updateStatus(usuario.id, 'ativo').subscribe({
      next: () => {
        usuario.status = 'ativo';
        this.mostrarMensagem(`Usuário ${usuario.nome} desbloqueado.`);
      },
      error: (err) => this.mostrarMensagem(getApiErrorMessage(err, 'Não foi possível desbloquear.')),
    });
  }

  mostrarMensagem(mensagem: string) {
    this.alertMessage = mensagem;
    this.showAlert = true;
  }

  getStatusText(status: string): string {
    switch(status) {
      case 'pendente': return 'Pendente';
      case 'aprovado': return 'Aprovado';
      case 'recusado': return 'Recusado';
      case 'concluido': return 'Concluído';
      default: return status;
    }
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'pendente': return 'warning';
      case 'aprovado': return 'success';
      case 'recusado': return 'danger';
      case 'concluido': return 'tertiary';
      default: return 'medium';
    }
  }

  getStatusIcon(status: string): string {
    switch(status) {
      case 'pendente': return 'time-outline';
      case 'aprovado': return 'checkmark-circle-outline';
      case 'recusado': return 'close-circle-outline';
      case 'concluido': return 'medkit-outline';
      default: return 'help-circle-outline';
    }
  }
}
