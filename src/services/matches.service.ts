
import type {
  SolicitacaoAdocao,
  CriarSolicitacaoRequest,
  AtualizarStatusSolicitacaoRequest,
} from "@/types";

import { USE_MOCKS } from "./config";
import { apiFetch } from "./http";

export const matchesService = {
  async list(): Promise<SolicitacaoAdocao[]> {
    if (USE_MOCKS) {
      return [];
    }

    return apiFetch<SolicitacaoAdocao[]>("/matches");
  },

  async getById(id: number): Promise<SolicitacaoAdocao> {
    if (USE_MOCKS) {
      throw new Error(
        "A consulta de solicitações exige conexão com o backend.",
      );
    }

    return apiFetch<SolicitacaoAdocao>(`/matches/${id}`);
  },

  async create(
    dados: CriarSolicitacaoRequest,
  ): Promise<SolicitacaoAdocao> {
    if (USE_MOCKS) {
      throw new Error(
        "O cadastro de solicitações exige conexão com o backend.",
      );
    }

    return apiFetch<SolicitacaoAdocao>("/matches", {
      method: "POST",
      body: dados,
    });
  },

  async updateStatus(
    id: number,
    dados: AtualizarStatusSolicitacaoRequest,
  ): Promise<SolicitacaoAdocao> {
    if (USE_MOCKS) {
      throw new Error(
        "A atualização de solicitações exige conexão com o backend.",
      );
    }

    return apiFetch<SolicitacaoAdocao>(`/matches/${id}/status`, {
      method: "PATCH",
      body: dados,
    });
  },
};
