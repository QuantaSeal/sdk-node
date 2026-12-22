import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class ComplianceResource {
  constructor(private readonly transport: Transport) {}

  async getScore(
    framework: string,
    options: { days?: number } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/compliance/score/${encodeURIComponent(framework)}`, { params: compact({ days: options.days }) });
    return resp.data ?? {};
  }

  async getHistory(
    framework: string,
    options: { days?: number } = {},
  ): Promise<unknown[]> {
    const resp = await this.transport.request<unknown[]>("GET", `/api/v2/compliance/history/${encodeURIComponent(framework)}`, { params: compact({ days: options.days }) });
    return resp.data ?? [];
  }

  async getRecommendations(
    framework: string,
  ): Promise<unknown[]> {
    const resp = await this.transport.request<unknown[]>("GET", `/api/v2/compliance/recommendations/${encodeURIComponent(framework)}`);
    return resp.data ?? [];
  }

  async getEvidence(
    framework: string,
    options: { days?: number } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/compliance/evidence/${encodeURIComponent(framework)}`, { params: compact({ days: options.days }) });
    return resp.data ?? {};
  }

  async generateReport(
    framework: string,
    options: { days?: number; format?: string } = {},
  ): Promise<Uint8Array> {
    const resp = await this.transport.requestRaw("POST", `/api/v2/compliance/report/${encodeURIComponent(framework)}`, { params: compact({ days: options.days, format: options.format }) });
    return new Uint8Array(await resp.arrayBuffer());
  }
}
