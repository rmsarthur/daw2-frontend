
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  HeartHandshake,
  Search,
  ClipboardCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { AnimalCard } from "@/components/animals/AnimalCard";
import { AnimalCardSkeleton } from "@/components/animals/AnimalCardSkeleton";
import { animalsService } from "@/services/animals.service";

import heroDog from "@/assets/animal-dog-1.jpg";
import heroCat from "@/assets/animal-cat-2.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Match Adoção — Encontre seu novo melhor amigo" },
      {
        name: "description",
        content:
          "Conheça cães e gatos cadastrados por instituições e acompanhe seu pedido de adoção em um só lugar.",
      },
      {
        property: "og:title",
        content: "Match Adoção — Encontre seu novo melhor amigo",
      },
      {
        property: "og:description",
        content:
          "Conheça cães e gatos cadastrados por instituições e acompanhe seu pedido de adoção em um só lugar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const PASSOS = [
  {
    icon: Search,
    titulo: "Conheça",
    texto: "Veja os animais cadastrados pelas instituições.",
  },
  {
    icon: HeartHandshake,
    titulo: "Solicite",
    texto: "Envie uma solicitação de adoção.",
  },
  {
    icon: ClipboardCheck,
    titulo: "Acompanhe",
    texto: "Acompanhe o status da sua solicitação.",
  },
];

function HomePage() {
  const { data: animais, isLoading } = useQuery({
    queryKey: ["animais"],
    queryFn: animalsService.list,
  });

  const destaques = (animais ?? []).slice(0, 3);

  return (
    <>
      <section className="container-page grid items-center gap-10 pb-16 pt-12 md:grid-cols-2 md:pt-20">
        <div className="animate-fade-up">
          <p className="mb-4 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            Adoção responsável
          </p>

          <h1 className="text-4xl font-semibold leading-[1.05] md:text-6xl">
            Um match que muda{" "}
            <span className="italic text-primary">
              duas vidas.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Encontre cães e gatos esperando por um lar e acompanhe seu
            pedido de adoção do início ao fim.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/animais">
                Ver animais <ArrowRight />
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline">
              <Link to="/solicitacoes">
                Minhas solicitações
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4">
          <img
            src={heroDog}
            alt="Cachorro caramelo sorrindo"
            className="aspect-[3/4] w-full rounded-3xl object-cover shadow-lift"
          />

          <img
            src={heroCat}
            alt="Gato laranja deitado"
            className="mt-12 aspect-[3/4] w-full rounded-3xl object-cover shadow-lift"
          />
        </div>
      </section>

      <section className="container-page">
        <div className="grid gap-4 sm:grid-cols-3">
          {PASSOS.map(({ icon: Icon, titulo, texto }, i) => (
            <div key={titulo} className="card-surface p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-secondary text-primary">
                  <Icon className="size-5" />
                </span>

                <span className="text-xs font-semibold text-muted-foreground">
                  0{i + 1}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-semibold">
                {titulo}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {texto}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-20">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Esperando por você
          </h2>

          <Link
            to="/animais"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Ver todos
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }, (_, i) => (
                <AnimalCardSkeleton key={i} />
              ))
            : destaques.map((animal) => (
                <AnimalCard
                  key={animal.id_animal}
                  animal={animal}
                />
              ))}
        </div>
      </section>
    </>
  );
}
