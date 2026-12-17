/** Encrypt and decrypt whole files. File contents travel base64 encoded. */

import type { Transport } from "./transport.js";
import { compact, toBase64, type Json } from "./util.js";

export class FilesResource {
  constructor(private readonly transport: Transport) {}

  /** Encrypt a file; keep ``encrypted_data`` to decrypt it later. */
  async encrypt(
    filename: string,
    data: Uint8Array,
  ): Promise<Json> {
    const resp = await this.transport.requestRaw("POST", "/api/v2/files/encrypt", { json: compact({ filename: filename, data: toBase64(data) }) });
    return (await resp.json()) as Json;
  }

  /** Decrypt; ``data`` in the answer is base64. */
  async decrypt(
    encryptedData: string,
  ): Promise<Json> {
    const resp = await this.transport.requestRaw("POST", "/api/v2/files/decrypt", { json: compact({ encrypted_data: encryptedData }) });
    return (await resp.json()) as Json;
  }
}
