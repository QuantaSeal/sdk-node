/** Usage and performance figures. */

import type { Transport } from "./transport.js";
import { type Json } from "./util.js";

export class MetricsResource {
  constructor(private readonly transport: Transport) {}

  /** API calls. */
  async apiUsage(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/metrics/api-usage");
    return resp.data ?? {};
  }

  /** Response times. */
  async latency(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/metrics/latency");
    return resp.data ?? {};
  }

  /** Requests over time. */
  async throughput(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/metrics/throughput");
    return resp.data ?? {};
  }
}
