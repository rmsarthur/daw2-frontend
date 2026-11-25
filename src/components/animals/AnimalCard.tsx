
import { MapPin } from "lucide-react";
import type { ReactNode } from "react";

import type { AnimalComInstituicao } from "@/types";

export function AnimalCard({
  animal,
  action,
}: {
  animal: AnimalComInstituicao;
  action?: ReactNode;
}) {
  return (
    <article className="card-surface group flex flex-col overflow-hidden transition-shadow hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {animal.foto ? (
          <img
            src={animal.foto}
            alt={`Foto do animal ${animal.id_animal}`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            Foto não disponível
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xl font-semibold">
            {animal.tipo}
          </h3>

          {animal.raca && (
            <span className="text-sm text-muted-foreground">
              {animal.raca}
            </span>
          )}
        </div>

        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5" />
          {animal.instituicao.endereco}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Tag>{animal.tipo}</Tag>
          {animal.raca && <Tag>{animal.raca}</Tag>}
        </div>

        {animal.data_nascimento && (
          <p className="mt-3 text-sm text-muted-foreground">
            Nascimento:{" "}
            {new Date(
              `${animal.data_nascimento.slice(0, 10)}T00:00:00`
            ).toLocaleDateString("pt-BR")}
          </p>
        )}

        {animal.detalhes && (
          <p className="mt-3 line-clamp-2 text-sm text-foreground/80">
            {animal.detalhes}
          </p>
        )}

        {action && <div className="mt-auto pt-5">{action}</div>}
      </div>
    </article>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
      {children}
    </span>
  );
}
