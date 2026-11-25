
import type { ReactNode } from "react";
import type { SolicitacaoAdocao } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { formatDate } from "@/lib/labels";

export function RequestCard({
  solicitacao,
  subtitle,
  actions,
}: {
  solicitacao: SolicitacaoAdocao;
  subtitle: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <article className="card-surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
      {solicitacao.animal.foto ? (
        <img
          src={solicitacao.animal.foto}
          alt={`Foto do animal ${solicitacao.animal.tipo}`}
          className="size-16 shrink-0 rounded-xl object-cover"
        />
      ) : (
        <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-secondary text-xs text-muted-foreground">
          Sem foto
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold">
            {solicitacao.animal.tipo}
            {solicitacao.animal.raca
              ? ` · ${solicitacao.animal.raca}`
              : ""}
          </h3>

          <StatusBadge status={solicitacao.status} />
        </div>

        <p className="mt-0.5 text-sm text-muted-foreground">
          {subtitle} · {formatDate(solicitacao.data_pedido)}
        </p>

        {solicitacao.animal.detalhes && (
          <p className="mt-2 text-sm text-foreground/80">
            {solicitacao.animal.detalhes}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex gap-2 sm:flex-col">
          {actions}
        </div>
      )}
    </article>
  );
}
