/** Tenant settings (read only). */

import type { Transport } from "./transport.js";
import { type Json } from "./util.js";

export class SettingsResource {
  constructor(private readonly transport: Transport) {}

  /** The tenant. */
  async getTenant(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/settings/tenant");
    return resp.data ?? {};
  }

  /** The tenant's public keys and their algorithms. */
  async getKeys(
      ): Promise<unknown[]> {
    const resp = await this.transport.request<unknown[]>("GET", "/api/v2/settings/keys");
    return resp.data ?? [];
  }
}
