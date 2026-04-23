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

  medicamentoId: string = '';
  detalhes: DetalhesMedicamento | null = null;
  showAlert = false;
  alertMessage = '';

  private medicamentosData: Record<string, DetalhesMedicamento> = {
    alenia: {
      id: 'alenia', nome: 'Alenia', principioAtivo: 'Fumarato de formoterol di-hidrato + budesonida', concentracao: '12 mg/400 mg',
      forma: 'Cápsula + Inalador', laboratorio: 'Biosintética', indicacao: 'Asma brônquica e Doença Pulmonar Obstrutiva Crônica (DPOC).',
      contraIndicacao: 'Contraindicado para alérgicos à budesonida, formoterol ou lactose, em casos de tuberculose pulmonar ativa e para crianças menores de 4 a 6 anos (conforme a bula).',
      cuidados: 'Enxágue a boca ou escove os dentes após cada uso para evitar sapinho e rouquidão. Guarde em temperatura ambiente, longe da umidade. Limpe o inalador com algodão seco (sem lavar) e utilize por até 3 meses.',
      imagem: 'assets/medicamentos/alenia.webp',
      categoria: 'Antiasmática',
      receita: true,
      validade: '05/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Solidária Centro - Rua Lírios, 1000, Bairro Bela Vista, São Leopoldo - RS, CEP 99999-000'
    },
    amoxilina: {
      id: 'amoxilina', nome: 'Amoxicilina', principioAtivo: 'Amoxicilina', concentracao: '500 mg',
      forma: 'Cápsula', laboratorio: 'TEUTO', indicacao: 'Infecções bacterianas diversas.',
      contraIndicacao: 'Alergia a penicilinas ou a qualquer componente da fórmula.',
      cuidados: 'Completar todo o tratamento mesmo se os sintomas desaparecerem.',
      imagem: 'assets/medicamentos/Amoxilina.jpg',
      categoria: 'Antibiótico',
      receita: true,
      validade: '03/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Municipal Ivoti - Av. Presidente Lucena, 2000, Bairro Centro, Ivoti - RS, CEP 93900-000'
    },
    artroflan: {
      id: 'artroflan', nome: 'Artroflan', principioAtivo: 'Harpagophytum procumbens', concentracao: '150 mg',
      forma: 'Comprimidos', laboratorio: 'Mantecorp Farmasa', indicacao: 'Alívio de dores musculares, inflamações, contusões e dores articulares.',
      contraIndicacao: 'Alergia ao diclofenaco ou a outros anti-inflamatórios não esteroides (AINEs).',
      cuidados: 'Uso externo. Não aplicar sobre feridas ou pele irritada. Evitar exposição ao sol no local aplicado.',
      imagem: 'assets/medicamentos/artroflan.webp',
      categoria: 'Anti-inflamatório',
      receita: false,
      validade: '10/2027',
      tarja: 'Sem tarja',
      ondeRetirar: 'Farmácia Esperança - Rua Augusta, 1500, Bairro Consolação, Estância Velha - RS, CEP 93990-000'
    },
    busonid: {
      id: 'busonid', nome: 'Busonid', principioAtivo: 'Budesonida', concentracao: '100 mg',
      forma: 'Spray', laboratorio: 'Biosintética', indicacao: 'Tratamento de rinite alérgica e não alérgica.',
      contraIndicacao: 'Hipersensibilidade à budesonida ou a qualquer componente da fórmula.',
      cuidados: 'Usar conforme orientação médica. Evitar contato com os olhos. Limpar o aplicador regularmente.',
      imagem: 'assets/medicamentos/busonid.webp',
      categoria: 'Corticoide nasal',
      receita: true,
      validade: '05/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Drogaria Saúde em Ação - Av. Interlagos, 4000, Bairro Interlagos, Novo Hamburgo - RS, CEP 98959-000'
    },
    clopidogrel: {
      id: 'clopidogrel', nome: 'Clopidogrel', principioAtivo: 'Bissulfato de clopidogrel', concentracao: '75 mg',
      forma: 'Comprimido', laboratorio: 'Sandoz', indicacao: 'Prevenção de eventos trombóticos (infarto, AVC).',
      contraIndicacao: 'Sangramento ativo, hipersensibilidade.',
      cuidados: 'Aumenta risco de sangramento. Usar com orientação médica.',
      imagem: 'assets/medicamentos/clopidogrel.webp',
      categoria: 'Antiplaquetário',
      receita: true,
      validade: '12/2026',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Solidária Centro - Rua Lírios, 1000, Bairro Bela Vista, São Leopoldo - RS, CEP 99999-000'
    },
    colidis: {
      id: 'colidis', nome: 'Colidis', principioAtivo: 'Limosilactobacillus reuteri', concentracao: '5 ml',
      forma: 'Gotas', laboratorio: 'Aché', indicacao: 'Equilíbrio da flora intestinal, cólicas e diarreia.',
      contraIndicacao: 'Hipersensibilidade aos componentes.',
      cuidados: 'Armazenar conforme orientação. Uso pediátrico comum.',
      imagem: 'assets/medicamentos/colidis.webp',
      categoria: 'Probiótico',
      receita: false,
      validade: '04/2027',
      tarja: 'Sem tarja',
      ondeRetirar: 'Farmácia Municipal Ivoti - Av. Presidente Lucena, 2000, Bairro Centro, Ivoti - RS, CEP 93900-000'
    },
    dozemast: {
      id: 'dozemast', nome: 'Dozemast', principioAtivo: 'Mecobalamina', concentracao: '1000 mcg',
      forma: 'Comprimidos Sublinguais', laboratorio: 'Marjan', indicacao: 'Deficiência de vitamina B12 e neuropatias.',
      contraIndicacao: 'Hipersensibilidade.',
      cuidados: 'Uso conforme orientação médica.',
      imagem: 'assets/medicamentos/dozemast.jpg',
      categoria: 'Vitamina',
      receita: false,
      validade: '11/2027',
      tarja: 'Sem tarja',
      ondeRetirar: 'Farmácia Esperança - Rua Augusta, 1500, Bairro Consolação, Estância Velha - RS, CEP 93990-000'
    },
    forxiga: {
      id: 'forxiga', nome: 'Forxiga', principioAtivo: 'Dapagliflozina', concentracao: '10 mg',
      forma: 'Comprimido', laboratorio: 'AstraZeneca', indicacao: 'Tratamento do diabetes tipo 2 e insuficiência cardíaca.',
      contraIndicacao: 'Insuficiência renal grave, hipersensibilidade.',
      cuidados: 'Pode causar infecções urinárias. Manter hidratação.',
      imagem: 'assets/medicamentos/forxiga.webp',
      categoria: 'Antidiabético',
      receita: true,
      validade: '04/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Drogaria Saúde em Ação - Av. Interlagos, 4000, Bairro Interlagos, Novo Hamburgo - RS, CEP 98959-000'
    },
    jardiance: {
      id: 'jardiance', nome: 'Jardiance Duo', principioAtivo: 'Empagliflozina + Cloridrato de Metformina', concentracao: '12,5 mg/850mg',
      forma: 'Comprimido', laboratorio: 'Boehringer Ingelheim', indicacao: 'Controle do diabetes tipo 2.',
      contraIndicacao: 'Insuficiência renal grave, acidose metabólica.',
      cuidados: 'Monitorar função renal e glicemia.',
      imagem: 'assets/medicamentos/jardiance.jpg',
      categoria: 'Antidiabético',
      receita: true,
      validade: '10/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Solidária Centro - Rua Lírios, 1000, Bairro Bela Vista, São Leopoldo - RS, CEP 99999-000'
    },
    lamitor: {
      id: 'lamitor', nome: 'Lamitor CD', principioAtivo: 'Lamotrigina', concentracao: '100 mg',
      forma: 'Comprimido', laboratorio: 'Torrent Pharma', indicacao: 'Epilepsia e transtorno bipolar.',
      contraIndicacao: 'Hipersensibilidade.',
      cuidados: 'Introdução gradual para evitar reações cutâneas.',
      imagem: 'assets/medicamentos/lamitor-cd.webp',
      categoria: 'Anticonvulsivante',
      receita: true,
      validade: '01/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Municipal Ivoti - Av. Presidente Lucena, 2000, Bairro Centro, Ivoti - RS, CEP 93900-000'
    },
    levotiroxina: {
      id: 'levotiroxina', nome: 'Levotiroxina', principioAtivo: 'Levotiroxina sódica', concentracao: '75 mcg',
      forma: 'Comprimido', laboratorio: 'Merck', indicacao: 'Hipotireoidismo.',
      contraIndicacao: 'Tireotoxicose não tratada.',
      cuidados: 'Tomar em jejum. Evitar interação com alimentos.',
      imagem: 'assets/medicamentos/levotiroxina.webp',
      categoria: 'Hormônio',
      receita: true,
      validade: '02/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Esperança - Rua Augusta, 1500, Bairro Consolação, Estância Velha - RS, CEP 93990-000'
    },
    mirtazapina: {
      id: 'mirtazapina', nome: 'Mirtazapina', principioAtivo: 'Mirtazapina', concentracao: '30 mg',
      forma: 'Comprimido', laboratorio: 'Novartis', indicacao: 'Depressão.',
      contraIndicacao: 'Uso com IMAO.',
      cuidados: 'Pode causar sonolência e aumento de apetite.',
      imagem: 'assets/medicamentos/mirtazapina.webp',
      categoria: 'Antidepressivo',
      receita: true,
      validade: '04/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Drogaria Saúde em Ação - Av. Interlagos, 4000, Bairro Interlagos, Novo Hamburgo - RS, CEP 98959-000'
    },
    oxalato: {
      id: 'oxalato', nome: 'Oxalato', principioAtivo: 'Oxalato de escitalopram', concentracao: '10 mg',
      forma: 'Comprimido', laboratorio: 'Ranbaxy', indicacao: 'Depressão e ansiedade.',
      contraIndicacao: 'Uso com IMAO.',
      cuidados: 'Pode causar náuseas e insônia.',
      imagem: 'assets/medicamentos/oxalato.jpg',
      categoria: 'Antidepressivo',
      receita: true,
      validade: '09/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Solidária Centro - Rua Lírios, 1000, Bairro Bela Vista, São Leopoldo - RS, CEP 99999-000'
    },
    ozempic: {
      id: 'ozempic', nome: 'Ozempic', principioAtivo: 'Semaglutida', concentracao: '1,34 mg/ml',
      forma: 'Solução injetável', laboratorio: 'Novo Nordisk', indicacao: 'Diabetes tipo 2.',
      contraIndicacao: 'Hipersensibilidade.',
      cuidados: 'Aplicação semanal. Monitorar glicemia.',
      imagem: 'assets/medicamentos/ozempic.webp',
      categoria: 'Antidiabético',
      receita: true,
      validade: '02/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Municipal Ivoti - Av. Presidente Lucena, 2000, Bairro Centro, Ivoti - RS, CEP 93900-000'
    },
    prolia: {
      id: 'prolia', nome: 'Prolia', principioAtivo: 'Denosumab', concentracao: '60 mg/ml',
      forma: 'Solução injetável', laboratorio: 'Amgen', indicacao: 'Tratamento da osteoporose.',
      contraIndicacao: 'Hipocalcemia.',
      cuidados: 'Uso sob supervisão médica. Monitorar cálcio.',
      imagem: 'assets/medicamentos/prolia.webp',
      categoria: 'Osteoporose',
      receita: true,
      validade: '05/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Esperança - Rua Augusta, 1500, Bairro Consolação, Estância Velha - RS, CEP 93990-000'
    },
    prozac: {
      id: 'prozac', nome: 'Prozac', principioAtivo: 'Fluoxetina', concentracao: '20 mg',
      forma: 'Cápsula', laboratorio: 'Eli Lilly', indicacao: 'Tratamento de depressão, transtorno obsessivo-compulsivo (TOC), bulimia nervosa e transtorno do pânico.',
      contraIndicacao: 'Hipersensibilidade à fluoxetina. Uso concomitante com inibidores da monoaminoxidase (IMAO).',
      cuidados: 'Não interromper abruptamente. Pode levar algumas semanas para efeito completo. Monitorar alterações de humor.',
      imagem: 'assets/medicamentos/prozac.jpg',
      categoria: 'Antidepressivo',
      receita: true,
      validade: '06/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Drogaria Saúde em Ação - Av. Interlagos, 4000, Bairro Interlagos, Novo Hamburgo - RS, CEP 98959-000'
    },
    salbutamol: {
      id: 'salbutamol', nome: 'Salbutamol', principioAtivo: 'Sulfato de salbutamol', concentracao: '0,4 mg/ml',
      forma: 'Xarope', laboratorio: 'Geolab', indicacao: 'Alívio e prevenção de broncoespasmo em asma e outras doenças respiratórias.',
      contraIndicacao: 'Hipersensibilidade ao salbutamol ou a qualquer componente da fórmula.',
      cuidados: 'Usar conforme orientação médica. Pode causar tremores e aumento da frequência cardíaca.',
      imagem: 'assets/medicamentos/salbutamol.webp',
      categoria: 'Broncodilatador',
      receita: true,
      validade: '03/2027',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Solidária Centro - Rua Lírios, 1000, Bairro Bela Vista, São Leopoldo - RS, CEP 99999-000'
    },
    seretide: {
      id: 'seretide', nome: 'Seretide', principioAtivo: 'Salmeterol + Fluticasona', concentracao: '25/250 mcg',
      forma: 'Spray', laboratorio: 'GSK', indicacao: 'Tratamento de asma e doença pulmonar obstrutiva crônica (DPOC).',
      contraIndicacao: 'Hipersensibilidade aos componentes da fórmula.',
      cuidados: 'Uso contínuo conforme prescrição. Enxaguar a boca após inalação para evitar candidíase.',
      imagem: 'assets/medicamentos/seretide.webp',
      categoria: 'Broncodilatador + Corticoide',
      receita: true,
      validade: '11/2026',
      tarja: 'Vermelha',
      ondeRetirar: 'Farmácia Municipal Ivoti - Av. Presidente Lucena, 2000, Bairro Centro, Ivoti - RS, CEP 93900-000'
    },
    systane: {
      id: 'systane', nome: 'Systane', principioAtivo: 'Propilenoglicol', concentracao: '10 ml',
      forma: 'Colírio', laboratorio: 'Alcon', indicacao: 'Alívio temporário da secura e irritação ocular (olho seco).',
      contraIndicacao: 'Hipersensibilidade a qualquer componente da fórmula.',
      cuidados: 'Evitar contato da ponta do frasco com os olhos. Não usar se a solução estiver turva. Descartar após aberto conforme orientação.',
      imagem: 'assets/medicamentos/systane-colirio.webp',
      categoria: 'Lubrificante ocular',
      receita: false,
      validade: '02/2027',
      tarja: 'Sem tarja',
      ondeRetirar: 'Farmácia Esperança - Rua Augusta, 1500, Bairro Consolação, Estância Velha - RS, CEP 93990-000'
    },
    torval: {
      id: 'torval', nome: 'Torval', principioAtivo: 'Valproato de sódio + ácido valproico', concentracao: '300 mg',
      forma: 'Comprimido', laboratorio: 'Torrent Pharma', indicacao: 'Tratamento de epilepsia e transtorno bipolar (episódios de mania).',
      contraIndicacao: 'Doença hepática, distúrbios do ciclo da ureia, hipersensibilidade aos componentes.',
      cuidados: 'Não interromper o uso sem orientação médica. Monitorar função hepática. Evitar uso na gravidez.',
      imagem: 'assets/medicamentos/torval.webp',
      categoria: 'Anticonvulsivante',
      receita: true,
      validade: '01/2028',
      tarja: 'Vermelha',
      ondeRetirar: 'Drogaria Saúde em Ação - Av. Interlagos, 4000, Bairro Interlagos, Novo Hamburgo - RS, CEP 98959-000'
    },

  };

  ngOnInit() {
    this.medicamentoId = this.route.snapshot.paramMap.get('id') || '';
    this.carregarDetalhes();
  }

  carregarDetalhes() {
    if (this.medicamentosData[this.medicamentoId]) {
      this.detalhes = this.medicamentosData[this.medicamentoId];
    } else {
      this.detalhes = {
        id: this.medicamentoId,
        nome: this.capitalizar(this.medicamentoId),
        principioAtivo: this.capitalizar(this.medicamentoId),
        concentracao: 'Diversas',
        forma: 'Comprimido',
        laboratorio: 'Laboratório Genérico',
        indicacao: 'Consulte seu médico para mais informações.',
        contraIndicacao: 'Não utilize sem prescrição médica.',
        cuidados: 'Siga orientação médica.',
        imagem: `assets/medicamentos/${this.medicamentoId}.png`,
        categoria: 'Geral',
        receita: false,
        validade: '12/2025',
        tarja: 'Sem tarja',
        ondeRetirar: 'Consulte o ponto de retirada após a solicitação.'
      };
    }
  }

  capitalizar(str: string): string {
    return str.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  solicitar() {
    this.alertMessage = `Solicitação de ${this.detalhes?.nome} enviada com sucesso! Entraremos em contato em breve.`;
    this.showAlert = true;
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