import { Component } from '@angular/core';
import { IProposal, IProposalPlan } from '../../interfaces/proposal.interfaces';
import { EventTemplateComponent } from '../../templates/event-template/event-template.component';

@Component({
  selector: 'app-proposal-jessica-matias-corporativo',
  imports: [EventTemplateComponent],
  templateUrl: './jessica-matias-corporativo.component.html',
  styleUrl: './jessica-matias-corporativo.component.scss',
})
export class JessicaMatiasCorporativoComponent {
  plans: IProposalPlan[] = [
    {
      id: 'plan-premium',
      name: 'Premium',
      price: 'R$ 899,90',
      delivery: '2 a 3 dias úteis',
      photoCount: 250,
      stars: 3,
      features: [
        'Edição refinada com tratamento prioritário.',
        'Registros exclusivos com olhar artístico e composições estratégicas.',
        'Guia exclusivo BTP para valorizar sua imagem e fortalecer seu posicionamento profissional.',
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
      price: 'R$ 499,90',
      delivery: 'até 10 dias úteis',
      photoCount: 50,
      stars: 1,
      features: [
        'Fotografias organizadas em pastas digitais, com prioridade na entrega.',
        'Registros realizados com equipamentos profissionais de alto padrão.',
        'Suas memórias disponíveis em até 10 dias úteis.',
      ],
    },
    {
      id: 'plan-classico',
      name: 'Clássico',
      price: 'R$ 599,90',
      delivery: '4 a 5 dias úteis',
      photoCount: 150,
      stars: 2,
      featured: true,
      features: [
        'Fotografias organizadas em pastas digitais, com entrega prioritária.',
        'Equipamentos profissionais de alto padrão.',
        'Direção fotográfica personalizada, com poses estratégicas e registros espontâneos.',
        'Presente exclusivo BTP: porta-retrato em madeira para eternizar suas memórias em formato Polaroid.',
        'Entrega digital antecipada em 4 a 5 dias úteis.',
      ],
    },
  ];

  protected proposal: IProposal = {
    name: 'Jéssica Matias',
    plans: this.plans,
  };
}
