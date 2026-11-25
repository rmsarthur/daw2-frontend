
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Loader2, PawPrint } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MockNotice } from "@/components/common/MockNotice";
import { authService } from "@/services/auth.service";
import { USE_MOCKS } from "@/services/config";
import type { Perfil } from "@/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Entrar — Match Adoção" },
      {
        name: "description",
        content: "Acesse sua conta no Match Adoção para acompanhar adoções.",
      },
      { property: "og:title", content: "Entrar — Match Adoção" },
      {
        property: "og:description",
        content: "Acesse sua conta no Match Adoção para acompanhar adoções.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [perfilDemo, setPerfilDemo] = useState<Perfil>("ADOTANTE");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { usuario } = await authService.login(
        { email, senha },
        perfilDemo,
      );

      toast.success(`Bem-vindo(a), ${usuario.nome.split(" ")[0]}!`);
      navigate({ to: "/solicitacoes" });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Não foi possível entrar.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page flex justify-center py-14 md:py-20">
      <div className="w-full max-w-sm animate-fade-up">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
            <PawPrint className="size-5" />
          </span>

          <h1 className="text-3xl font-semibold">Entrar</h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Acesse para solicitar e acompanhar adoções.
          </p>
        </div>

        <form onSubmit={onSubmit} className="card-surface space-y-5 p-6">
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>

            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="voce@email.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="senha">Senha</Label>

            <Input
              id="senha"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </div>

          {USE_MOCKS && (
            <div className="space-y-2">
              <Label>Entrar como (prévia)</Label>

              <div className="grid grid-cols-2 gap-1 rounded-full bg-secondary p-1">
                {(["ADOTANTE", "INSTITUICAO"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPerfilDemo(p)}
                    className={cn(
                      "rounded-full py-1.5 text-sm font-medium transition-colors",
                      perfilDemo === p
                        ? "bg-card text-foreground shadow-soft"
                        : "text-muted-foreground",
                    )}
                  >
                    {p === "ADOTANTE" ? "Adotante" : "Instituição"}
                  </button>
                ))}
              </div>
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={loading}
          >
            {loading && <Loader2 className="animate-spin" />}
            Entrar
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
  Ainda não tem uma conta?{" "}
  <Link
    to="/cadastro-adotante"
    className="font-semibold text-primary hover:underline"
  >
    Cadastre-se como adotante
  </Link>
</p>

        <MockNotice className="mt-4" />

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Quer só olhar?{" "}
          <Link
            to="/animais"
            className="font-semibold text-primary hover:underline"
          >
            Ver animais disponíveis
          </Link>
        </p>
      </div>
    </div>
  );
}
