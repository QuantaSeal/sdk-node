import type { Transport } from "./transport.js";
import { compact, toBase64, type Json } from "./util.js";

export class FilesResource {
  constructor(private readonly transport: Transport) {}

  async encrypt(
    filename: string,
    data: Uint8Array,
  ): Promise<Json> {
    const resp = await this.transport.requestRaw("POST", "/api/v2/files/encrypt", { json: compact({ filename: filename, data: toBase64(data) }) });
    return (await resp.json()) as Json;
  }

  async decrypt(
    encryptedData: string,
  ): Promise<Json> {
    const resp = await this.transport.requestRaw("POST", "/api/v2/files/decrypt", { json: compact({ encrypted_data: encryptedData }) });
    return (await resp.json()) as Json;
  }
}
