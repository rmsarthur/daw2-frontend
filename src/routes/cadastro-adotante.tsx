
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Loader2, PawPrint } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authService } from "@/services/auth.service";

export const Route = createFileRoute("/cadastro-adotante")({
  component: CadastroAdotantePage,
});

function CadastroAdotantePage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [cpf, setCpf] = useState("");
  const [endereco, setEndereco] = useState("");
  const [tipoResidencia, setTipoResidencia] = useState<
    "CASA" | "APARTAMENTO" | "CHACARA" | "OUTRO"
  >("CASA");
  const [possuiAnimais, setPossuiAnimais] = useState(false);
  const [quantidadeAnimais, setQuantidadeAnimais] = useState("0");
  const [tiposAnimais, setTiposAnimais] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cpfLimpo = cpf.replace(/\D/g, "");
    const quantidade = possuiAnimais
      ? Number(quantidadeAnimais)
      : 0;

    if (cpfLimpo.length !== 11) {
      toast.error("Informe um CPF válido com 11 dígitos.");
      return;
    }

    if (possuiAnimais && quantidade < 1) {
      toast.error("Informe quantos animais você possui.");
      return;
    }

    setLoading(true);

    try {
      await authService.registrarAdotante({
        nome: nome.trim(),
        email: email.trim(),
        senha,
        cpf: cpfLimpo,
        endereco: endereco.trim(),
        tipo_residencia: tipoResidencia,
        possui_animais: possuiAnimais,
        quantidade_animais: quantidade,
        ...(tiposAnimais.trim()
          ? { tipos_animais: tiposAnimais.trim() }
          : {}),
      });

      toast.success("Cadastro realizado com sucesso!");
      navigate({ to: "/login" });
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Não foi possível realizar o cadastro.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page flex justify-center py-10 md:py-14">
      <div className="w-full max-w-xl animate-fade-up">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
            <PawPrint className="size-5" />
          </span>

          <h1 className="text-3xl font-semibold">
            Criar conta de adotante
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Preencha seus dados para começar a encontrar seu novo amigo.
          </p>
        </div>

        <form onSubmit={onSubmit} className="card-surface space-y-5 p-6">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome completo</Label>
            <Input
              id="nome"
              required
              maxLength={200}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome completo"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="senha">Senha</Label>
            <Input
              id="senha"
              type="password"
              required
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo de 6 caracteres"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cpf">CPF</Label>
            <Input
              id="cpf"
              required
              maxLength={14}
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              placeholder="000.000.000-00"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="endereco">Endereço</Label>
            <Input
              id="endereco"
              required
              maxLength={255}
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              placeholder="Rua, número, bairro e cidade"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipoResidencia">
              Tipo de residência
            </Label>
            <select
              id="tipoResidencia"
              required
              value={tipoResidencia}
              onChange={(e) =>
                setTipoResidencia(
                  e.target.value as typeof tipoResidencia,
                )
              }
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="CASA">Casa</option>
              <option value="APARTAMENTO">Apartamento</option>
              <option value="CHACARA">Chácara</option>
              <option value="OUTRO">Outro</option>
            </select>
          </div>

          <div className="space-y-3">
            <Label>Você possui animais atualmente?</Label>

            <div className="flex gap-5">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="possuiAnimais"
                  checked={possuiAnimais}
                  onChange={() => {
                    setPossuiAnimais(true);
                    if (quantidadeAnimais === "0") {
                      setQuantidadeAnimais("1");
                    }
                  }}
                />
                Sim
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="possuiAnimais"
                  checked={!possuiAnimais}
                  onChange={() => {
                    setPossuiAnimais(false);
                    setQuantidadeAnimais("0");
                    setTiposAnimais("");
                  }}
                />
                Não
              </label>
            </div>
          </div>

          {possuiAnimais && (
            <>
              <div className="space-y-2">
                <Label htmlFor="quantidadeAnimais">
                  Quantos animais você possui?
                </Label>
                <Input
                  id="quantidadeAnimais"
                  type="number"
                  min={1}
                  step={1}
                  required
                  value={quantidadeAnimais}
                  onChange={(e) =>
                    setQuantidadeAnimais(e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tiposAnimais">
                  Quais animais você possui?
                </Label>
                <Input
                  id="tiposAnimais"
                  value={tiposAnimais}
                  onChange={(e) => setTiposAnimais(e.target.value)}
                  placeholder="Ex.: 2 cachorros e 1 gato"
                />
              </div>
            </>
          )}

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={loading}
          >
            {loading && <Loader2 className="animate-spin" />}
            Criar minha conta
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Já possui uma conta?{" "}
          <Link
            to="/login"
            className="font-semibold text-primary hover:underline"
          >
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
