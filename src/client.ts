import { BillingResource } from "./billing.js";
import { ComplianceResource } from "./compliance.js";
import { DiscoveryResource } from "./discovery.js";
import { Encryption } from "./encryption.js";
import { FilesResource } from "./files.js";
import { MappingsResource } from "./mappings.js";
import { MetricsResource } from "./metrics.js";
import { MftResource } from "./mft.js";
import type {
  DecryptResult,
  EncryptResult,
  QuantaSealOptions,
  SignResult,
  VerifyResult,
} from "./models.js";
import { ProxyResource } from "./proxy.js";
import { SecurityResource } from "./security.js";
import { SettingsResource } from "./settings.js";
import { SyncResource } from "./sync.js";
import { TokenizeResource } from "./tokenize.js";
import { Transport } from "./transport.js";
import { Vault } from "./vault.js";
import { WebhooksResource } from "./webhooks.js";
import { WorkflowsResource } from "./workflows.js";

const DEFAULT_BASE_URL = "https://api.quantaseal.io";
const DEFAULT_TIMEOUT = 30_000;
const DEFAULT_MAX_RETRIES = 3;
const ENV_API_KEY = "QUANTASEAL_API_KEY";
const ENV_BASE_URL = "QUANTASEAL_BASE_URL";
const LEGACY_ENV_API_KEY = "QUANTASHIELD_API_KEY";
const LEGACY_ENV_BASE_URL = "QUANTASHIELD_BASE_URL";

function env(name: string): string | undefined {
  if (typeof process !== "undefined" && process.env) {
    return process.env[name];
  }
  return undefined;
}

export class QuantaSeal {

  readonly proxy: ProxyResource;

  readonly compliance: ComplianceResource;

  readonly billing: BillingResource;

  readonly security: SecurityResource;

  readonly tokenize: TokenizeResource;

  readonly mft: MftResource;

  readonly sync: SyncResource;

  readonly workflows: WorkflowsResource;

  readonly files: FilesResource;

  readonly metrics: MetricsResource;

  readonly webhooks: WebhooksResource;

  readonly settings: SettingsResource;

  readonly discovery: DiscoveryResource;

  readonly mappings: MappingsResource;

  readonly vault: Vault;

  readonly encryption: Encryption;

  private readonly transport: Transport;

  constructor(options: QuantaSealOptions = {}) {
    const apiKey = options.apiKey ?? env(ENV_API_KEY) ?? env(LEGACY_ENV_API_KEY);
    if (!apiKey) {
      throw new Error(
        `API key must be provided via options.apiKey or the ${ENV_API_KEY} environment variable`,
      );
    }

    const baseUrl =
      options.baseUrl ?? env(ENV_BASE_URL) ?? env(LEGACY_ENV_BASE_URL) ?? DEFAULT_BASE_URL;

    this.transport = new Transport({
      baseUrl,
      apiKey,
      timeout: options.timeout ?? DEFAULT_TIMEOUT,
      maxRetries: options.maxRetries ?? DEFAULT_MAX_RETRIES,
      headers: options.headers,
    });

    this.proxy = new ProxyResource(this.transport);
    this.compliance = new ComplianceResource(this.transport);
    this.billing = new BillingResource(this.transport);
    this.security = new SecurityResource(this.transport);
    this.tokenize = new TokenizeResource(this.transport);
    this.mft = new MftResource(this.transport);
    this.sync = new SyncResource(this.transport);
    this.workflows = new WorkflowsResource(this.transport);
    this.files = new FilesResource(this.transport);
    this.metrics = new MetricsResource(this.transport);
    this.webhooks = new WebhooksResource(this.transport);
    this.settings = new SettingsResource(this.transport);
    this.discovery = new DiscoveryResource(this.transport);
    this.mappings = new MappingsResource(this.transport);
    this.encryption = new Encryption(this.transport);
    this.vault = new Vault(this.transport);
  }

  async encrypt(
    plaintext: Buffer | Uint8Array,
    options: {
      algorithm?: string;
      encryptionContext?: Record<string, unknown>;
    } = {},
  ): Promise<EncryptResult> {
    return this.encryption.encrypt(plaintext, options);
  }

  async decrypt(
    envelope: Record<string, unknown>,
    options: { verifySignature?: boolean } = {},
  ): Promise<DecryptResult> {
    return this.encryption.decrypt(envelope, options);
  }

  async sign(
    data: Buffer | Uint8Array,
    options: { algorithm?: string } = {},
  ): Promise<SignResult> {
    return this.encryption.sign(data, options);
  }

  async verify(params: {
    data: Buffer | Uint8Array;
    signature: string;
    hmacSignature: string;
    publicKey: string;
  }): Promise<VerifyResult> {
    return this.encryption.verify(params);
  }

  toString(): string {
    return `QuantaSeal(node)`;
  }
}
