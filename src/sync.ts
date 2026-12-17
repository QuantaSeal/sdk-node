/** Data sync jobs. */

import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class SyncResource {
  constructor(private readonly transport: Transport) {}

  /** Create a job that copies records from one integration to another. */
  async createJob(
    sourceIntegrationId: string,
    targetIntegrationId: string,
    sourceObject: string,
    targetObject: string,
    options: { fieldMappingId?: string; mode?: string; conflictStrategy?: string; batchSize?: number } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/sync/jobs", { json: compact({ source_integration_id: sourceIntegrationId, target_integration_id: targetIntegrationId, source_object: sourceObject, target_object: targetObject, field_mapping_id: options.fieldMappingId, mode: options.mode, conflict_strategy: options.conflictStrategy, batch_size: options.batchSize }) });
    return resp.data ?? {};
  }

  /** A page of jobs. */
  async listJobs(
    options: { page?: number; pageSize?: number; status?: string } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/sync/jobs", { params: compact({ page: options.page, page_size: options.pageSize, status: options.status }) });
    return resp.data ?? {};
  }

  /** One job. */
  async getJob(
    jobId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/sync/jobs/${encodeURIComponent(jobId)}`);
    return resp.data ?? {};
  }

  /** Progress of a job. */
  async getJobStatus(
    jobId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/sync/jobs/${encodeURIComponent(jobId)}/status`);
    return resp.data ?? {};
  }

  /** Start a job. */
  async startJob(
    jobId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", `/api/v2/sync/jobs/${encodeURIComponent(jobId)}/start`);
    return resp.data ?? {};
  }

  /** Pause a running job. */
  async pauseJob(
    jobId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", `/api/v2/sync/jobs/${encodeURIComponent(jobId)}/pause`);
    return resp.data ?? {};
  }

  /** Cancel a job. */
  async cancelJob(
    jobId: string,
  ): Promise<void> {
    await this.transport.requestRaw("POST", `/api/v2/sync/jobs/${encodeURIComponent(jobId)}/cancel`);
  }
}
