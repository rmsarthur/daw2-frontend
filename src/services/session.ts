import type { Usuario } from "@/types";

const TOKEN_KEY = "match_adocao_token";
const USER_KEY = "match_adocao_usuario";
const EVENT = "match-adocao-session";

const isBrowser = () => typeof window !== "undefined";

export function getToken(): string | null {
  return isBrowser() ? window.localStorage.getItem(TOKEN_KEY) : null;
}

let cachedRaw: string | null = null;
let cachedUser: Usuario | null = null;

export function getUsuario(): Usuario | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedUser = raw ? (JSON.parse(raw) as Usuario) : null;
    } catch {
      cachedUser = null;
    }
  }
  return cachedUser;
}

export function setSession(token: string, usuario: Usuario) {
  if (!isBrowser()) return;
  window.localStorage.setItem(TOKEN_KEY, token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(usuario));
  window.dispatchEvent(new Event(EVENT));
}

export function clearSession() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeSession(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
