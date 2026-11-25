
import { afterEach, describe, expect, it, vi } from "vitest";

import { apiFetch } from "@/services/http";
import { API_URL } from "@/services/config";
import { setSession, clearSession } from "@/services/session";

const usuario = {
  id_usuario: 1,
  id_adotante: 1,
  id_instituicao: null,
  nome: "Teste",
  email: "t@t.com",
  tipo: "ADOTANTE" as const,
};

function mockFetch() {
  const fn = vi.fn(
    async () =>
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
      }),
  );

  vi.stubGlobal("fetch", fn);

  return fn;
}

afterEach(() => {
  vi.unstubAllGlobals();
  clearSession();
});

describe("apiFetch", () => {
  it("sends the JWT as Authorization: Bearer on protected requests", async () => {
    const fetchFn = mockFetch();

    setSession("abc.def.ghi", usuario);

    await apiFetch("/adocoes");

    const [url, init] = fetchFn.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];

    expect(url).toBe(`${API_URL}/adocoes`);

    expect(
      new Headers(init.headers).get("Authorization"),
    ).toBe("Bearer abc.def.ghi");
  });

  it("omits the Authorization header when auth is false", async () => {
    const fetchFn = mockFetch();

    setSession("abc.def.ghi", usuario);

    await apiFetch("/auth/login", {
      method: "POST",
      auth: false,
      body: {},
    });

    const [, init] = fetchFn.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];

    expect(
      new Headers(init.headers).has("Authorization"),
    ).toBe(false);
  });

  it("defaults the API base URL to http://localhost:3000", () => {
    expect(API_URL).toBe("http://localhost:3000");
  });
});
