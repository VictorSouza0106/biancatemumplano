import { isPlatformBrowser } from '@angular/common';
import { Component, inject, isDevMode, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';
import { PostHogService } from './shared/services/posthog.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  // styleUrls: ['@styles/global.scss'],
})
export class App implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly posthogService = inject(PostHogService);

  protected readonly title = signal('biancatemumplano');

  ngOnInit(): void {
    this.configValidation();
  }

  private configValidation(){
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (!environment.posthogKey) {
      this.reportMissingPostHogConfiguration('POSTHOG_PROJECT_TOKEN');
      return;
    }

    if (!environment.posthogHost) {
      this.reportMissingPostHogConfiguration('POSTHOG_HOST');
      return;
    }

    this.initPostHog();
  }

  private reportMissingPostHogConfiguration(variableName: string): void {
    if (isDevMode()) {
      console.error(
        new Error(
          `${variableName} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${variableName} is configured`,
        ),
      );
    }
  }

  private initPostHog(){
    void this.posthogService.init(environment.posthogKey, {
      api_host: environment.posthogHost,
      defaults: '2026-08-30',
      capture_exceptions: true,
    });
  }
}
