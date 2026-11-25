
import type {
  SolicitacaoAdocao,
  StatusSolicitacao,
  Usuario,
} from "@/types";

import { USE_MOCKS } from "./config";
import { apiFetch, mockDelay } from "./http";
import { MOCK_ANIMAIS } from "@/mocks/animais";
import { MOCK_SOLICITACOES } from "@/mocks/solicitacoes";

let mockStore: SolicitacaoAdocao[] = structuredClone(MOCK_SOLICITACOES);

export const adoptionsService = {
  async listMine(usuario: Usuario): Promise<SolicitacaoAdocao[]> {
    if (USE_MOCKS) {
      if (!usuario.id_adotante) {
        return mockDelay([]);
      }

      return mockDelay(
        mockStore.filter(
          (solicitacao) =>
            solicitacao.id_adotante === usuario.id_adotante
        )
      );
    }

    return apiFetch<SolicitacaoAdocao[]>("/matches");
  },

  async listReceived(): Promise<SolicitacaoAdocao[]> {
    if (USE_MOCKS) {
      return mockDelay(mockStore);
    }

    return apiFetch<SolicitacaoAdocao[]>("/matches");
  },

  async listApprovedAnimalIds(): Promise<number[]> {
    if (USE_MOCKS) {
      return mockDelay(
        mockStore
          .filter((solicitacao) => solicitacao.status === "APROVADO")
          .map((solicitacao) => solicitacao.id_animal)
      );
    }

    return apiFetch<number[]>("/matches/animais-aprovados");
  },

  async create(
    animalId: number,
    usuario: Usuario
  ): Promise<SolicitacaoAdocao> {
    if (USE_MOCKS) {
      const animal = MOCK_ANIMAIS.find(
        (a) => a.id_animal === animalId
      );

      if (!animal) {
        throw new Error("Animal não encontrado");
      }

      if (!usuario.id_adotante) {
        throw new Error("Usuário não vinculado a um adotante");
      }

      const nova: SolicitacaoAdocao = {
        id_match: Date.now(),
        id_adotante: usuario.id_adotante,
        id_animal: animal.id_animal,
        data_pedido: new Date().toISOString(),
        animal: {
          id_animal: animal.id_animal,
          raca: animal.raca,
          tipo: animal.tipo,
          data_nascimento: animal.data_nascimento,
          detalhes: animal.detalhes,
          foto: animal.foto,
          id_instituicao: animal.id_instituicao,
        },
        adotante: {
          id_adotante: usuario.id_adotante,
          cpf: "00000000000",
          nome: usuario.nome,
          endereco: "Endereço não informado",
          tipo_residencia: "OUTRO",
          possui_animais: false,
          quantidade_animais: 0,
          tipos_animais: null,
          id_usuario: usuario.id_usuario,
        },
        status: "PENDENTE",
      };

      mockStore = [nova, ...mockStore];

      return mockDelay(nova);
    }

    return apiFetch<SolicitacaoAdocao>("/matches", {
      method: "POST",
      body: {
        id_animal: animalId,
      },
    });
  },

  async updateStatus(
    id: number,
    status: StatusSolicitacao
  ): Promise<SolicitacaoAdocao> {
    if (USE_MOCKS) {
      mockStore = mockStore.map((solicitacao) =>
        solicitacao.id_match === id
          ? { ...solicitacao, status }
          : solicitacao
      );

      const atualizada = mockStore.find(
        (solicitacao) => solicitacao.id_match === id
      );

      if (!atualizada) {
        throw new Error("Solicitação não encontrada");
      }

      return mockDelay(atualizada);
    }

    return apiFetch<SolicitacaoAdocao>(
      `/matches/${id}/status`,
      {
        method: "PATCH",
        body: { status },
      }
    );
  },
};
