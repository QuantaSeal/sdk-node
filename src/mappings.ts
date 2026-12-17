/** Field mappings between two systems. */

import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class MappingsResource {
  constructor(private readonly transport: Transport) {}

  /** Create a mapping. */
  async create(
    name: string,
    sourceObject: string,
    targetObject: string,
    mappingRules: unknown[],
    options: { sourceIntegrationId?: string; targetIntegrationId?: string } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/mappings/", { json: compact({ name: name, source_object: sourceObject, target_object: targetObject, mapping_rules: mappingRules, source_integration_id: options.sourceIntegrationId, target_integration_id: options.targetIntegrationId }) });
    return resp.data ?? {};
  }

  /** A page of mappings: ``items`` and ``total``. */
  async list(
    options: { page?: number; pageSize?: number } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/mappings/", { params: compact({ page: options.page, page_size: options.pageSize }) });
    return resp.data ?? {};
  }

  /** One mapping. */
  async get(
    mappingId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/mappings/${encodeURIComponent(mappingId)}`);
    return resp.data ?? {};
  }

  /** Change a mapping. */
  async update(
    mappingId: string,
    options: { name?: string; sourceObject?: string; targetObject?: string; mappingRules?: unknown[]; isActive?: boolean } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("PATCH", `/api/v2/mappings/${encodeURIComponent(mappingId)}`, { json: compact({ name: options.name, source_object: options.sourceObject, target_object: options.targetObject, mapping_rules: options.mappingRules, is_active: options.isActive }) });
    return resp.data ?? {};
  }

  /** Remove a mapping. */
  async delete(
    mappingId: string,
  ): Promise<void> {
    await this.transport.requestRaw("DELETE", `/api/v2/mappings/${encodeURIComponent(mappingId)}`);
  }
}
