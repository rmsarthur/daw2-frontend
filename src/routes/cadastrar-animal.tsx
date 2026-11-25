import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PawPrint } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/common/PageHeader";
import { useUsuario } from "@/hooks/use-session";
import { animalsService } from "@/services/animals.service";

export const Route = createFileRoute("/cadastrar-animal")({
  head: () => ({
    meta: [
      { title: "Cadastrar animal — Match Adoção" },
      {
        name: "description",
        content: "Cadastre um animal para adoção.",
      },
    ],
  }),
  component: CadastrarAnimalPage,
});

function CadastrarAnimalPage() {
  const usuario = useUsuario();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: animalsService.create,

    onSuccess: () => {
      toast.success("Animal cadastrado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ["animais"] });
      navigate({ to: "/animais" });
    },

    onError: (error: Error) => {
      toast.error(error.message || "Não foi possível cadastrar o animal.");
    },
  });

  function cadastrarAnimal(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!usuario?.id_instituicao) {
      toast.error("Sua conta não está vinculada a uma instituição.");
      return;
    }

    const formData = new FormData(event.currentTarget);

    const dados = {
      tipo: String(formData.get("tipo")),
      id_instituicao: usuario.id_instituicao,
      raca: String(formData.get("raca") || "").trim() || null,
      data_nascimento:
        String(formData.get("data_nascimento") || "") || null,
      detalhes: String(formData.get("detalhes") || "").trim() || null,
      foto: String(formData.get("foto") || "").trim() || null,
    };

    mutation.mutate(dados);
  }

  if (!usuario) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-semibold">Acesso restrito</h1>
        <p className="mt-3 text-muted-foreground">
          Entre na sua conta para cadastrar animais.
        </p>
        <Button asChild className="mt-6">
          <Link to="/login">Ir para o login</Link>
        </Button>
      </div>
    );
  }

  if (usuario.tipo !== "INSTITUICAO") {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-semibold">Acesso não autorizado</h1>
        <p className="mt-3 text-muted-foreground">
          Somente usuários de instituições podem cadastrar animais nesta página.
        </p>
        <Button asChild className="mt-6">
          <Link to="/">Voltar ao início</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Área da instituição"
        title="Cadastrar animal"
        description="Preencha os dados do animal que sua instituição deseja disponibilizar para adoção."
      />

      <div className="mx-auto mb-16 max-w-2xl rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-secondary p-3">
            <PawPrint className="size-6 text-primary" />
          </div>

          <div>
            <h2 className="font-semibold">Informações do animal</h2>
            <p className="text-sm text-muted-foreground">
              Os campos marcados com * são obrigatórios.
            </p>
          </div>
        </div>

        <form onSubmit={cadastrarAnimal} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="tipo">Tipo de animal *</Label>
            <select
              id="tipo"
              name="tipo"
              required
              defaultValue=""
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="" disabled>
                Selecione o tipo
              </option>
              <option value="CACHORRO">Cachorro</option>
              <option value="GATO">Gato</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="raca">Raça</Label>
            <Input
              id="raca"
              name="raca"
              placeholder="Ex.: Labrador, Siamês, SRD"
              maxLength={100}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="data_nascimento">Data de nascimento</Label>
            <Input
              id="data_nascimento"
              name="data_nascimento"
              type="date"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="detalhes">Detalhes</Label>
            <textarea
              id="detalhes"
              name="detalhes"
              rows={4}
              placeholder="Conte um pouco sobre o animal, seu comportamento e suas características."
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="foto">Foto (opcional)</Label>
            <Input
              id="foto"
              name="foto"
              type="url"
              placeholder="https://exemplo.com/foto.jpg"
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground">
              Informe o endereço de uma imagem disponível na internet.
            </p>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Cadastrando..." : "Cadastrar animal"}
          </Button>
        </form>
      </div>
    </div>
  );
}