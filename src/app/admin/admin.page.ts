import { Component } from '@angular/core';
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
export class AdminPage {
  abaPrincipal: 'medicamentos' | 'usuarios' = 'medicamentos';
  
  segmento: 'pendentes' | 'aprovados' | 'recusados' = 'pendentes';

  baixarDocumento(userId: number, tipo: string) {
    const nomeArquivo = `documento_usuario_${userId}_${tipo}.pdf`;
    this.mostrarMensagem(`Download simulado: ${nomeArquivo}`);
  }
  
  medicamentos: MedicamentoDoado[] = [
    {
      id: 1,
      nome: 'Lamitor 100mg',
      principioAtivo: 'Lamotrigina',
      concentracao: '100mg',
      forma: 'Comprimido',
      laboratorio: 'Torrent Pharma',
      categoria: 'Anticonvulsivante',
      validade: '01/2027',
      tarja: 'Vermelha',
      quantidade: 2,
      enderecoDoador: 'Rua das Flores, 123 - RS',
      foto: 'assets/medicamentos/lamitor-cd',
      bula: 'bula_lamitor.pdf',
      status: 'pendente',
      doador: 'Ana Silva',
      dataDoacao: '21/04/2025',
      indicacao: 'Epilepsia e transtorno bipolar',
      contraIndicacao: 'Hipersensibilidade',
      cuidados: 'Introdução gradual para evitar reações cutâneas.'
    },
    {
      id: 2,
      nome: 'Salbutamol spray',
      principioAtivo: 'Salbutamol',
      concentracao: '100mcg',
      forma: 'Spray',
      laboratorio: 'Glaxo',
      categoria: 'Broncodilatador',
      validade: '05/2026',
      tarja: 'Vermelha',
      quantidade: 5,
      enderecoDoador: 'Av. Paulista, 1000 - RS',
      foto: 'assets/medicamentos/salbutamol.png',
      bula: 'bula_salbutamol.pdf',
      status: 'pendente',
      doador: 'Carlos Souza',
      dataDoacao: '05/04/2025',
      indicacao: 'Alívio de falta de ar em crises de asma.',
      contraIndicacao: 'Hipersensibilidade ao princípio ativo.',
      cuidados: 'Não exceder a dose recomendada.'
    },
    {
      id: 3,
      nome: 'Ozempic 1mg',
      principioAtivo: 'Semaglutida',
      concentracao: '1mg',
      forma: 'Injetável',
      laboratorio: 'Novo Nordisk',
      categoria: 'Antidiabético',
      validade: '12/2025',
      tarja: 'Vermelha',
      quantidade: 2,
      enderecoDoador: 'Rua Augusta, 500 - RS',
      foto: 'assets/medicamentos/ozempic.png',
      bula: 'bula_ozempic.pdf',
      status: 'aprovado',
      doador: 'Mariana Costa',
      dataDoacao: '28/03/2025',
      indicacao: 'Tratamento de diabetes mellitus tipo 2.',
      contraIndicacao: 'Histórico de carcinoma medular de tireoide.',
      cuidados: 'Aplicar uma vez por semana no mesmo dia.'
    },
    {
      id: 4,
      nome: 'Levotiroxina 50mcg',
      principioAtivo: 'Levotiroxina sódica',
      concentracao: '50mcg',
      forma: 'Comprimido',
      laboratorio: 'Sanofi',
      categoria: 'Hormônio tireoidiano',
      validade: '03/2026',
      tarja: 'Sem tarja',
      quantidade: 5,
      enderecoDoador: 'Rua Domingos de Morais, 2000 - RS',
      foto: 'assets/medicamentos/levotiroxina.png',
      bula: 'bula_levotiroxina.pdf',
      status: 'aprovado',
      doador: 'João Pereira',
      dataDoacao: '20/03/2025',
      indicacao: 'Hipotireoidismo.',
      contraIndicacao: 'Insuficiência adrenal não tratada.',
      cuidados: 'Tomar em jejum pela manhã.'
    }
  ];

  medicamentoEditando: MedicamentoDoado | null = null;
  showEditModal = false;
  fotoPreview: string = '';

  usuarios: Usuario[] = [
    {
      id: 1,
      nome: 'Ana Silva',
      email: 'ana.silva@email.com',
      telefone: '(11) 98765-4321',
      endereco: 'Rua das Flores, 123 - RS',
      dataCadastro: '15/03/2026',
      status: 'ativo',
      documentos: {
        identidade: '',
        cartaoSus: '123456789012345'
      }
    },
    {
      id: 2,
      nome: 'Carlos Souza',
      email: 'carlos.souza@email.com',
      telefone: '(11) 91234-5678',
      endereco: 'Av. Paulista, 1000 - RS',
      dataCadastro: '20/03/2025',
      status: 'ativo',
      documentos: {
        identidade: '',
        cartaoSus: '987654321098765'
      }
    },
    {
      id: 3,
      nome: 'Mariana Costa',
      email: 'mariana.costa@email.com',
      telefone: '(11) 97654-3210',
      endereco: 'Rua Augusta, 500 - RS',
      dataCadastro: '28/03/2025',
      status: 'bloqueado',
      documentos: {
        identidade: '',
        cartaoSus: '543210987654321'
      }
    }
  ];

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
    med.status = 'aprovado';
    this.mostrarMensagem(`Doação de ${med.nome} aprovada com sucesso!`);
  }

  recusarDoacao(med: MedicamentoDoado) {
    med.status = 'recusado';
    this.mostrarMensagem(`Doação de ${med.nome} recusada.`);
  }

  marcarConcluido(med: MedicamentoDoado) {
    med.status = 'concluido';
    this.mostrarMensagem(`Retirada de ${med.nome} confirmada.`);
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
    if (this.medicamentoEditando) {
      const index = this.medicamentos.findIndex(m => m.id === this.medicamentoEditando!.id);
      if (index !== -1) {
        this.medicamentos[index] = { ...this.medicamentoEditando };
      }
      this.showEditModal = false;
      this.medicamentoEditando = null;
      this.fotoPreview = '';
      this.mostrarMensagem('Informações atualizadas com sucesso!');
    }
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
    this.usuarioSelecionado = { ...usuario };
    this.showUsuarioModal = true;
  }

  bloquearUsuario(usuario: Usuario) {
    usuario.status = 'bloqueado';
    this.mostrarMensagem(`Usuário ${usuario.nome} bloqueado.`);
  }

  desbloquearUsuario(usuario: Usuario) {
    usuario.status = 'ativo';
    this.mostrarMensagem(`Usuário ${usuario.nome} desbloqueado.`);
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