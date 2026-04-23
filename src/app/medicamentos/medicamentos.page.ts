import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardHeader, IonCardTitle, 
  IonCardSubtitle, IonCardContent, IonButton, IonIcon, 
  IonGrid, IonRow, IonCol, IonSearchbar
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { medkitOutline, arrowForwardOutline, searchOutline } from 'ionicons/icons';

export interface Medicamento {
  id: string;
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
export class MedicamentosPage {
  private router = inject(Router);

  medicamentos: Medicamento[] = [
    { id: 'amoxilina', nome: 'Amoxicilina', principioAtivo: 'Amoxicilina', concentracao: '500 mg', forma: 'Cápsula', imagem: 'assets/medicamentos/Amoxilina.jpg' },
    { id: 'busonid', nome: 'Busonid', principioAtivo: 'Budesonida', concentracao: '100 mg', forma: 'Spray', imagem: 'assets/medicamentos/busonid.webp' },
    { id: 'artroflan', nome: 'Artroflan', principioAtivo: 'Harpagophytum procumbens', concentracao: '150 mg', forma: 'Comprimidos', imagem: 'assets/medicamentos/artroflan.webp' },
    { id: 'alenia', nome: 'Alenia', principioAtivo: 'Fumarato de formoterol di-hidrato + budesonida', concentracao: '12 mg/400 mg', forma: 'Cápsula', imagem: 'assets/medicamentos/alenia.webp' },
    { id: 'clopidogrel', nome: 'Clopidogrel', principioAtivo: 'Bissulfato de clopidogrel', concentracao: '75 mg', forma: 'Comprimido', imagem: 'assets/medicamentos/clopidogrel.webp' },
    { id: 'colidis', nome: 'Colidis', principioAtivo: 'Limosilactobacillus reuteri', concentracao: '5 ml', forma: 'Gotas', imagem: 'assets/medicamentos/colidis.webp' },
    { id: 'jardiance', nome: 'Jardiance Duo', principioAtivo: 'Empagliflozina + Cloridrato de Metformina', concentracao: '12,5 mg/850mg', forma: 'Comprimido', imagem: 'assets/medicamentos/jardiance.jpg' },
    { id: 'dozemast', nome: 'Dozemast', principioAtivo: 'Mecobalamina', concentracao: '1000 mcg', forma: 'Comprimidos Sublinguais', imagem: 'assets/medicamentos/dozemast.jpg' },
    { id: 'forxiga', nome: 'Forxiga', principioAtivo: 'Dapagliflozina', concentracao: '10 mg', forma: 'Comprimido', imagem: 'assets/medicamentos/forxiga.webp' },
    { id: 'lamitor', nome: 'Lamitor CD', principioAtivo: 'Lamotrigina', concentracao: '100 mg', forma: 'Comprimido', imagem: 'assets/medicamentos/lamitor-cd.webp' },
    { id: 'levotiroxina', nome: 'Levotiroxina', principioAtivo: 'Levotiroxina sódica', concentracao: '75 mcg', forma: 'Comprimido', imagem: 'assets/medicamentos/levotiroxina.webp' },
    { id: 'mirtazapina', nome: 'Mirtazapina', principioAtivo: 'Mirtazapina', concentracao: '30 mg', forma: 'Comprimido', imagem: 'assets/medicamentos/mirtazapina.webp' },
    { id: 'oxalato', nome: 'Oxalato', principioAtivo: 'Oxalato de escitalopram', concentracao: '10 mg', forma: 'Comprimido', imagem: 'assets/medicamentos/oxalato.jpg' },
    { id: 'ozempic', nome: 'Ozempic', principioAtivo: 'Semaglutida', concentracao: '1,34 mg/ml', forma: 'Solução injetável', imagem: 'assets/medicamentos/ozempic.webp' },
    { id: 'prolia', nome: 'Prolia', principioAtivo: 'Denosumab', concentracao: '60 mg/ml', forma: 'Solução injetável', imagem: 'assets/medicamentos/prolia.webp' },
    { id: 'prozac', nome: 'Prozac', principioAtivo: 'Fluoxetina', concentracao: '20 mg', forma: 'Cápsula', imagem: 'assets/medicamentos/prozac.jpg' },
    { id: 'salbutamol', nome: 'Salbutamol', principioAtivo: 'Sulfato de salbutamol', concentracao: '0,4 mg/ml', forma: 'Xarope', imagem: 'assets/medicamentos/salbutamol.webp' },
    { id: 'seretide', nome: 'Seretide', principioAtivo: 'Salmeterol + Fluticasona', concentracao: '25/250 mcg', forma: 'Spray', imagem: 'assets/medicamentos/seretide.webp' },
    { id: 'systane', nome: 'Systane', principioAtivo: 'Propilenoglicol', concentracao: '10 ml', forma: 'Colírio', imagem: 'assets/medicamentos/systane-colirio.webp' },
    { id: 'torval', nome: 'Torval', principioAtivo: 'Valproato de sódio + ácido valproico', concentracao: '300 mg', forma: 'Comprimido', imagem: 'assets/medicamentos/torval.webp' }
  ];

  filteredMedicamentos: Medicamento[] = [...this.medicamentos];
  searchTerm: string = '';

  constructor() {
    addIcons({ medkitOutline, arrowForwardOutline, searchOutline });
  }

  filterList(event: any) {
    const term = event.target.value?.toLowerCase() || '';
    this.searchTerm = term;
    if (term === '') {
      this.filteredMedicamentos = [...this.medicamentos];
    } else {
      this.filteredMedicamentos = this.medicamentos.filter(med =>
        med.nome.toLowerCase().includes(term) ||
        med.principioAtivo.toLowerCase().includes(term)
      );
    }
  }

  solicitarMedicamento(medicamento: Medicamento) {
    this.router.navigate(['/tabs/detalhes-med', medicamento.id]);
  }
}