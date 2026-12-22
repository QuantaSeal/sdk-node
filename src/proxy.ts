import type { Transport } from "./transport.js";
import { compact, toBase64, type Json } from "./util.js";

export class ProxyResource {
  constructor(private readonly transport: Transport) {}

  async createIntegration(
    name: string,
    systemType: string,
    options: { endpointUrl?: string; config?: Json; allowedOperations?: string[] } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/proxy/integrations", { json: compact({ name: name, system_type: systemType, endpoint_url: options.endpointUrl, config: options.config, allowed_operations: options.allowedOperations }) });
    return resp.data ?? {};
  }

  async listIntegrations(
    options: { page?: number; pageSize?: number; systemType?: string } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/proxy/integrations", { params: compact({ page: options.page, page_size: options.pageSize, system_type: options.systemType }) });
    return resp.data ?? {};
  }

  async getIntegration(
    integrationId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/proxy/integrations/${encodeURIComponent(integrationId)}`);
    return resp.data ?? {};
  }

  async updateIntegration(
    integrationId: string,
    options: { name?: string; systemType?: string; endpointUrl?: string; config?: Json } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("PUT", `/api/v2/proxy/integrations/${encodeURIComponent(integrationId)}`, { json: compact({ name: options.name, system_type: options.systemType, endpoint_url: options.endpointUrl, config: options.config }) });
    return resp.data ?? {};
  }

  async deleteIntegration(
    integrationId: string,
  ): Promise<void> {
    await this.transport.requestRaw("DELETE", `/api/v2/proxy/integrations/${encodeURIComponent(integrationId)}`);
  }

  async testConnectivity(
    integrationId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", `/api/v2/proxy/integrations/${encodeURIComponent(integrationId)}/test`);
    return resp.data ?? {};
  }

  async signingCertificate(
    integrationId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/proxy/integrations/${encodeURIComponent(integrationId)}/signing-certificate`);
    return resp.data ?? {};
  }

  async execute(
    integrationId: string,
    operation: string,
    options: { payload?: Json; metadata?: Json } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/proxy/execute", { json: compact({ integration_id: integrationId, operation: operation, payload: options.payload, metadata: options.metadata }) });
    return resp.data ?? {};
  }

  async outbound(
    integrationId: string,
    method: string,
    endpoint: string,
    payload: Uint8Array,
    options: { headers?: Json; metadata?: Json } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/proxy/outbound", { json: compact({ integration_id: integrationId, method: method, endpoint: endpoint, payload: toBase64(payload), headers: options.headers, metadata: options.metadata }) });
    return resp.data ?? {};
  }
}
