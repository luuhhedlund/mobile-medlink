import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonGrid, IonRow, IonCol, IonCard, 
  IonCardContent, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  handLeftOutline, medkitOutline, appsOutline, heartOutline,
  carOutline, chatbubblesOutline, peopleOutline, personAddOutline,
  searchOutline, checkmarkCircleOutline, arrowForwardOutline,
  helpCircleOutline, informationCircleOutline, bookOutline, 
  chatbubbleOutline, alertCircleOutline, trendingUpOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, 
    IonGrid, 
    IonRow, 
    IonCol,
    IonCard, 
    IonCardContent, 
    IonButton, 
    IonIcon
  ]
})
export class HomePage {
  private router = inject(Router);

  constructor() {
    addIcons({handLeftOutline, medkitOutline, appsOutline, heartOutline,
      carOutline, chatbubblesOutline, peopleOutline, personAddOutline,
      searchOutline, checkmarkCircleOutline, arrowForwardOutline,
      helpCircleOutline, informationCircleOutline, bookOutline,
      trendingUpOutline, alertCircleOutline, chatbubbleOutline});
  }

  doarMedicamento() {
    this.router.navigate(['/tabs/doar-med']);
  }

  solicitarMedicamento() {
    this.router.navigate(['/tabs/medicamentos']);
  }
}