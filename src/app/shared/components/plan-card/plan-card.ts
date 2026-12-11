import { Component, computed, inject, input } from '@angular/core';
import { IProposalPlan } from 'src/app/modules/proposals/interfaces/proposal.interfaces';
import { PostHogService } from '../../services/posthog.service';
import dayjs from 'dayjs';

@Component({
  selector: 'app-plan-card',
  templateUrl: './plan-card.html',
  styleUrl: './plan-card.scss',
})
export class PlanCard {
  readonly plan = input.required<IProposalPlan>();
  readonly proposalName = input.required<string>();
  private readonly posthogService = inject(PostHogService);

  readonly whatsappUrl = computed(() => {
    const plan = this.plan();
    const message = [
      `Escolhi meu pacote! Quero o plano *${plan.name}* 📸`,
      '',
      'Detalhes:',
      `*Investimento:* ${plan.price}`,
    ];
    if (plan.delivery) {
      message.push(`*Prazo de entrega:* ${plan.delivery}`);
    }
    if (plan.photoCount != null) {
      message.push(`*Quantidade de fotos:* Até ${plan.photoCount} fotos`);
    }

    return `https://api.whatsapp.com/send?phone=5519997810267&text=${encodeURIComponent(message.join('\n'))}`;
  });

  trackPlanSelection(): void {
    const plan = this.plan();

    this.posthogService.posthog.capture('proposal_plan_selected', {
      proposal_name: this.proposalName(),
      plan_name: plan.name,
      plan_price: plan.price,
      date: dayjs().format('YY-MM-DD'),
    });
  }
}
