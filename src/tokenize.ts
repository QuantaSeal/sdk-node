/** Swap sensitive values for tokens. */

import type { Transport } from "./transport.js";
import { compact, type Json } from "./util.js";

export class TokenizeResource {
  constructor(private readonly transport: Transport) {}

  /** Get a token for a value. ``format`` is one of :meth:`list_formats`. */
  async tokenize(
    value: string,
    format: string,
    options: { contextTag?: string; deterministic?: boolean; preserveLast?: number } = {},
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/tokenize", { json: compact({ value: value, format: format, context_tag: options.contextTag, deterministic: options.deterministic, preserve_last: options.preserveLast }) });
    return resp.data ?? {};
  }

  /** Get the value back. */
  async detokenize(
    token: string,
  ): Promise<Json> {
    const resp = await this.transport.request<Json>("POST", "/api/v2/tokenize/detokenize", { json: compact({ token: token }) });
    return resp.data ?? {};
  }

  /** The token formats. */
  async listFormats(
      ): Promise<Json> {
    const resp = await this.transport.request<Json>("GET", "/api/v2/tokenize/formats");
    return resp.data ?? {};
  }
}
