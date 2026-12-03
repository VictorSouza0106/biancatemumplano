import { Component } from "@angular/core";
import { EventTemplateComponent } from "../../templates/event-template/event-template.component";
import { IProposal, IProposalPlan } from "../../interfaces/proposal.interfaces";

@Component({
  selector: 'app-proposal-thais-carolina',
  imports: [EventTemplateComponent],
  templateUrl: './thais-carolina.component.html',
  styleUrl: './thais-carolina.component.scss',
})
export class ThaisCarolinaComponent {
  plans: IProposalPlan[] = [
    {
      id: 'plan-premium',
      name: 'Premium',
      price: 'R$ 869,90',
      delivery: '2 a 3 dias úteis',
      photoCount: 300,
      stars: 3,
      features: [
        'Fotos editadas com prioridade.',
        'Registros personalizados com ângulos estratégicos.',
        'Equipamento profissional.',
        'Personalizadas para poses estratégicas/Documental.',
        'Entrega em 2 a 3 dias úteis.',
        '1 hora de ensaio no estúdio.',
      ],
    },
    {
      id: 'plan-essencial',
      name: 'Essencial',
      price: 'R$ 599,90',
      delivery: 'até 10 dias úteis',
      photoCount: 150,
      stars: 1,
      features: [
        'Fotos entregues em pastas com prioridade.',
        'Equipamento de alta qualidade.',
        'Entrega em até 10 dias úteis.',
        '1 hora de ensaio no estúdio.',
      ],
    },
    {
      id: 'plan-classico',
      name: 'Clássico',
      price: 'R$ 759,90',
      delivery: '4 a 5 dias úteis',
      photoCount: 200,
      stars: 2,
      featured: true,
      features: [
        'Fotos entregues em pastas com prioridade.',
        'Equipamento de alta qualidade.',
        'Cobertura completa do evento.',
        'Personalizadas para poses estratégicas/Documental.',
        'Entrega em 4 a 5 dias úteis.',
        '1 hora de ensaio no estúdio.',
      ],
    },
  ];

  protected proposal: IProposal = {
    name: 'Thais Carolina',
    plans: this.plans,
  };
}
