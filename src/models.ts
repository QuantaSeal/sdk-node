export interface APIResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: { message?: string; code?: string; details?: Record<string, unknown> };
  meta: Record<string, unknown>;
}

export interface EncryptResult {
  ciphertext: string;
  encryptionMetadata: Record<string, unknown>;
  signature: string;
  envelope: Record<string, unknown>;
  requestId?: string;
  readonly algorithm: string;
  readonly keyId?: string;
}

export interface DecryptResult {
  plaintext: string;
  signatureValid: boolean;
  encryptionMetadata: Record<string, unknown>;
  requestId?: string;
}

export interface SignResult {
  signature: string;
  hmacSignature: string;
  publicKey: string;
  algorithm: string;
  requestId?: string;
}

export interface VerifyResult {
  valid: boolean;
  pqcValid: boolean | null;
  hmacValid: boolean | null;
  algorithm: string;
  verificationMetadata: Record<string, unknown>;
  requestId?: string;
}

export interface VaultEntry {
  id: string;
  name: string;
  credentialType: string;
  algorithm: string;
  isActive: boolean;
  createdAt: string;
  lastAccessedAt?: string | null;
  ttlExpiresAt?: string | null;
}

export interface VaultUnsealResult {
  plaintext: Record<string, unknown>;
  lastAccessedAt?: string | null;
  requestId?: string;
}

export interface VaultRotateResult {
  newEntryId: string;
  oldEntryId: string;
  requestId?: string;
}

export interface QuantaSealOptions {
  apiKey?: string;
  baseUrl?: string;
  timeout?: number;
  maxRetries?: number;
  headers?: Record<string, string>;
}
