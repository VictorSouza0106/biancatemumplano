interface ImportMetaEnv {
  readonly POSTHOG_PROJECT_TOKEN?: string;
  readonly POSTHOG_HOST?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
