export interface ErrorContext {
  statusCode?: number;
  errorCode?: string;
  details?: Record<string, unknown>;
  requestId?: string;
}

export class QuantaSealError extends Error {
  readonly statusCode?: number;
  readonly errorCode?: string;
  readonly details: Record<string, unknown>;
  readonly requestId?: string;

  constructor(message: string, ctx: ErrorContext = {}) {
    super(message);
    this.name = "QuantaSealError";
    this.statusCode = ctx.statusCode;
    this.errorCode = ctx.errorCode;
    this.details = ctx.details ?? {};
    this.requestId = ctx.requestId;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export class AuthenticationError extends QuantaSealError {
  constructor(message: string, ctx: ErrorContext = {}) {
    super(message, ctx);
    this.name = "AuthenticationError";
  }
}

export class ValidationError extends QuantaSealError {
  constructor(message: string, ctx: ErrorContext = {}) {
    super(message, ctx);
    this.name = "ValidationError";
  }
}

export class NotFoundError extends QuantaSealError {
  constructor(message: string, ctx: ErrorContext = {}) {
    super(message, ctx);
    this.name = "NotFoundError";
  }
}

export class VaultError extends QuantaSealError {
  constructor(message: string, ctx: ErrorContext = {}) {
    super(message, ctx);
    this.name = "VaultError";
  }
}

export class RateLimitError extends QuantaSealError {
  readonly retryAfter?: number;

  constructor(
    message: string,
    ctx: ErrorContext & { retryAfter?: number } = {},
  ) {
    super(message, ctx);
    this.name = "RateLimitError";
    this.retryAfter = ctx.retryAfter;
  }
}

export class ServerError extends QuantaSealError {
  constructor(message: string, ctx: ErrorContext = {}) {
    super(message, ctx);
    this.name = "ServerError";
  }
}

export class ConnectionError extends QuantaSealError {
  constructor(message: string, ctx: ErrorContext = {}) {
    super(message, ctx);
    this.name = "ConnectionError";
  }
}

export class TimeoutError extends QuantaSealError {
  constructor(message: string, ctx: ErrorContext = {}) {
    super(message, ctx);
    this.name = "TimeoutError";
  }
}
