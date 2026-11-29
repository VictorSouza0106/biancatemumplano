import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs';

const projectToken = process.env['POSTHOG_PROJECT_TOKEN'];
const posthogHost = process.env['POSTHOG_HOST'];
const isProduction = process.env['NODE_ENV'] === 'production';

let loggerProvider: LoggerProvider | undefined;

if (projectToken && posthogHost) {
  const logsEndpoint = new URL('/i/v1/logs', posthogHost).toString();

  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({
      'service.name': 'biancatemumplano-ssr',
      'deployment.environment': process.env['NODE_ENV'] ?? 'development',
    }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: logsEndpoint,
          headers: { Authorization: `Bearer ${projectToken}` },
        }),
        exportTimeoutMillis: 3000,
      }),
    ],
  });
} else if (!isProduction) {
  const missingVariable = projectToken
    ? 'POSTHOG_HOST'
    : 'POSTHOG_PROJECT_TOKEN';
  console.warn(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
  );
}

const logger = loggerProvider?.getLogger('posthog-ssr');

type LogAttributes = Record<string, string | number | boolean>;

export const posthogLogger = {
  info(body: string, attributes: LogAttributes): void {
    logger?.emit({ severityText: 'INFO', body, attributes });
  },
  error(body: string, attributes: LogAttributes): void {
    logger?.emit({ severityText: 'ERROR', body, attributes });
  },
};

export function shutdownPostHogLogger(): void {
  void loggerProvider?.shutdown().catch(() => undefined);
}
