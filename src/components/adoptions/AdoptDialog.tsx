
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { adoptionsService } from "@/services/adoptions.service";
import type { Animal, Usuario } from "@/types";

export function AdoptDialog({
  animal,
  usuario,
  onOpenChange,
}: {
  animal: Animal | null;
  usuario: Usuario;
  onOpenChange: (open: boolean) => void;
}) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => {
      if (!animal) {
        throw new Error("Nenhum animal selecionado.");
      }

      return adoptionsService.create(
        animal.id_animal,
        usuario
      );
    },
    onSuccess: () => {
      toast.success(`Solicitação para ${animal?.tipo} enviada!`);
      queryClient.invalidateQueries({ queryKey: ["solicitacoes"] });
      onOpenChange(false);
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <Dialog open={animal !== null} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            Adotar {animal?.tipo}
          </DialogTitle>

          <DialogDescription>
            Confirme seu interesse em adotar este animal.
            Seus dados de cadastro serão utilizados na solicitação.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
          >
            Cancelar
          </Button>

          <Button
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending || !animal}
          >
            {mutation.isPending && (
              <Loader2 className="animate-spin" />
            )}
            Enviar solicitação
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
