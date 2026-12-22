import type { Transport } from "./transport.js";
import { type Json } from "./util.js";

export class MftResource {
  constructor(private readonly transport: Transport) {}

  async upload(
    filename: string,
    content: Uint8Array,
    options: { ttlDays?: number } = {},
  ): Promise<Json> {
    const form = new FormData();
    form.append("file", new Blob([content]), filename);
    if (options.ttlDays != null) form.append("ttl_days", String(options.ttlDays));
    const resp = await this.transport.requestRaw("POST", "/api/v2/mft/upload", { form });
    return ((await resp.json()) as { data: Json }).data;
  }

  async listFiles(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/mft/files");
    return resp.data ?? {};
  }

  async download(
    fileId: string,
  ): Promise<Uint8Array> {
    const resp = await this.transport.requestRaw("GET", `/api/v2/mft/files/${encodeURIComponent(fileId)}/download`);
    return new Uint8Array(await resp.arrayBuffer());
  }

  async receipt(
    fileId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/mft/files/${encodeURIComponent(fileId)}/receipt`);
    return resp.data ?? {};
  }
}
