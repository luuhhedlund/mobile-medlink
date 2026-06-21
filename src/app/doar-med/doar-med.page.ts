import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonCard, IonCardContent, IonItem, IonLabel,
  IonInput, IonTextarea, IonButton, IonIcon, IonSelect, IonSelectOption,
  IonDatetime, IonAlert, IonCheckbox, IonGrid, IonRow, IonCol,
  IonText, ActionSheetController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, medkitOutline, alertCircleOutline,
  cameraOutline, checkmarkCircleOutline, businessOutline,
  timeOutline, warningOutline, locationOutline, imagesOutline
} from 'ionicons/icons';
import { Camera } from '@capacitor/camera';
import { DonationService } from '../services/donation.service';
import { CreateDonationPayload } from '../models/donation.model';
import { getApiErrorMessage } from '../services/api-error';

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
  private donationService = inject(DonationService);
  private actionSheetCtrl = inject(ActionSheetController);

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
  enviando = false;

  constructor() {
    addIcons({
      arrowBackOutline, medkitOutline, alertCircleOutline,
      cameraOutline, checkmarkCircleOutline, businessOutline,
      timeOutline, warningOutline, locationOutline, imagesOutline
    });
  }

  async tirarFoto() {
    const sheet = await this.actionSheetCtrl.create({
      header: 'Foto do medicamento',
      buttons: [
        { text: 'Tirar foto', icon: 'camera-outline', handler: () => this.capturarCamera() },
        { text: 'Escolher da galeria', icon: 'images-outline', handler: () => this.capturarGaleria() },
        { text: 'Cancelar', role: 'cancel' },
      ],
    });
    await sheet.present();
  }

  private async capturarCamera() {
    try {
      const result = await Camera.takePhoto({ quality: 85 });
      if (result.webPath) {
        this.doacao.fotoUrl = await this.webPathParaDataUrl(result.webPath);
        this.doacao.fotoMedicamento = 'medicamento.jpg';
      }
    } catch { /* cancelado */ }
  }

  private async capturarGaleria() {
    try {
      const result = await Camera.chooseFromGallery({ limit: 1 });
      const foto = result.results[0];
      if (foto?.webPath) {
        this.doacao.fotoUrl = await this.webPathParaDataUrl(foto.webPath);
        this.doacao.fotoMedicamento = 'medicamento.jpg';
      }
    } catch { /* cancelado */ }
  }

  private webPathParaDataUrl(webPath: string): Promise<string> {
    return fetch(webPath)
      .then(r => r.blob())
      .then(blob => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      }));
  }

  async enviarDoacao() {
    if (!this.doacao.nomeMedicamento || !this.doacao.principioAtivo ||
        !this.doacao.quantidade || !this.doacao.validade ||
        !this.doacao.enderecoDoador || !this.doacao.fotoMedicamento) {
      this.mostrarAlerta('Por favor, preencha todos os campos obrigatórios (*).');
      return;
    }
    if (!this.doacao.categoria || !this.doacao.tarja) {
      this.mostrarAlerta('Selecione a categoria e a tarja do medicamento.');
      return;
    }

    const dataValidade = new Date(this.doacao.validade);
    if (dataValidade <= new Date()) {
      this.mostrarAlerta('Medicamento fora da validade. Não é permitido doar medicamentos vencidos.');
      return;
    }

    if (!this.doacao.lacrado || !this.doacao.embalagemOriginal) {
      this.mostrarAlerta('O medicamento deve estar lacrado e na embalagem original para ser aceito.');
      return;
    }

    const photoType = /^data:([^;]+);/.exec(this.doacao.fotoUrl)?.[1] ?? 'image/jpeg';

    const payload: CreateDonationPayload = {
      name: this.doacao.nomeMedicamento,
      activeIngredient: this.doacao.principioAtivo,
      concentration: this.doacao.concentracao || 'Não informado',
      dosageForm: this.doacao.formaFarmaceutica || 'Não informado',
      laboratory: this.doacao.laboratorio || 'Não informado',
      category: this.doacao.categoria,
      tarja: this.doacao.tarja,
      quantity: Number(this.doacao.quantidade),
      lote: this.doacao.lote || undefined,
      expirationDate: this.doacao.validade.slice(0, 10),
      description: this.doacao.descricao || undefined,
      donorAddress: this.doacao.enderecoDoador,
      sealed: true,
      originalPackaging: true,
      requiresPrescription: this.doacao.tarja !== 'Sem tarja',
      photoBase64: this.doacao.fotoUrl,
      photoName: this.doacao.fotoMedicamento,
      photoType,
    };

    this.enviando = true;
    this.donationService.create(payload).subscribe({
      next: () => {
        this.enviando = false;
        this.mostrarAlerta('Doação cadastrada com sucesso! Agradecemos sua contribuição. Ela passará por triagem antes de ficar disponível.');
        this.resetForm();
      },
      error: (err) => {
        this.enviando = false;
        this.mostrarAlerta(getApiErrorMessage(err, 'Não foi possível cadastrar a doação.'));
      },
    });
  }

  private mostrarAlerta(message: string) {
    this.alertMessage = message;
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
