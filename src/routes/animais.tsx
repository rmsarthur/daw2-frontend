
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { PawPrint, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/common/PageHeader";
import { MockNotice } from "@/components/common/MockNotice";
import { EmptyState } from "@/components/common/EmptyState";
import { AnimalCard } from "@/components/animals/AnimalCard";
import { AnimalCardSkeleton } from "@/components/animals/AnimalCardSkeleton";
import { AdoptDialog } from "@/components/adoptions/AdoptDialog";
import { animalsService } from "@/services/animals.service";
import { adoptionsService } from "@/services/adoptions.service";
import { useUsuario } from "@/hooks/use-session";
import type { AnimalComInstituicao } from "@/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/animais")({
  head: () => ({
    meta: [
      { title: "Animais para adoção — Match Adoção" },
      {
        name: "description",
        content:
          "Veja cães e gatos disponíveis para adoção e envie sua solicitação.",
      },
      { property: "og:title", content: "Animais para adoção — Match Adoção" },
      {
        property: "og:description",
        content:
          "Veja cães e gatos disponíveis para adoção e envie sua solicitação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnimalsPage,
});

const FILTROS = [
  { value: "TODOS", label: "Todos" },
  { value: "CACHORRO", label: "Cães" },
  { value: "GATO", label: "Gatos" },
];

function AnimalsPage() {
  const navigate = useNavigate();
  const usuario = useUsuario();

  const [especie, setEspecie] = useState("TODOS");
  const [busca, setBusca] = useState("");
  const [selecionado, setSelecionado] =
    useState<AnimalComInstituicao | null>(null);

  const {
    data: animais,
    isLoading: carregandoAnimais,
    isError: erroAnimais,
  } = useQuery({
    queryKey: ["animais"],
    queryFn: animalsService.list,
  });

  const {
    data: animaisAprovados,
    isLoading: carregandoAprovados,
    isError: erroAprovados,
  } = useQuery({
    queryKey: ["animais-aprovados"],
    queryFn: adoptionsService.listApprovedAnimalIds,
  });

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const idsAprovados = new Set(animaisAprovados ?? []);

    return (animais ?? []).filter((animal) => {
      if (idsAprovados.has(animal.id_animal)) {
        return false;
      }

      const correspondeTipo =
        especie === "TODOS" || animal.tipo === especie;

      const correspondeBusca =
        !termo ||
        animal.tipo.toLowerCase().includes(termo) ||
        (animal.raca?.toLowerCase().includes(termo) ?? false) ||
        animal.instituicao.endereco.toLowerCase().includes(termo) ||
        animal.instituicao.razao_social.toLowerCase().includes(termo);

      return correspondeTipo && correspondeBusca;
    });
  }, [animais, animaisAprovados, especie, busca]);

  const adotar = (animal: AnimalComInstituicao) => {
    if (!usuario) {
      navigate({ to: "/login" });
      return;
    }

    setSelecionado(animal);
  };

  const ehInstituicao = usuario?.tipo === "INSTITUICAO";
  const podeSolicitarAdocao =
    usuario?.tipo === "ADOTANTE" || !usuario;

  const isLoading = carregandoAnimais || carregandoAprovados;
  const isError = erroAnimais || erroAprovados;

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Adoção"
        title="Animais disponíveis"
        description="Conheça os animais cadastrados pelas instituições e encontre seu novo companheiro."
      />

      <MockNotice className="mb-6" />

      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1 rounded-full bg-secondary p-1">
          {FILTROS.map((f) => (
            <button
              key={f.value}
              onClick={() => setEspecie(f.value)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                especie === f.value
                  ? "bg-card text-foreground shadow-soft"
                  : "text-muted-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Buscar por tipo, raça ou instituição"
            className="rounded-full pl-10"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      {isError ? (
        <EmptyState
          icon={<PawPrint className="size-5" />}
          title="Não foi possível carregar"
          description="Verifique se o backend está rodando em VITE_API_URL."
        />
      ) : isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <AnimalCardSkeleton key={i} />
          ))}
        </div>
      ) : filtrados.length === 0 ? (
        <EmptyState
          icon={<PawPrint className="size-5" />}
          title="Nenhum animal encontrado"
          description="Não há animais disponíveis para os filtros selecionados."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((animal) => (
            <AnimalCard
              key={animal.id_animal}
              animal={animal}
              action={
                ehInstituicao ? null : podeSolicitarAdocao ? (
                  <Button
                    className="w-full"
                    onClick={() => adotar(animal)}
                  >
                    Quero adotar
                  </Button>
                ) : null
              }
            />
          ))}
        </div>
      )}

      {usuario?.tipo === "ADOTANTE" && (
        <AdoptDialog
          animal={selecionado}
          usuario={usuario}
          onOpenChange={(open) => !open && setSelecionado(null)}
        />
      )}
    </div>
  );
}
