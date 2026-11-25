import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Menu, PawPrint, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useUsuario } from "@/hooks/use-session";
import { authService } from "@/services/auth.service";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/animais", label: "Animais" },
  { to: "/solicitacoes", label: "Solicitações" },
] as const;

export function SiteHeader() {
  const usuario = useUsuario();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const navItems =
    usuario?.tipo === "ADMIN"
      ? [
          ...NAV,
          { to: "/instituicoes" as const, label: "Instituições" },
          {
            to: "/usuarios-instituicao" as const,
            label: "Usuários",
          },
        ]
      : usuario?.tipo === "INSTITUICAO"
        ? [
            ...NAV,
            {
              to: "/cadastrar-animal" as const,
              label: "Cadastrar animal",
            },
          ]
        : NAV;

  const nomeCurto = usuario
    ? usuario.tipo === "INSTITUICAO"
      ? usuario.nome
      : (usuario.nome.split(" ")[0] ?? usuario.nome)
    : "";

  const sair = () => {
    authService.logout();
    setOpen(false);
    navigate({ to: "/login" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
            <PawPrint className="size-4" />
          </span>
          <span className="font-display text-lg font-semibold">
            Match Adoção
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {usuario ? (
            <>
              <span className="text-sm text-muted-foreground">
                Olá,{" "}
                <span className="font-semibold text-foreground">
                  {nomeCurto}
                </span>
              </span>

              <Button variant="ghost" size="sm" onClick={sair}>
                <LogOut /> Sair
              </Button>
            </>
          ) : (
            <Button asChild size="sm">
              <Link to="/login">Entrar</Link>
            </Button>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      <div
        className={cn(
          "border-t border-border/70 md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="container-page flex flex-col gap-1 py-3">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-2 border-t border-border/70 pt-3">
            {usuario ? (
              <Button
                variant="outline"
                className="w-full"
                onClick={sair}
              >
                <LogOut /> Sair ({nomeCurto})
              </Button>
            ) : (
              <Button asChild className="w-full">
                <Link to="/login" onClick={() => setOpen(false)}>
                  Entrar
                </Link>
              </Button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}