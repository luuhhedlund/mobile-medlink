import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import {
  IonTabs, IonTabBar, IonTabButton, IonIcon,
  IonLabel, IonMenu, IonHeader, IonToolbar,
  IonButtons, IonMenuButton, IonTitle, IonContent,
  IonList, IonItem, IonButton, MenuController
} from '@ionic/angular/standalone';
import { IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  homeOutline, medkitOutline, personOutline,
  closeOutline, peopleOutline, settingsOutline,
  handLeftOutline, helpCircleOutline, personCircleOutline,
  menuOutline, callOutline, shieldCheckmarkOutline
} from 'ionicons/icons';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [
    CommonModule,
    RouterModule,
    IonTabs, 
    IonTabBar, 
    IonTabButton, 
    IonIcon, 
    IonLabel,
    IonMenu, 
    IonHeader, 
    IonToolbar, 
    IonButtons, 
    IonMenuButton,
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem, 
    IonButton,
    IonRouterOutlet
  ]
})
export class TabsPage {
  private menuCtrl = inject(MenuController);
  private router = inject(Router);
  authService = inject(AuthService);

  constructor() {
    addIcons({
      homeOutline, medkitOutline, personOutline,
      closeOutline, peopleOutline, settingsOutline,
      handLeftOutline, helpCircleOutline, personCircleOutline,
      menuOutline, callOutline, shieldCheckmarkOutline
    });
  }

  closeMenu(menuId: string) {
    this.menuCtrl.close(menuId);
  }

  navigateAndClose(route: string, menuId: string) {
    this.closeMenu(menuId);

    setTimeout(() => {
      this.router.navigate(['/tabs', route]);
    }, 100);
  }
}