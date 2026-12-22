import type {
  VaultEntry,
  VaultRotateResult,
  VaultUnsealResult,
} from "./models.js";
import type { Transport } from "./transport.js";

type RawSealData = { entry_id: string };

interface RawUnsealData {
  plaintext: Record<string, unknown>;
  last_accessed_at?: string | null;
}

interface RawRotateData {
  new_entry_id: string;
  old_entry_id: string;
}

interface RawVaultEntryData {
  id: string;
  name: string;
  credential_type: string;
  algorithm: string;
  is_active: boolean;
  created_at: string;
  last_accessed_at?: string | null;
  ttl_expires_at?: string | null;
}

export class Vault {
  constructor(private readonly transport: Transport) {}

  async seal(params: {
    name: string;
    credentialType: string;
    plaintext: Record<string, unknown>;
    ttlDays?: number;
    metadata?: Record<string, unknown>;
  }): Promise<string> {
    const body: Record<string, unknown> = {
      name: params.name,
      credential_type: params.credentialType,
      plaintext: params.plaintext,
    };
    if (params.ttlDays != null) {
      body.ttl_days = params.ttlDays;
    }
    if (params.metadata != null) {
      body.metadata = params.metadata;
    }

    const resp = await this.transport.request<RawSealData>(
      "POST",
      "/api/v2/vault/seal",
      { json: body },
    );
    return String(resp.data!.entry_id);
  }

  async unseal(entryId: string): Promise<VaultUnsealResult> {
    const resp = await this.transport.request<RawUnsealData>(
      "POST",
      `/api/v2/vault/unseal/${entryId}`,
    );
    const data = resp.data!;
    const meta = resp.meta ?? {};
    return {
      plaintext: data.plaintext ?? {},
      lastAccessedAt: data.last_accessed_at,
      requestId: meta.request_id as string | undefined,
    };
  }

  async rotate(entryId: string): Promise<VaultRotateResult> {
    const resp = await this.transport.request<RawRotateData>(
      "POST",
      `/api/v2/vault/rotate/${entryId}`,
    );
    const data = resp.data!;
    const meta = resp.meta ?? {};
    return {
      newEntryId: data.new_entry_id ?? "",
      oldEntryId: data.old_entry_id ?? "",
      requestId: meta.request_id as string | undefined,
    };
  }

  async list(
    options: { includeInactive?: boolean } = {},
  ): Promise<VaultEntry[]> {
    const params: Record<string, string> = {};
    if (options.includeInactive) {
      params.include_inactive = "true";
    }

    const resp = await this.transport.request<RawVaultEntryData[]>(
      "GET",
      "/api/v2/vault/entries",
      { params },
    );

    const entries = resp.data ?? [];
    return entries.map((e) => ({
      id: e.id,
      name: e.name,
      credentialType: e.credential_type,
      algorithm: e.algorithm,
      isActive: e.is_active,
      createdAt: e.created_at,
      lastAccessedAt: e.last_accessed_at,
      ttlExpiresAt: e.ttl_expires_at,
    }));
  }

  async delete(entryId: string): Promise<void> {
    await this.transport.requestRaw(
      "DELETE",
      `/api/v2/vault/entries/${entryId}`,
    );
  }
}
