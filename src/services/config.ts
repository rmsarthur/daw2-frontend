
export const API_URL = (
  import.meta.env.VITE_API_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const USE_MOCKS =
  import.meta.env.VITE_USE_MOCKS !== "false";

export const ENDPOINTS = {
  login: "/auth/login",

  animais: "/animais",
  animal: (id: number) => `/animais/${id}`,

  solicitacoes: "/matches",
  minhasSolicitacoes: "/matches",
  statusSolicitacao: (id: number) => `/matches/${id}/status`,
} as const;
