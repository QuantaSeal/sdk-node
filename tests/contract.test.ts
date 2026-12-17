import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";

import { QuantaSeal } from "../src/index.js";
import { BASE_URL } from "./fixtures.js";
import { server } from "./server.js";

const OK = { success: true, data: { id: "1" }, meta: {} };
const makeClient = () => new QuantaSeal({ apiKey: "qs_test_key", baseUrl: BASE_URL, maxRetries: 0 });

describe("what the client sends", () => {
  it("carries the API key in X-API-Key", async () => {
    let headers: Headers | undefined;
    server.use(
      http.get(`${BASE_URL}/api/v2/proxy/integrations`, ({ request }) => {
        headers = request.headers;
        return HttpResponse.json(OK);
      }),
    );

    await makeClient().proxy.listIntegrations();

    expect(headers?.get("x-api-key")).toBe("qs_test_key");
    expect(headers?.get("authorization")).toBeNull();
  });

  it("base64 encodes an outbound body and leaves unset options out", async () => {
    let body: Record<string, unknown> | undefined;
    server.use(
      http.post(`${BASE_URL}/api/v2/proxy/outbound`, async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json(OK);
      }),
    );

    await makeClient().proxy.outbound("i-1", "POST", "contacts", Buffer.from('{"a":1}'));

    expect(Buffer.from(String(body?.payload), "base64").toString()).toBe('{"a":1}');
    expect(body).not.toHaveProperty("headers");
  });

  it("puts the page in the query string", async () => {
    let url: URL | undefined;
    server.use(
      http.get(`${BASE_URL}/api/v2/mappings/`, ({ request }) => {
        url = new URL(request.url);
        return HttpResponse.json(OK);
      }),
    );

    await makeClient().mappings.list({ page: 2, pageSize: 5 });

    expect(url?.searchParams.get("page")).toBe("2");
    expect(url?.searchParams.get("page_size")).toBe("5");
  });

  it("uploads a file as multipart", async () => {
    let type: string | null = null;
    server.use(
      http.post(`${BASE_URL}/api/v2/mft/upload`, ({ request }) => {
        type = request.headers.get("content-type");
        return HttpResponse.json({ success: true, data: { file_id: "f-1" } }, { status: 201 });
      }),
    );

    const answer = await makeClient().mft.upload("a.txt", Buffer.from("hello"), { ttlDays: 3 });

    expect(type).toMatch(/^multipart\/form-data/);
    expect(answer).toEqual({ file_id: "f-1" });
  });
});
