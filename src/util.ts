/** A JSON object as the API returns it (field names are the API's own, snake_case). */
export type Json = Record<string, unknown>;

/** Drop unset values so the server applies its own defaults. */
export function compact(values: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(values).filter(([, value]) => value !== undefined));
}

/** Base64 of raw bytes, the way the API takes binary fields. */
export function toBase64(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString("base64");
}
