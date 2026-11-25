
import type { StatusSolicitacao } from "@/types";
import { STATUS_LABEL } from "@/lib/labels";
import { cn } from "@/lib/utils";

const STYLES: Record<StatusSolicitacao, string> = {
  PENDENTE: "bg-warning-soft text-warning",
  EM_ANDAMENTO: "bg-primary/10 text-primary",
  APROVADO: "bg-success-soft text-success",
  CANCELADO: "bg-destructive-soft text-destructive",
};

export function StatusBadge({
  status,
}: {
  status: StatusSolicitacao;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        STYLES[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {STATUS_LABEL[status]}
    </span>
  );
}
