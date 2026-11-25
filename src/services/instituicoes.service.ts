
import type { Instituicao } from "@/types";
import { USE_MOCKS } from "./config";
import { apiFetch, mockDelay } from "./http";

export interface CriarInstituicaoRequest {
  cnpj: string;
  razao_social: string;
  endereco: string;
  foto?: string;
}

export const instituicoesService = {
  async list(): Promise<Instituicao[]> {
    if (USE_MOCKS) {
      return mockDelay([]);
    }

    return apiFetch<Instituicao[]>("/instituicoes");
  },

  async create(
    dados: CriarInstituicaoRequest,
  ): Promise<Instituicao> {
    if (USE_MOCKS) {
      throw new Error(
        "O cadastro de instituições exige a conexão com o backend.",
      );
    }

    return apiFetch<Instituicao>("/instituicoes", {
      method: "POST",
      body: dados,
    });
  },
};
