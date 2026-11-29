export const environment = {
  posthogKey: import.meta.env?.['POSTHOG_PROJECT_TOKEN'] || '',
  posthogHost: import.meta.env?.['POSTHOG_HOST'] || '',
};
