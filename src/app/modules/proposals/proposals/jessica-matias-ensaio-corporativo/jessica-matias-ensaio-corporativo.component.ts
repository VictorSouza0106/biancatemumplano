import { Component } from '@angular/core';
import { IProposal, IProposalPlan } from '../../interfaces/proposal.interfaces';
import { EventTemplateComponent } from '../../templates/event-template/event-template.component';

@Component({
  selector: 'app-proposal-jessica-matias-ensaio-corporativo',
  imports: [EventTemplateComponent],
  templateUrl: './jessica-matias-ensaio-corporativo.component.html',
  styleUrl: './jessica-matias-ensaio-corporativo.component.scss',
})
export class JessicaMatiasEnsaioCorporativoComponent {
  plans: IProposalPlan[] = [
    {
      id: 'plan-premium',
      name: 'Premium',
      price: 'R$ 989,90',
      delivery: '2 a 3 dias úteis',
      photoCount: 300,
      stars: 3,
      features: [
        'Edição refinada com tratamento prioritário.',
        'Registros exclusivos com olhar artístico e composições estratégicas.',
        'Equipamentos profissionais de alta performance.',
        'Direção fotográfica personalizada e registros espontâneos.',
        'Álbum de memórias com 20 fotografias impressas e sofisticada capa em couro.',
        'Mimo exclusivo BTP: porta-retrato em madeira para eternizar suas memórias em formato Polaroid.',
        'Entrega digital expressa em apenas 2 a 3 dias úteis.',
      ],
    },
    {
      id: 'plan-essencial',
      name: 'Essencial',
      price: 'R$ 559,90',
      delivery: 'até 10 dias úteis',
      photoCount: 150,
      stars: 1,
      features: [
        'Fotos entregues em pastas com prioridade.',
        'Equipamento de alta qualidade.',
      ],
    },
    {
      id: 'plan-classico',
      name: 'Clássico',
      price: 'R$ 699,90',
      delivery: '4 a 5 dias úteis',
      photoCount: 200,
      stars: 2,
      featured: true,
      features: [
        'Fotografias organizadas em pastas digitais, com prioridade na entrega.',
        'Registros realizados com equipamentos profissionais de alto padrão.',
        'Entrega em 4 a 5 dias úteis.',
      ],
    },
  ];

  protected proposal: IProposal = {
    name: 'Jessica Matias',
    plans: this.plans,
  };
}
