/**
 * @quantaseal/sdk - Quantum-safe encryption, digital signatures, and
 * credential vault management for Node.js.
 *
 * @example
 * ```ts
 * import { QuantaSeal } from "@quantaseal/sdk";
 *
 * const qs = new QuantaSeal({ apiKey: "qsk_test_abc123" });
 *
 * const encrypted = await qs.encrypt(Buffer.from("hello world"));
 * const decrypted = await qs.decrypt(encrypted.envelope);
 * ```
 *
 * @packageDocumentation
 */

// ── Client ──────────────────────────────────────────────────────────────────
export { QuantaSeal } from "./client.js";

// ── Resources ───────────────────────────────────────────────────────────────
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

// ── Models / Types ──────────────────────────────────────────────────────────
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

// ── Shared types ───────────────────────────────────────────────────────────
export type { Json } from "./util.js";

// ── Errors ──────────────────────────────────────────────────────────────────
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

// ── Version ─────────────────────────────────────────────────────────────────
export { VERSION } from "./version.js";
