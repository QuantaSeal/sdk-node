export { QuantaSeal } from "./client.js";

export { BillingResource } from "./billing.js";
export { ComplianceResource } from "./compliance.js";
export { DiscoveryResource } from "./discovery.js";
export { Encryption } from "./encryption.js";
export { FilesResource } from "./files.js";
export { MappingsResource } from "./mappings.js";
export { MetricsResource } from "./metrics.js";
export { MftResource } from "./mft.js";
export { ProxyResource } from "./proxy.js";
export { SecurityResource } from "./security.js";
export { SettingsResource } from "./settings.js";
export { SyncResource } from "./sync.js";
export { TokenizeResource } from "./tokenize.js";
export { Vault } from "./vault.js";
export { WebhooksResource } from "./webhooks.js";
export { WorkflowsResource } from "./workflows.js";

export type {
  APIResponse,
  DecryptResult,
  EncryptResult,
  QuantaSealOptions,
  SignResult,
  VaultEntry,
  VaultRotateResult,
  VaultUnsealResult,
  VerifyResult,
} from "./models.js";

export type { Json } from "./util.js";

export {
  AuthenticationError,
  ConnectionError,
  NotFoundError,
  QuantaSealError,
  RateLimitError,
  ServerError,
  TimeoutError,
  ValidationError,
  VaultError,
} from "./errors.js";

export { VERSION } from "./version.js";
