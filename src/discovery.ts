import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class DiscoveryResource {
  constructor(private readonly transport: Transport) {}

  async discover(
    integrationId: string,
    options: { objectFilter?: string[]; forceRefresh?: boolean } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/discovery/discover", { json: compact({ integration_id: integrationId, object_filter: options.objectFilter, force_refresh: options.forceRefresh }) });
    return resp.data ?? {};
  }

  async listObjects(
    integrationId: string,
  ): Promise<unknown[]> {
    const resp = await this.transport.request<unknown[]>("GET", `/api/v2/discovery/integrations/${encodeURIComponent(integrationId)}/objects`);
    return resp.data ?? [];
  }
}
