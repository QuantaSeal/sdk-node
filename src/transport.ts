import {
  AuthenticationError,
  ConnectionError,
  NotFoundError,
  QuantaSealError,
  RateLimitError,
  ServerError,
  TimeoutError,
  ValidationError,
  VaultError,
} from "./errors.js";
import type { APIResponse } from "./models.js";
import { VERSION } from "./version.js";

const RETRY_STATUS_CODES = new Set([429, 500, 502, 503, 504]);
const BACKOFF_FACTOR = 0.5;

export interface TransportOptions {
  baseUrl: string;
  apiKey: string;
  timeout: number;
  maxRetries: number;
  headers?: Record<string, string>;
}

function buildHeaders(
  apiKey: string,
  extra?: Record<string, string>,
): Record<string, string> {
  const headers: Record<string, string> = {
    "X-API-Key": apiKey,
    Accept: "application/json",
    "User-Agent": `quantaseal-node/${VERSION}`,
    "X-SDK-Version": VERSION,
    "X-SDK-Language": "node",
  };
  if (extra) {
    Object.assign(headers, extra);
  }
  return headers;
}

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function attemptHeaders(
  base: Record<string, string>,
  method: string,
  hasJson = false,
): Record<string, string> {
  const headers = hasJson ? { ...base, "Content-Type": "application/json" } : base;
  if (!MUTATING_METHODS.has(method.toUpperCase())) {
    return headers;
  }
  return { ...headers, "X-Nonce": globalThis.crypto.randomUUID() };
}

function requestBody(options: { json?: Record<string, unknown>; form?: FormData }): string | FormData | undefined {
  if (options.form) return options.form;
  return options.json ? JSON.stringify(options.json) : undefined;
}

function raiseForStatus(
  status: number,
  body: Record<string, unknown>,
  responseHeaders: Headers,
): never {
  const errorData = (body.error ?? {}) as Record<string, unknown>;
  const meta = (body.meta ?? {}) as Record<string, unknown>;

  const message =
    (errorData.message as string) ??
    (errorData.detail as string) ??
    (body.detail as string) ??
    `HTTP ${status}`;

  const ctx = {
    statusCode: status,
    errorCode: errorData.code as string | undefined,
    details: errorData.details as Record<string, unknown> | undefined,
    requestId: meta.request_id as string | undefined,
  };

  if (status === 401 || status === 403) {
    throw new AuthenticationError(message, ctx);
  }
  if (status === 400 || status === 422) {
    throw new ValidationError(message, ctx);
  }
  if (status === 404) {
    throw new NotFoundError(message, ctx);
  }
  if (status === 410) {
    throw new VaultError(message, ctx);
  }
  if (status === 429) {
    const retryAfterHeader = responseHeaders.get("Retry-After");
    const retryAfter = retryAfterHeader
      ? parseFloat(retryAfterHeader)
      : undefined;
    throw new RateLimitError(message, { ...ctx, retryAfter });
  }
  if (status >= 500) {
    throw new ServerError(message, ctx);
  }
  throw new QuantaSealError(message, ctx);
}

function backoffDelay(attempt: number, retryAfterHeader?: string | null): number {
  if (retryAfterHeader) {
    const parsed = parseFloat(retryAfterHeader);
    if (!Number.isNaN(parsed)) return parsed * 1000;
  }
  return BACKOFF_FACTOR * 2 ** attempt * 1000;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class Transport {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;
  private readonly timeout: number;
  private readonly maxRetries: number;

  constructor(opts: TransportOptions) {
    this.baseUrl = opts.baseUrl.replace(/\/+$/, "");
    this.headers = buildHeaders(opts.apiKey, opts.headers);
    this.timeout = opts.timeout;
    this.maxRetries = opts.maxRetries;
  }

  async request<T = unknown>(
    method: string,
    path: string,
    options: {
      json?: Record<string, unknown>;
      params?: Record<string, unknown>;
      form?: FormData;
    } = {},
  ): Promise<APIResponse<T>> {
    const url = this.buildUrl(path, options.params);

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeout);

      try {
        const response = await fetch(url, {
          method,
          headers: attemptHeaders(this.headers, method, options.json !== undefined),
          body: requestBody(options),
          signal: controller.signal,
        });

        clearTimeout(timer);

        if (response.ok) {
          const json = (await response.json()) as APIResponse<T>;
          return json;
        }

        if (
          RETRY_STATUS_CODES.has(response.status) &&
          attempt < this.maxRetries
        ) {
          const delay = backoffDelay(
            attempt,
            response.headers.get("Retry-After"),
          );
          await sleep(delay);
          continue;
        }

        let body: Record<string, unknown>;
        try {
          body = (await response.json()) as Record<string, unknown>;
        } catch {
          body = { error: { message: response.statusText || "Unknown error" } };
        }
        raiseForStatus(response.status, body, response.headers);
      } catch (err) {
        clearTimeout(timer);

        if (err instanceof QuantaSealError) throw err;

        if ((err as Error).name === "AbortError") {
          if (attempt < this.maxRetries) {
            await sleep(backoffDelay(attempt));
            continue;
          }
          throw new TimeoutError(
            `Request timed out after ${this.timeout}ms`,
            { statusCode: undefined },
          );
        }

        if (attempt < this.maxRetries) {
          await sleep(backoffDelay(attempt));
          continue;
        }

        throw new ConnectionError(
          `Failed to connect to ${this.baseUrl}: ${(err as Error).message}`,
        );
      }
    }

    throw new QuantaSealError(
      `Max retries (${this.maxRetries}) exceeded`,
    );
  }

  async requestRaw(
    method: string,
    path: string,
    options: {
      json?: Record<string, unknown>;
      params?: Record<string, unknown>;
      form?: FormData;
    } = {},
  ): Promise<Response> {
    const url = this.buildUrl(path, options.params);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method,
        headers: attemptHeaders(this.headers, method, options.json !== undefined),
        body: requestBody(options),
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (response.status >= 400) {
        let body: Record<string, unknown>;
        try {
          body = (await response.json()) as Record<string, unknown>;
        } catch {
          body = {
            error: { message: response.statusText || "Unknown error" },
          };
        }
        raiseForStatus(response.status, body, response.headers);
      }

      return response;
    } catch (err) {
      clearTimeout(timer);
      if (err instanceof QuantaSealError) throw err;
      throw new ConnectionError(
        `Failed to connect to ${this.baseUrl}: ${(err as Error).message}`,
      );
    }
  }

  private buildUrl(path: string, params?: Record<string, unknown>): string {
    const url = new URL(path, this.baseUrl);
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
      }
    }
    return url.toString();
  }
}
