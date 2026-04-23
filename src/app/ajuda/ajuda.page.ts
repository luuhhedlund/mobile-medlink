import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonCard, IonCardContent, IonIcon, 
  IonButton, IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  helpCircleOutline, informationCircleOutline, medkitOutline,
  calendarOutline, flaskOutline, warningOutline, timeOutline,
  chatbubbleOutline, checkmarkCircleOutline, arrowForwardOutline,
  documentTextOutline, lockClosedOutline,
  shieldCheckmarkOutline, receiptOutline, trashOutline, alertCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-ajuda',
  templateUrl: './ajuda.page.html',
  styleUrls: ['./ajuda.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, 
    IonCard, 
    IonCardContent, 
    IonIcon,
    IonButton, 
    IonGrid, 
    IonRow, 
    IonCol
  ]
})
export class AjudaPage {
  private router = inject(Router);

  dicas = [
    {
      icone: 'medkit-outline',
      titulo: 'Siga a prescrição médica',
      descricao: 'Nunca altere doses ou horários sem orientação profissional.'
    },
    {
      icone: 'time-outline',
      titulo: 'Respeite os horários',
      descricao: 'Mantenha uma rotina para não esquecer os medicamentos.'
    },
    {
      icone: 'flask-outline',
      titulo: 'Armazenamento correto',
      descricao: 'Verifique a temperatura e condições da embalagem.'
    },
    {
      icone: 'warning-outline',
      titulo: 'Não compartilhe medicamentos',
      descricao: 'Cada caso é único; o que funciona para você pode fazer mal a outro.'
    },
    {
      icone: 'calendar-outline',
      titulo: 'Controle a validade',
      descricao: 'Medicamentos vencidos perdem eficácia e podem ser perigosos.'
    },
    {
      icone: 'chatbubble-outline',
      titulo: 'Dúvidas? Consulte um profissional',
      descricao: 'Em caso de reações adversas ou dúvidas, procure atendimento.'
    }
  ];

  boasPraticas = [
    {
      icone: 'receipt-outline',
      titulo: 'Importância da receita médica',
      descricao: 'A receita garante que o medicamento é adequado para o seu caso. Nunca se automedique e exija receita para medicamentos controlados.'
    },
    {
      icone: 'trash-outline',
      titulo: 'Descarte correto de medicamentos vencidos',
      descricao: 'Leve os medicamentos vencidos a uma farmácia ou posto de coleta. Nunca descarte no lixo comum ou no vaso sanitário.'
    },
    {
      icone: 'alert-circle-outline',
      titulo: 'Evite o uso incorreto',
      descricao: 'Respeite horários, doses e duração do tratamento. Interromper ou alterar por conta própria pode causar resistência, efeitos adversos ou piora do quadro.'
    }
  ];

  infoApp = [
    {
      icone: 'checkmark-circle-outline',
      texto: 'Encontre medicamentos disponíveis para doação'
    },
    {
      icone: 'checkmark-circle-outline',
      texto: 'Cadastre medicamentos que deseja doar'
    },
    {
      icone: 'checkmark-circle-outline',
      texto: 'Conecte-se com quem precisa ou pode ajudar'
    },
    {
      icone: 'checkmark-circle-outline',
      texto: 'Acompanhe suas solicitações e doações'
    },
  ];

  constructor() {
    addIcons({
      helpCircleOutline, informationCircleOutline, medkitOutline,
      calendarOutline, flaskOutline, warningOutline, timeOutline,
      chatbubbleOutline, checkmarkCircleOutline, arrowForwardOutline,
      documentTextOutline, lockClosedOutline,
      shieldCheckmarkOutline, receiptOutline, trashOutline, alertCircleOutline
    });
  }

  irParaContato() {
    this.router.navigate(['/tabs/contato']);
  }

  abrirTermos() {
    alert(
      'TERMOS DE USO DO MEDLINK\n\n' +
      '1. Ao usar o MedLink, você concorda com estes termos.\n\n' +
      '2. Forneça dados verdadeiros e mantenha sua senha segura.\n\n' +
      '3. Doe apenas medicamentos dentro da validade e em boas condições.\n\n' +
      '4. Solicite apenas com prescrição médica, quando necessário.\n\n' +
      '5. É proibido anunciar medicamentos vencidos e fazer comércio.\n\n' +
      '6. O MedLink é apenas intermediário; não nos responsabilizamos por reações adversas.\n\n' +
      '7. Podemos alterar os termos; o uso continuado implica aceitação.\n\n' +
      '8. Dúvidas: contato@medlink.com.br'
    );
  }

  abrirPolitica() {
    alert(
      'POLÍTICA DE PRIVACIDADE DO MEDLINK\n\n' +
      '1. Coletamos: nome, CPF, e-mail, celular, data de nascimento, endereço e documentos (identidade, comprovante, Cartão SUS).\n\n' +
      '2. Usamos para criar sua conta, conectar doadores/solicitantes, verificar documentos e melhorar o serviço.\n\n' +
      '3. Não vendemos seus dados. Parceiros veem apenas nome, medicamento e status da solicitação.\n\n' +
      '4. Armazenamos com segurança; você deve proteger sua senha.\n\n' +
      '5. Você pode solicitar acesso, correção ou exclusão dos dados: privacidade@medlink.com.br\n\n' +
      '6. Dados são mantidos enquanto a conta estiver ativa.\n\n' +
      '7. Dúvidas: privacidade@medlink.com.br'
    );
  }
}