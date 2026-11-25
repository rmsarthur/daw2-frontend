
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Building2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/common/PageHeader";
import { useUsuario } from "@/hooks/use-session";
import { instituicoesService } from "@/services/instituicoes.service";

export const Route = createFileRoute("/instituicoes")({
  head: () => ({
    meta: [
      { title: "Cadastrar instituição — Match Adoção" },
      {
        name: "description",
        content: "Cadastre uma instituição de proteção animal.",
      },
    ],
  }),
  component: InstituicoesPage,
});

function InstituicoesPage() {
  const usuario = useUsuario();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: instituicoesService.create,

    onSuccess: () => {
      toast.success("Instituição cadastrada com sucesso!");
      queryClient.invalidateQueries({ queryKey: ["instituicoes"] });

      const form = document.getElementById(
        "form-instituicao",
      ) as HTMLFormElement | null;

      form?.reset();
    },

    onError: (error: Error) => {
      toast.error(error.message || "Não foi possível cadastrar a instituição.");
    },
  });

  function cadastrarInstituicao(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const foto = String(formData.get("foto") || "").trim();

const dados = {
  cnpj: String(formData.get("cnpj")).replace(/\D/g, ""),
  razao_social: String(formData.get("razao_social")).trim(),
  endereco: String(formData.get("endereco")).trim(),
  ...(foto ? { foto } : {}),
};

    if (dados.cnpj.length !== 14) {
      toast.error("O CNPJ deve conter 14 números.");
      return;
    }

    mutation.mutate(dados);
  }

  if (!usuario) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-semibold">
          Acesso restrito
        </h1>
        <p className="mt-3 text-muted-foreground">
          Entre na sua conta para acessar esta página.
        </p>
        <Button asChild className="mt-6">
          <Link to="/login">Ir para o login</Link>
        </Button>
      </div>
    );
  }

  if (usuario.tipo !== "ADMIN") {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-semibold">
          Acesso não autorizado
        </h1>
        <p className="mt-3 text-muted-foreground">
          Somente administradores podem cadastrar instituições.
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
        eyebrow="Administração"
        title="Cadastrar instituição"
        description="Cadastre uma instituição de proteção animal para que ela possa gerenciar seus animais."
      />

      <div className="mx-auto mb-16 max-w-2xl rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-secondary p-3">
            <Building2 className="size-6 text-primary" />
          </div>

          <div>
            <h2 className="font-semibold">
              Dados da instituição
            </h2>
            <p className="text-sm text-muted-foreground">
              Preencha as informações abaixo.
            </p>
          </div>
        </div>

        <form
          id="form-instituicao"
          onSubmit={cadastrarInstituicao}
          className="space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="razao_social">
              Razão social *
            </Label>
            <Input
              id="razao_social"
              name="razao_social"
              placeholder="Ex.: Instituto Patas Felizes"
              maxLength={200}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cnpj">
              CNPJ *
            </Label>
            <Input
              id="cnpj"
              name="cnpj"
              placeholder="Somente números ou com pontuação"
              maxLength={18}
              required
            />
            <p className="text-xs text-muted-foreground">
              Informe os 14 números do CNPJ.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="endereco">
              Endereço *
            </Label>
            <Input
              id="endereco"
              name="endereco"
              placeholder="Rua, número, bairro, cidade"
              maxLength={255}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="foto">
              Foto ou logotipo (opcional)
            </Label>
            <Input
              id="foto"
              name="foto"
              type="url"
              placeholder="https://exemplo.com/imagem.jpg"
              maxLength={500}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={mutation.isPending}
          >
            {mutation.isPending
              ? "Cadastrando..."
              : "Cadastrar instituição"}
          </Button>
        </form>
      </div>
    </div>
  );
}
