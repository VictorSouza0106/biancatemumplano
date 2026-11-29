import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import type { PostHogConfig } from 'posthog-js';

type PostHogClient = (typeof import('posthog-js'))['default'];

@Injectable({ providedIn: 'root' })
export class PostHogService {
  private readonly platformId = inject(PLATFORM_ID);
  private client?: PostHogClient;
  private initialization?: Promise<void>;

  get posthog(): PostHogClient {
    return (
      this.client ??
      new Proxy({} as PostHogClient, {
        get: () => () => undefined,
      })
    );
  }

  init(apiKey: string, options: Partial<PostHogConfig>): Promise<void> {
    if (!isPlatformBrowser(this.platformId) || this.initialization) {
      return this.initialization ?? Promise.resolve();
    }

    this.initialization = import('posthog-js').then(({ default: posthog }) => {
      posthog.init(apiKey, options);
      this.client = posthog;
    });

    return this.initialization;
  }
}
