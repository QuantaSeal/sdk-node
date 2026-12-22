import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class BillingResource {
  constructor(private readonly transport: Transport) {}

  async getSubscription(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/billing/subscription");
    return resp.data ?? {};
  }

  async getStatus(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/billing/status");
    return resp.data ?? {};
  }

  async listPlans(
      ): Promise<unknown[]> {
    const resp = await this.transport.request<unknown[]>("GET", "/api/v2/billing/plans");
    return resp.data ?? [];
  }

  async listInvoices(
    options: { limit?: number } = {},
  ): Promise<unknown[]> {
    const resp = await this.transport.request<unknown[]>("GET", "/api/v2/billing/invoices", { params: compact({ limit: options.limit }) });
    return resp.data ?? [];
  }
}
