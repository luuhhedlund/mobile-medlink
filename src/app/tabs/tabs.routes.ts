import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('../home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'login',
        loadComponent: () =>
          import('../login/login.page').then((m) => m.LoginPage),
      },
      {
        path: 'medicamentos',
        loadComponent: () =>
          import('../medicamentos/medicamentos.page').then((m) => m.MedicamentosPage),
      },

      {
        path: 'cadastro',
        loadComponent: () =>
          import('../cadastro/cadastro.page').then((m) => m.CadastroPage),
      },
      {
        path: 'detalhes-med/:id',
        loadComponent: () =>
          import('../detalhes-med/detalhes-med.page').then((m) => m.DetalhesMedPage),
      },
      {
        path: 'doar-med',
        loadComponent: () =>
          import('../doar-med/doar-med.page').then((m) => m.DoarMedPage),
      },
      {
        path: 'admin',
        loadComponent: () =>
          import('../admin/admin.page').then((m) => m.AdminPage),
      },

      {
        path: 'contato',
        loadComponent: () =>
          import('../contato/contato.page').then((m) => m.ContatoPage),
      },

      {
        path: 'ajuda',
        loadComponent: () =>
          import('../ajuda/ajuda.page').then((m) => m.AjudaPage),
      },

      {
        path: 'parceiro',
        loadComponent: () =>
          import('../parceiro/parceiro.page').then((m) => m.ParceiroPage),
      },

      {
        path: 'config',
        loadComponent: () =>
          import('../config/config.page').then((m) => m.ConfigPage),
      },

      {
        path: 'perfil',
        loadComponent: () =>
          import('../perfil/perfil.page').then((m) => m.PerfilPage),
      },

      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },

  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full',
  },
];