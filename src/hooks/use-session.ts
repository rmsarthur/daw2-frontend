import { useSyncExternalStore } from "react";
import { getUsuario, subscribeSession } from "@/services/session";

export function useUsuario() {
  return useSyncExternalStore(subscribeSession, getUsuario, () => null);
}
