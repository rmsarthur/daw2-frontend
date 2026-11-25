import type { Animal, AnimalComInstituicao } from "@/types";
import { ENDPOINTS, USE_MOCKS } from "./config";
import { apiFetch, mockDelay } from "./http";
import { MOCK_ANIMAIS } from "@/mocks/animais";

export interface CriarAnimalRequest {
  raca?: string | null;
  tipo: string;
  data_nascimento?: string | null;
  detalhes?: string | null;
  foto?: string | null;
  id_instituicao: number;
}

export const animalsService = {
  async list(): Promise<AnimalComInstituicao[]> {
    if (USE_MOCKS) {
      return mockDelay(MOCK_ANIMAIS);
    }

    return apiFetch<AnimalComInstituicao[]>(ENDPOINTS.animais);
  },

  async getById(id: number): Promise<AnimalComInstituicao | undefined> {
    if (USE_MOCKS) {
      return mockDelay(
        MOCK_ANIMAIS.find((animal) => animal.id_animal === id),
      );
    }

    return apiFetch<AnimalComInstituicao>(ENDPOINTS.animal(id));
  },

  async create(dados: CriarAnimalRequest): Promise<Animal> {
    if (USE_MOCKS) {
      throw new Error(
        "O cadastro de animais exige conexão com o backend.",
      );
    }

    return apiFetch<Animal>(ENDPOINTS.animais, {
      method: "POST",
      body: dados,
    });
  },
};