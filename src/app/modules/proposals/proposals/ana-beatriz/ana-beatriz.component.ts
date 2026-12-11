import { Component } from '@angular/core';
import { IProposal, IProposalPlan } from '../../interfaces/proposal.interfaces';
import { EventTemplateComponent } from '../../templates/event-template/event-template.component';

@Component({
  selector: 'app-proposal-ana-beatriz',
  imports: [EventTemplateComponent],
  templateUrl: './ana-beatriz.component.html',
  styleUrl: './ana-beatriz.component.scss',
})
export class AnaBeatrizComponent {
  plans: IProposalPlan[] = [
    {
      id: 'plan-premium',
      name: 'Premium',
      price: 'R$ 6.799,90',
      stars: 3,
      features: [
        '2 fotógrafos.',
        '2 cinegrafistas.',
        'Making of.',
        'Filme com drone.',
        '6 horas de festa.',
        'Fotografia completa sem limite de fotos.',
        '1 videoclipe de até 20 minutos.',
        '1 teaser de 1 a 2 minutos (brinde).',
        'Ensaio rápido no dia.',
        'Álbum de fotos físico com 20 fotos entregues (capa de couro)',
      ],
    },
    {
      id: 'plan-essencial',
      name: 'Essencial',
      price: 'R$ 3.999,90',
      stars: 1,
      features: [
        '1 fotógrafo.',
        '1 cinegrafista.',
        'Making of.',
        'Filme com drone.',
        '6 horas de festa.',
        'Fotografia completa.',
        '1 videoclipe de até 20 minutos.',
        '1 teaser de 1 a 2 minutos (brinde).',
      ],
    },
    {
      id: 'plan-classico',
      name: 'Clássico',
      price: 'R$ 4.699,90',
      stars: 2,
      featured: true,
      features: [
        '2 fotógrafos.',
        '1 cinegrafista.',
        'Making of.',
        'Filme com drone.',
        '6 horas de festa.',
        'Fotografia completa.',
        'Ensaio rápido no dia.',
        '1 videoclipe de até 20 minutos.',
        '1 teaser de 1 a 2 minutos (brinde).',
      ],
    },
  ];

  protected proposal: IProposal = {
    name: 'Ana Beatriz',
    plans: this.plans,
  };
}
