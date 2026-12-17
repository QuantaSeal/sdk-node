/** Sign outgoing webhooks and check incoming ones. */

import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class WebhooksResource {
  constructor(private readonly transport: Transport) {}

  /** Signature headers for a payload. */
  async sign(
    integrationId: string,
    payload: Json,
    targetSystem: string,
    options: { includePqcSignature?: boolean } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/webhooks/sign", { json: compact({ integration_id: integrationId, payload: payload, target_system: targetSystem, include_pqc_signature: options.includePqcSignature }) });
    return resp.data ?? {};
  }

  /** Check a received webhook. ``payload`` is the raw request body. */
  async verify(
    integrationId: string,
    payload: string,
    headers: Json,
    sourceSystem: string,
    options: { requirePqcSignature?: boolean } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/webhooks/verify", { json: compact({ integration_id: integrationId, payload: payload, headers: headers, source_system: sourceSystem, require_pqc_signature: options.requirePqcSignature }) });
    return resp.data ?? {};
  }
}
