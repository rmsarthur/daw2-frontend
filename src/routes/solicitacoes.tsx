
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Inbox, LogIn, X } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/PageHeader";
import { MockNotice } from "@/components/common/MockNotice";
import { EmptyState } from "@/components/common/EmptyState";
import { RequestCard } from "@/components/adoptions/RequestCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useUsuario } from "@/hooks/use-session";
import { adoptionsService } from "@/services/adoptions.service";
import { getToken, setSession } from "@/services/session";
import { USE_MOCKS } from "@/services/config";
import { MOCK_USUARIOS } from "@/mocks/usuarios";
import { STATUS_LABEL } from "@/lib/labels";
import type { Perfil, StatusSolicitacao, Usuario } from "@/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/solicitacoes")({
  head: () => ({
    meta: [
      { title: "Solicitações de adoção — Match Adoção" },
      {
        name: "description",
        content: "Acompanhe ou avalie solicitações de adoção no Match Adoção.",
      },
      {
        property: "og:title",
        content: "Solicitações de adoção — Match Adoção",
      },
      {
        property: "og:description",
        content: "Acompanhe ou avalie solicitações de adoção no Match Adoção.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RequestsPage,
});

function RequestsPage() {
  const usuario = useUsuario();

  if (!usuario) {
    return (
      <div className="container-page">
        <PageHeader eyebrow="Solicitações" title="Solicitações de adoção" />
        <EmptyState
          icon={<LogIn className="size-5" />}
          title="Entre para continuar"
          description="Adotantes acompanham seus pedidos; instituições avaliam os pedidos recebidos."
          action={
            <Button asChild>
              <Link to="/login">Entrar</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return usuario.tipo === "INSTITUICAO" ? (
    <ShelterView usuario={usuario} />
  ) : (
    <AdopterView usuario={usuario} />
  );
}

function PreviewProfileSwitch({ perfil }: { perfil: Perfil }) {
  if (!USE_MOCKS) return null;

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">Visualizar como</span>

      <div className="flex gap-1 rounded-full bg-secondary p-1">
        {(["ADOTANTE", "INSTITUICAO"] as const).map((p) => (
          <button
            key={p}
            onClick={() =>
              setSession(getToken() ?? "token-ficticio", MOCK_USUARIOS[p])
            }
            className={cn(
              "rounded-full px-3 py-1 font-medium transition-colors",
              perfil === p
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground",
            )}
          >
            {p === "ADOTANTE" ? "Adotante" : "Instituição"}
          </button>
        ))}
      </div>
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }, (_, i) => (
        <Skeleton key={i} className="h-28 w-full rounded-2xl" />
      ))}
    </div>
  );
}

function AdopterView({ usuario }: { usuario: Usuario }) {
  const { data, isLoading } = useQuery({
    queryKey: ["solicitacoes", "minhas", usuario.id_usuario],
    queryFn: () => adoptionsService.listMine(usuario),
  });

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Adotante"
        title="Minhas solicitações"
        description="Acompanhe o andamento dos seus pedidos de adoção."
        actions={<PreviewProfileSwitch perfil={usuario.tipo} />}
      />

      <MockNotice className="mb-6" />

      {isLoading ? (
        <ListSkeleton />
      ) : !data?.length ? (
        <EmptyState
          icon={<Inbox className="size-5" />}
          title="Nenhuma solicitação ainda"
          description="Quando você pedir para adotar um animal, o pedido aparece aqui."
          action={
            <Button asChild>
              <Link to="/animais">Ver animais</Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {data.map((s) => (
            <RequestCard
              key={s.id_match}
              solicitacao={s}
              subtitle="Enviada"
            />
          ))}
        </div>
      )}
    </div>
  );
}

const FILTROS: (StatusSolicitacao | "TODAS")[] = [
  "TODAS",
  "PENDENTE",
  "EM_ANDAMENTO",
  "APROVADO",
  "CANCELADO",
];

function ShelterView({ usuario }: { usuario: Usuario }) {
  const queryClient = useQueryClient();

  const [filtro, setFiltro] =
    useState<StatusSolicitacao | "TODAS">("PENDENTE");

  const { data, isLoading } = useQuery({
    queryKey: ["solicitacoes", "recebidas"],
    queryFn: adoptionsService.listReceived,
  });

  const mutation = useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: number;
      status: StatusSolicitacao;
    }) => adoptionsService.updateStatus(id, status),

    onSuccess: (s) => {
      toast.success(
        `Solicitação de ${s.adotante.nome} ${STATUS_LABEL[s.status].toLowerCase()}.`,
      );

      queryClient.invalidateQueries({
        queryKey: ["solicitacoes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["animais-aprovados"],
      });

      queryClient.invalidateQueries({
        queryKey: ["animais"],
      });
    },

    onError: (err) => toast.error(err.message),
  });

  const lista = useMemo(
    () =>
      (data ?? []).filter(
        (s) => filtro === "TODAS" || s.status === filtro,
      ),
    [data, filtro],
  );

  const pendentes = (data ?? []).filter(
    (s) => s.status === "PENDENTE",
  ).length;

  return (
    <div className="container-page">
      <PageHeader
        eyebrow={usuario.nome}
        title="Solicitações recebidas"
        description={`${pendentes} ${pendentes === 1 ? "pedido aguarda" : "pedidos aguardam"} sua avaliação.`}
        actions={<PreviewProfileSwitch perfil={usuario.tipo} />}
      />

      <MockNotice className="mb-6" />

      <div className="mb-6 flex w-fit flex-wrap gap-1 rounded-full bg-secondary p-1">
        {FILTROS.map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              filtro === f
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground",
            )}
          >
            {f === "TODAS" ? "Todas" : STATUS_LABEL[f]}
          </button>
        ))}
      </div>

      {isLoading ? (
        <ListSkeleton />
      ) : lista.length === 0 ? (
        <EmptyState
          icon={<Inbox className="size-5" />}
          title="Nada por aqui"
          description="Nenhuma solicitação com esse status."
        />
      ) : (
        <div className="space-y-3">
          {lista.map((s) => (
            <RequestCard
              key={s.id_match}
              solicitacao={s}
              subtitle={s.adotante.nome}
              actions={
                s.status === "PENDENTE" ? (
                  <>
                    <Button
                      size="sm"
                      variant="success"
                      disabled={mutation.isPending}
                      onClick={() =>
                        mutation.mutate({
                          id: s.id_match,
                          status: "APROVADO",
                        })
                      }
                    >
                      <Check /> Aprovar
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      disabled={mutation.isPending}
                      onClick={() =>
                        mutation.mutate({
                          id: s.id_match,
                          status: "CANCELADO",
                        })
                      }
                    >
                      <X /> Cancelar
                    </Button>
                  </>
                ) : null
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
