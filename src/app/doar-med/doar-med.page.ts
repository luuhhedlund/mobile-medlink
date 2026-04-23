import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonCard, IonCardContent, IonItem, IonLabel,
  IonInput, IonTextarea, IonButton, IonIcon, IonSelect, IonSelectOption,
  IonDatetime, IonAlert, IonCheckbox, IonGrid, IonRow, IonCol,
  IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  arrowBackOutline, medkitOutline, alertCircleOutline, 
  cameraOutline, checkmarkCircleOutline, businessOutline,
  timeOutline, warningOutline, locationOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-doar-med',
  templateUrl: './doar-med.page.html',
  styleUrls: ['./doar-med.page.scss'],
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
    IonTextarea, 
    IonButton, 
    IonIcon, 
    IonSelect, 
    IonSelectOption,
    IonDatetime, 
    IonAlert, 
    IonCheckbox, 
    IonGrid, 
    IonRow, 
    IonCol,
    IonText
  ]
})
export class DoarMedPage {
  doacao = {
    nomeMedicamento: '',
    principioAtivo: '',
    concentracao: '',
    formaFarmaceutica: '',
    laboratorio: '',
    categoria: '',
    validade: '',
    tarja: '',
    descricao: '',
    quantidade: null as number | null,
    lote: '',
    enderecoDoador: '',
    lacrado: false,
    embalagemOriginal: false,
    fotoMedicamento: '' as string, 
    fotoUrl: '' as string 
  };

  categorias = [
    'Analgésico', 'Antibiótico', 'Anti-inflamatório', 'Antialérgico',
    'Antidepressivo', 'Antidiabético', 'Antihipertensivo', 'Ansiolítico',
    'Corticosteroide', 'Relaxante muscular', 'Suplemento', 'Vitamínico', 'Outro'
  ];

  tarjas = [
    'Vermelha (com retenção de receita)',
    'Vermelha (sem retenção)',
    'Preta',
    'Amarela',
    'Sem tarja'
  ];

  minDate = new Date().toISOString();

  showAlert = false;
  alertMessage = '';

  constructor() {
    addIcons({ 
      arrowBackOutline, medkitOutline, alertCircleOutline, 
      cameraOutline, checkmarkCircleOutline, businessOutline,
      timeOutline, warningOutline, locationOutline
    });
  }

  uploadFoto(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.doacao.fotoMedicamento = file.name;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.doacao.fotoUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  async enviarDoacao() {
    if (!this.doacao.nomeMedicamento || !this.doacao.principioAtivo || 
        !this.doacao.quantidade || !this.doacao.validade ||
        !this.doacao.enderecoDoador || !this.doacao.fotoMedicamento) {
      this.alertMessage = 'Por favor, preencha todos os campos obrigatórios (*).';
      this.showAlert = true;
      return;
    }

    const dataAtual = new Date();
    const dataValidade = new Date(this.doacao.validade);
    if (dataValidade <= dataAtual) {
      this.alertMessage = 'Medicamento fora da validade. Não é permitido doar medicamentos vencidos.';
      this.showAlert = true;
      return;
    }

    if (!this.doacao.lacrado || !this.doacao.embalagemOriginal) {
      this.alertMessage = 'O medicamento deve estar lacrado e na embalagem original para ser aceito.';
      this.showAlert = true;
      return;
    }

    console.log('Doação cadastrada:', this.doacao);
    this.alertMessage = 'Doação cadastrada com sucesso! Agradecemos sua contribuição.';
    this.showAlert = true;
  }

  resetForm() {
    this.doacao = {
      nomeMedicamento: '',
      principioAtivo: '',
      concentracao: '',
      formaFarmaceutica: '',
      laboratorio: '',
      categoria: '',
      validade: '',
      tarja: '',
      descricao: '',
      quantidade: null,
      lote: '',
      enderecoDoador: '',
      lacrado: false,
      embalagemOriginal: false,
      fotoMedicamento: '',
      fotoUrl: ''
    };
  }

  abrirInputFoto() {
    const input = document.getElementById('fotoInput') as HTMLInputElement;
    input?.click();
  }
}