import { Component, OnInit, inject } from '@angular/core';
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
  starOutline, navigateOutline, addOutline, locateOutline
} from 'ionicons/icons';
import { Geolocation } from '@capacitor/geolocation';
import { PartnerService } from '../services/partner.service';
import { PartnerRow, CreatePartnerPayload } from '../models/partner.model';
import { getApiErrorMessage } from '../services/api-error';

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
  distancia: number | null; // km, null quando coordenadas indisponíveis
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
export class ParceiroPage implements OnInit {
  private router = inject(Router);
  private partnerService = inject(PartnerService);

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
  enviando = false;

  farmacias: Farmacia[] = [];
  localizando = false;

  private userLat: number | null = null;
  private userLng: number | null = null;
  private rawPartners: PartnerRow[] = [];

  constructor() {
    addIcons({
      arrowBackOutline, businessOutline, personOutline, mailOutline,
      callOutline, locationOutline, timeOutline, checkmarkCircleOutline,
      starOutline, navigateOutline, addOutline, locateOutline
    });
  }

  ngOnInit() {
    this.carregarFarmacias();
    this.obterLocalizacao();
  }

  ionViewWillEnter() {
    this.carregarFarmacias();
  }

  private carregarFarmacias() {
    this.partnerService.list().subscribe({
      next: (rows) => {
        this.rawPartners = rows;
        this.atualizarFarmacias();
      },
      error: () => {},
    });
  }

  private atualizarFarmacias() {
    this.farmacias = this.rawPartners
      .map((p) => this.toFarmacia(p))
      .sort((a, b) => {
        if (a.distancia === null && b.distancia === null) return 0;
        if (a.distancia === null) return 1;
        if (b.distancia === null) return -1;
        return a.distancia - b.distancia;
      });
  }

  private toFarmacia(p: PartnerRow): Farmacia {
    const lat = p.latitude ? Number(p.latitude) : 0;
    const lng = p.longitude ? Number(p.longitude) : 0;
    const distancia =
      this.userLat !== null && this.userLng !== null && (lat !== 0 || lng !== 0)
        ? this.calcularDistanciaKm(this.userLat, this.userLng, lat, lng)
        : null;
    return {
      id: p.id,
      nome: p.trade_name,
      endereco: `${p.address}, ${p.number}`,
      bairro: p.neighborhood,
      cidade: `${p.city} - ${p.state}`,
      telefone: p.phone,
      horario: p.business_hours,
      latitude: lat,
      longitude: lng,
      distancia,
    };
  }

  async obterLocalizacao() {
    this.localizando = true;
    try {
      const pos = await Geolocation.getCurrentPosition({ timeout: 10000 });
      this.userLat = pos.coords.latitude;
      this.userLng = pos.coords.longitude;
      this.atualizarFarmacias();
    } catch {
      // permissão negada ou indisponível — exibe lista sem distâncias
    } finally {
      this.localizando = false;
    }
  }

  private calcularDistanciaKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  enviarCadastro() {
    const p = this.parceiro;
    if (!p.nomeFantasia || !p.razaoSocial || !p.cnpj || !p.responsavel ||
        !p.email || !p.telefone || !p.celular || !p.cep || !p.endereco ||
        !p.numero || !p.bairro || !p.cidade || !p.horarioFuncionamento) {
      this.alertMessage = 'Por favor, preencha todos os campos obrigatórios.';
      this.showAlert = true;
      return;
    }
    if (p.estado.trim().length !== 2) {
      this.alertMessage = 'Informe a UF com 2 letras (ex.: RS).';
      this.showAlert = true;
      return;
    }

    const payload: CreatePartnerPayload = {
      tradeName: p.nomeFantasia,
      legalName: p.razaoSocial,
      cnpj: p.cnpj,
      responsible: p.responsavel,
      email: p.email,
      phone: p.telefone,
      mobile: p.celular,
      cep: p.cep,
      address: p.endereco,
      number: p.numero,
      complement: p.complemento || undefined,
      neighborhood: p.bairro,
      city: p.cidade,
      state: p.estado.trim().toUpperCase(),
      businessHours: p.horarioFuncionamento,
      notes: p.observacoes || undefined,
    };

    this.enviando = true;
    this.partnerService.create(payload).subscribe({
      next: () => {
        this.enviando = false;
        this.alertMessage = 'Cadastro enviado com sucesso! Entraremos em contato em breve.';
        this.showAlert = true;
        setTimeout(() => this.router.navigate(['/tabs/home']), 2000);
      },
      error: (err) => {
        this.enviando = false;
        this.alertMessage = getApiErrorMessage(err, 'Não foi possível enviar o cadastro.');
        this.showAlert = true;
      },
    });
  }

  abrirMapa(lat: number, lng: number) {
    const destino = `${lat},${lng}`;
    const url = this.userLat !== null && this.userLng !== null
      ? `https://www.google.com/maps/dir/?api=1&origin=${this.userLat},${this.userLng}&destination=${destino}`
      : `https://www.google.com/maps/search/?api=1&query=${destino}`;
    window.open(url, '_blank');
  }

  ligar(telefone: string) {
    window.location.href = `tel:${telefone}`;
  }
}
