
import type { StatusSolicitacao } from "@/types";

export const STATUS_LABEL: Record<StatusSolicitacao, string> = {
  PENDENTE: "Em análise",
  EM_ANDAMENTO: "Em andamento",
  APROVADO: "Aprovada",
  CANCELADO: "Cancelada",
};

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
