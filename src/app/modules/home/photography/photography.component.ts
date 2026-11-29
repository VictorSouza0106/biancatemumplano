import { Component, inject } from '@angular/core';
import { PageMetaService } from '../../../shared/services/page-meta.service';
import { PostHogService } from '../../../shared/services/posthog.service';
import { photography } from './photography.data';

@Component({
  selector: 'app-photography',
  templateUrl: './photography.component.html',
  styleUrl: './photography.component.scss',
})
export class PhotographyComponent {
  readonly content = photography;
  private readonly posthogService = inject(PostHogService);

  constructor() {
    inject(PageMetaService).update(
      'BTP | Bianca Tem Um Plano',
      'Bianca tem um plano - Fotografia de Casamento, Ensaios e Eventos Sociais.',
      '/',
    );
  }

  scrollCatalog(catalog: HTMLElement, direction: number): void {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    catalog.scrollBy({ left: direction * 288, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  trackBudgetRequest(serviceType?: string): void {
    this.posthogService.posthog.capture('budget_requested', {
      source: serviceType ? 'service_catalog' : 'landing_hero',
      ...(serviceType ? { service_type: serviceType } : {}),
    });
  }

  trackContactStarted(source: 'contact_link' | 'social_icon'): void {
    this.posthogService.posthog.capture('contact_started', { source });
  }

  trackPortfolioOpened(): void {
    this.posthogService.posthog.capture('portfolio_opened');
  }

  trackSocialProfileOpened(): void {
    this.posthogService.posthog.capture('social_profile_opened', {
      platform: 'instagram',
    });
  }
}
