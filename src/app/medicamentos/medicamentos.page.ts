import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardHeader, IonCardTitle,
  IonCardSubtitle, IonCardContent, IonButton, IonIcon,
  IonGrid, IonRow, IonCol, IonSearchbar
} from '@ionic/angular/standalone';
import { ToastController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { medkitOutline, arrowForwardOutline, searchOutline } from 'ionicons/icons';
import { DonationService } from '../services/donation.service';
import { DonationListItem } from '../models/donation.model';
import { getApiErrorMessage } from '../services/api-error';

export interface Medicamento {
  id: number;
  nome: string;
  principioAtivo: string;
  concentracao: string;
  forma: string;
  imagem: string;
}

@Component({
  selector: 'app-medicamentos',
  templateUrl: './medicamentos.page.html',
  styleUrls: ['./medicamentos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonSearchbar
  ]
})
export class MedicamentosPage implements OnInit {
  private router = inject(Router);
  private donationService = inject(DonationService);
  private toastController = inject(ToastController);

  // Shown when a donation has no photo stored in the database.
  private readonly placeholder = 'assets/medicamentos/placeholder.png';

  medicamentos: Medicamento[] = [];
  filteredMedicamentos: Medicamento[] = [];
  searchTerm: string = '';

  constructor() {
    addIcons({ medkitOutline, arrowForwardOutline, searchOutline });
  }

  ngOnInit() {
    this.carregar();
  }

  ionViewWillEnter() {
    // Refresh on each visit so newly approved medications appear.
    this.carregar();
  }

  private carregar() {
    this.donationService.list({ status: 'aprovado' }).subscribe({
      next: (rows) => {
        this.medicamentos = rows.map((r) => this.toMedicamento(r));
        this.aplicarFiltro();
      },
      error: (err) => this.mostrarToast(getApiErrorMessage(err, 'Erro ao carregar medicamentos.')),
    });
  }

  private toMedicamento(r: DonationListItem): Medicamento {
    return {
      id: r.id,
      nome: r.name,
      principioAtivo: r.activeIngredient,
      concentracao: r.concentration,
      forma: r.dosageForm,
      // Image comes straight from the database (data URI); fall back to a local
      // placeholder only when the donation has no photo.
      imagem: r.photo ?? this.placeholder,
    };
  }

  filterList(event: any) {
    this.searchTerm = event.target.value?.toLowerCase() || '';
    this.aplicarFiltro();
  }

  private aplicarFiltro() {
    const term = this.searchTerm;
    if (!term) {
      this.filteredMedicamentos = [...this.medicamentos];
    } else {
      this.filteredMedicamentos = this.medicamentos.filter((med) =>
        med.nome.toLowerCase().includes(term) ||
        med.principioAtivo.toLowerCase().includes(term)
      );
    }
  }

  solicitarMedicamento(medicamento: Medicamento) {
    this.router.navigate(['/tabs/detalhes-med', medicamento.id]);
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
