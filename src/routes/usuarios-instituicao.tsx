import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/common/PageHeader";
import { useUsuario } from "@/hooks/use-session";
import { authService } from "@/services/auth.service";
import { instituicoesService } from "@/services/instituicoes.service";

export const Route = createFileRoute("/usuarios-instituicao")({
  head: () => ({
    meta: [
      { title: "Cadastrar usuário de instituição — Match Adoção" },
      {
        name: "description",
        content: "Cadastre o acesso de uma instituição ao sistema.",
      },
    ],
  }),
  component: UsuariosInstituicaoPage,
});

function UsuariosInstituicaoPage() {
  const usuario = useUsuario();
  const queryClient = useQueryClient();

  const instituicoesQuery = useQuery({
    queryKey: ["instituicoes"],
    queryFn: instituicoesService.list,
    enabled: usuario?.tipo === "ADMIN",
  });

  const mutation = useMutation({
    mutationFn: authService.registrarInstituicao,

    onSuccess: () => {
      toast.success("Usuário da instituição cadastrado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ["usuarios-instituicao"] });

      const form = document.getElementById(
        "form-usuario-instituicao",
      ) as HTMLFormElement | null;

      form?.reset();
    },

    onError: (error: Error) => {
      toast.error(error.message || "Não foi possível cadastrar o usuário.");
    },
  });

  function cadastrarUsuario(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const dados = {
      nome: String(formData.get("nome")).trim(),
      email: String(formData.get("email")).trim(),
      senha: String(formData.get("senha")),
      id_instituicao: Number(formData.get("id_instituicao")),
    };

    if (!dados.id_instituicao || dados.id_instituicao <= 0) {
      toast.error("Selecione uma instituição válida.");
      return;
    }

    mutation.mutate(dados);
  }

  if (!usuario) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-semibold">Acesso restrito</h1>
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
        <h1 className="text-2xl font-semibold">Acesso não autorizado</h1>
        <p className="mt-3 text-muted-foreground">
          Somente administradores podem cadastrar usuários de instituições.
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
        title="Cadastrar usuário de instituição"
        description="Crie uma conta para que os responsáveis pela instituição possam acessar o sistema e cadastrar animais."
      />

      <div className="mx-auto mb-16 max-w-2xl rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-secondary p-3">
            <UserPlus className="size-6 text-primary" />
          </div>

          <div>
            <h2 className="font-semibold">Dados de acesso</h2>
            <p className="text-sm text-muted-foreground">
              Preencha os dados da conta e selecione a instituição.
            </p>
          </div>
        </div>

        {instituicoesQuery.isLoading ? (
          <p className="text-sm text-muted-foreground">
            Carregando instituições...
          </p>
        ) : instituicoesQuery.isError ? (
          <div className="space-y-3">
            <p className="text-sm text-destructive">
              Não foi possível carregar as instituições.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => instituicoesQuery.refetch()}
            >
              Tentar novamente
            </Button>
          </div>
        ) : instituicoesQuery.data?.length === 0 ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Nenhuma instituição cadastrada. Cadastre uma instituição antes
              de criar seu usuário.
            </p>
            <Button asChild>
              <Link to="/instituicoes">Cadastrar instituição</Link>
            </Button>
          </div>
        ) : (
          <form
            id="form-usuario-instituicao"
            onSubmit={cadastrarUsuario}
            className="space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="nome">Nome do responsável *</Label>
              <Input
                id="nome"
                name="nome"
                placeholder="Nome completo"
                maxLength={200}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="responsavel@instituicao.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="senha">Senha *</Label>
              <Input
                id="senha"
                name="senha"
                type="password"
                placeholder="Mínimo de 6 caracteres"
                minLength={6}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="id_instituicao">Instituição *</Label>
              <select
                id="id_instituicao"
                name="id_instituicao"
                required
                defaultValue=""
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="" disabled>
                  Selecione uma instituição
                </option>
                {instituicoesQuery.data?.map((instituicao) => (
                  <option
                    key={instituicao.id_instituicao}
                    value={instituicao.id_instituicao}
                  >
                    {instituicao.razao_social}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={mutation.isPending}
            >
              {mutation.isPending
                ? "Cadastrando..."
                : "Cadastrar usuário"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}