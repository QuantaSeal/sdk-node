/** Multi-step workflows. */

import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class WorkflowsResource {
  constructor(private readonly transport: Transport) {}

  /** Create a workflow. */
  async create(
    name: string,
    triggerConfig: Json,
    steps: unknown[],
    options: { description?: string } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/workflows/", { json: compact({ name: name, trigger_config: triggerConfig, steps: steps, description: options.description }) });
    return resp.data ?? {};
  }

  /** A page of workflows: ``items`` and ``total``. */
  async list(
    options: { page?: number; pageSize?: number } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/workflows/", { params: compact({ page: options.page, page_size: options.pageSize }) });
    return resp.data ?? {};
  }

  /** One workflow. */
  async get(
    workflowId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/workflows/${encodeURIComponent(workflowId)}`);
    return resp.data ?? {};
  }

  /** Change a workflow. */
  async update(
    workflowId: string,
    options: { name?: string; description?: string; triggerConfig?: Json; steps?: unknown[]; isActive?: boolean } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("PATCH", `/api/v2/workflows/${encodeURIComponent(workflowId)}`, { json: compact({ name: options.name, description: options.description, trigger_config: options.triggerConfig, steps: options.steps, is_active: options.isActive }) });
    return resp.data ?? {};
  }

  /** Remove a workflow. */
  async delete(
    workflowId: string,
  ): Promise<void> {
    await this.transport.requestRaw("DELETE", `/api/v2/workflows/${encodeURIComponent(workflowId)}`);
  }

  /** Run a workflow now and wait for the result. */
  async execute(
    workflowId: string,
    options: { payload?: Json; context?: Json } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", `/api/v2/workflows/${encodeURIComponent(workflowId)}/execute`, { json: compact({ payload: options.payload, context: options.context }) });
    return resp.data ?? {};
  }

  /** Past runs. */
  async getExecutions(
    workflowId: string,
    options: { page?: number; pageSize?: number } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/workflows/${encodeURIComponent(workflowId)}/executions`, { params: compact({ page: options.page, page_size: options.pageSize }) });
    return resp.data ?? {};
  }
}
