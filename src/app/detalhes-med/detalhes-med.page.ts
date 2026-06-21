import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import {
  IonContent, IonCard, IonCardContent, IonButton, IonIcon,
  IonGrid, IonRow, IonCol, IonChip, IonAlert
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, medkitOutline, calendarOutline, flaskOutline,
  warningOutline, checkmarkCircleOutline, businessOutline,
  documentTextOutline, shareSocialOutline, downloadOutline,
  locationOutline, cardOutline, homeOutline, timeOutline,
  helpCircleOutline
} from 'ionicons/icons';
import { DonationService } from '../services/donation.service';
import { RequestService } from '../services/request.service';
import { PublicDonation } from '../models/donation.model';
import { getApiErrorMessage } from '../services/api-error';

interface DetalhesMedicamento {
  id: string;
  nome: string;
  principioAtivo: string;
  concentracao: string;
  forma: string;
  laboratorio: string;
  indicacao: string;
  contraIndicacao: string;
  cuidados: string;
  imagem: string;
  categoria: string;
  receita: boolean;
  validade: string;
  tarja: string;
  ondeRetirar: string;
}

@Component({
  selector: 'app-detalhes-med',
  templateUrl: './detalhes-med.page.html',
  styleUrls: ['./detalhes-med.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonCard,
    IonCardContent,
    IonButton,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonChip,
    IonAlert
  ]
})
export class DetalhesMedPage implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);
  private donationService = inject(DonationService);
  private requestService = inject(RequestService);

  medicamentoId = 0;
  detalhes: DetalhesMedicamento | null = null;
  showAlert = false;
  alertMessage = '';
  enviando = false;

  ngOnInit() {
    this.medicamentoId = Number(this.route.snapshot.paramMap.get('id')) || 0;
    this.carregarDetalhes();
  }

  carregarDetalhes() {
    if (!this.medicamentoId) {
      this.location.back();
      return;
    }
    this.donationService.getById(this.medicamentoId).subscribe({
      next: (d) => (this.detalhes = this.toDetalhes(d)),
      error: (err) => {
        this.alertMessage = getApiErrorMessage(err, 'Medicamento não encontrado.');
        this.showAlert = true;
      },
    });
  }

  private toDetalhes(d: PublicDonation): DetalhesMedicamento {
    return {
      id: String(d.id),
      nome: d.name,
      principioAtivo: d.activeIngredient,
      concentracao: d.concentration,
      forma: d.dosageForm,
      laboratorio: d.laboratory,
      indicacao: d.indication ?? 'Não informado.',
      contraIndicacao: d.contraindication ?? 'Não informado.',
      cuidados: d.careNotes ?? 'Siga a orientação médica.',
      imagem: d.photo ?? 'assets/medicamentos/placeholder.png',
      categoria: d.category,
      receita: d.requiresPrescription,
      validade: this.formatarValidade(d.expirationDate),
      tarja: d.tarja,
      ondeRetirar: d.pickupPointAddress ?? 'Consulte o ponto de retirada após a solicitação.',
    };
  }

  // 'YYYY-MM-DD' -> 'MM/YYYY'
  private formatarValidade(date: string): string {
    const parts = (date ?? '').split('-');
    return parts.length >= 2 ? `${parts[1]}/${parts[0]}` : date;
  }

  solicitar() {
    if (this.enviando || !this.medicamentoId) return;
    this.enviando = true;
    this.requestService.create(this.medicamentoId).subscribe({
      next: () => {
        this.enviando = false;
        this.alertMessage = `Solicitação de ${this.detalhes?.nome} enviada com sucesso! Acompanhe pelo seu perfil.`;
        this.showAlert = true;
      },
      error: (err) => {
        this.enviando = false;
        this.alertMessage = getApiErrorMessage(err, 'Não foi possível enviar a solicitação.');
        this.showAlert = true;
      },
    });
  }

  baixarBula() {
    window.open(`https://medlink.com.br/bulas/${this.medicamentoId}.pdf`, '_blank');
    this.alertMessage = `Download da bula de ${this.detalhes?.nome} iniciado.`;
    this.showAlert = true;
  }

  compartilhar() {
    if (navigator.share) {
      navigator.share({
        title: `MedLink - ${this.detalhes?.nome}`,
        text: `Estou compartilhando informações sobre o medicamento ${this.detalhes?.nome}.`,
        url: window.location.href,
      });
    } else {
      this.alertMessage = `Compartilhe este medicamento: ${this.detalhes?.nome}`;
      this.showAlert = true;
    }
  }

  voltar() {
    this.location.back();
  }

  constructor() {
    addIcons({
      arrowBackOutline, medkitOutline, calendarOutline, flaskOutline,
      warningOutline, checkmarkCircleOutline, businessOutline,
      documentTextOutline, shareSocialOutline, downloadOutline,
      locationOutline, cardOutline, homeOutline, timeOutline, helpCircleOutline
    });
  }
}
