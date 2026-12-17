/** The security event log. */

import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class SecurityResource {
  constructor(private readonly transport: Transport) {}

  /** A page of events: ``events`` and ``pagination``. */
  async listEvents(
    options: { page?: number; pageSize?: number; eventType?: string; outcome?: string; timeRange?: string; search?: string; actorId?: string } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/security/events", { params: compact({ page: options.page, page_size: options.pageSize, event_type: options.eventType, outcome: options.outcome, time_range: options.timeRange, search: options.search, actor_id: options.actorId }) });
    return resp.data ?? {};
  }

  /** One event. */
  async getEvent(
    eventId: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", `/api/v2/security/events/${encodeURIComponent(eventId)}`);
    return resp.data ?? {};
  }

  /** Every matching event as JSON. */
  async exportEventsJson(
    options: { eventType?: string; outcome?: string; timeRange?: string } = {},
  ): Promise<Json> {
    const resp = await this.transport.requestRaw("GET", "/api/v2/security/export/json", { params: compact({ event_type: options.eventType, outcome: options.outcome, time_range: options.timeRange }) });
    return (await resp.json()) as Json;
  }

  /** Every matching event as CSV text. */
  async exportEventsCsv(
    options: { eventType?: string; outcome?: string; timeRange?: string } = {},
  ): Promise<string> {
    const resp = await this.transport.requestRaw("GET", "/api/v2/security/export/csv", { params: compact({ event_type: options.eventType, outcome: options.outcome, time_range: options.timeRange }) });
    return await resp.text();
  }
}
