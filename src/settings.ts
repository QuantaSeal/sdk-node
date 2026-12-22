import type { Transport } from "./transport.js";
import { type Json } from "./util.js";

export class SettingsResource {
  constructor(private readonly transport: Transport) {}

  async getTenant(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/settings/tenant");
    return resp.data ?? {};
  }

  async getKeys(
      ): Promise<unknown[]> {
    const resp = await this.transport.request<unknown[]>("GET", "/api/v2/settings/keys");
    return resp.data ?? [];
  }
}
