const { LoggerProvider, BatchLogRecordProcessor } =
  require('@opentelemetry/sdk-logs');
const { OTLPLogExporter } =
  require('@opentelemetry/exporter-logs-otlp-grpc');
const { Resource } = require('@opentelemetry/resources');
const { SemanticResourceAttributes } =
  require('@opentelemetry/semantic-conventions');

// Create provider with service metadata
const loggerProvider = new LoggerProvider({
  resource: new Resource({
    [SemanticResourceAttributes.SERVICE_NAME]: 'sample-node-logs',
  }),
});

// Add OTLP exporter
loggerProvider.addLogRecordProcessor(
  new BatchLogRecordProcessor(new OTLPLogExporter())
);

// ✅ No register() needed in v0.54
const logger = loggerProvider.getLogger('default');

// Export logger for use in server.js
module.exports = logger;
