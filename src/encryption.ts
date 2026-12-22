import type {
  DecryptResult,
  EncryptResult,
  SignResult,
  VerifyResult,
} from "./models.js";
import type { Transport } from "./transport.js";

interface RawEncryptData {
  ciphertext: string;
  encryption_metadata: Record<string, unknown>;
  signature: string;
  envelope: Record<string, unknown>;
}

interface RawDecryptData {
  plaintext: string;
  signature_valid: boolean;
  encryption_metadata: Record<string, unknown>;
}

interface RawSignData {
  signature: string;
  hmac_signature: string;
  public_key: string;
  algorithm: string;
}

interface RawVerifyData {
  valid: boolean;
  pqc_valid: boolean | null;
  hmac_valid: boolean | null;
  algorithm: string;
  verification_metadata?: Record<string, unknown>;
}

export class Encryption {
  constructor(private readonly transport: Transport) {}

  async encrypt(
    plaintext: Buffer | Uint8Array,
    options: {
      algorithm?: string;
      encryptionContext?: Record<string, unknown>;
    } = {},
  ): Promise<EncryptResult> {
    const body: Record<string, unknown> = {
      plaintext: Buffer.from(plaintext).toString("base64"),
      algorithm: options.algorithm ?? "ML-KEM-768",
    };
    if (options.encryptionContext) {
      body.encryption_context = options.encryptionContext;
    }

    const resp = await this.transport.request<RawEncryptData>(
      "POST",
      "/api/v2/encryption/encrypt",
      { json: body },
    );

    const data = resp.data!;
    const meta = resp.meta ?? {};
    return {
      ciphertext: data.ciphertext,
      encryptionMetadata: data.encryption_metadata,
      signature: data.signature,
      envelope: data.envelope,
      requestId: meta.request_id as string | undefined,
      get algorithm() {
        return (
          (data.encryption_metadata.algorithm as string) ?? "ML-KEM-768"
        );
      },
      get keyId() {
        return data.encryption_metadata.key_id as string | undefined;
      },
    };
  }

  async decrypt(
    envelope: Record<string, unknown>,
    options: { verifySignature?: boolean } = {},
  ): Promise<DecryptResult> {
    const body: Record<string, unknown> = {
      envelope,
      verify_signature: options.verifySignature ?? true,
    };

    const resp = await this.transport.request<RawDecryptData>(
      "POST",
      "/api/v2/encryption/decrypt",
      { json: body },
    );

    const data = resp.data!;
    const meta = resp.meta ?? {};
    return {
      plaintext: data.plaintext,
      signatureValid: data.signature_valid,
      encryptionMetadata: data.encryption_metadata,
      requestId: meta.request_id as string | undefined,
    };
  }

  async sign(
    data: Buffer | Uint8Array,
    options: { algorithm?: string } = {},
  ): Promise<SignResult> {
    const body: Record<string, unknown> = {
      data: Buffer.from(data).toString("base64"),
      algorithm: options.algorithm ?? "ML-DSA-65",
    };

    const resp = await this.transport.request<RawSignData>(
      "POST",
      "/api/v2/encryption/sign",
      { json: body },
    );

    const d = resp.data!;
    const meta = resp.meta ?? {};
    return {
      signature: d.signature,
      hmacSignature: d.hmac_signature,
      publicKey: d.public_key,
      algorithm: d.algorithm,
      requestId: meta.request_id as string | undefined,
    };
  }

  async verify(params: {
    data: Buffer | Uint8Array;
    signature: string;
    hmacSignature: string;
    publicKey: string;
  }): Promise<VerifyResult> {
    const body: Record<string, unknown> = {
      data: Buffer.from(params.data).toString("base64"),
      signature: params.signature,
      hmac_signature: params.hmacSignature,
      public_key: params.publicKey,
    };

    const resp = await this.transport.request<RawVerifyData>(
      "POST",
      "/api/v2/encryption/verify",
      { json: body },
    );

    const d = resp.data!;
    const meta = resp.meta ?? {};
    return {
      valid: d.valid,
      pqcValid: d.pqc_valid,
      hmacValid: d.hmac_valid,
      algorithm: d.algorithm,
      verificationMetadata: d.verification_metadata ?? {},
      requestId: meta.request_id as string | undefined,
    };
  }
}
