import type { Transport } from "./transport.js";
import { type Json } from "./util.js";

export class MetricsResource {
  constructor(private readonly transport: Transport) {}

  async apiUsage(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/metrics/api-usage");
    return resp.data ?? {};
  }

  async latency(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/metrics/latency");
    return resp.data ?? {};
  }

  async throughput(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/metrics/throughput");
    return resp.data ?? {};
  }
}
