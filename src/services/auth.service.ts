
import type { LoginRequest, LoginResponse, Perfil } from "@/types";
import { ENDPOINTS, USE_MOCKS } from "./config";
import { apiFetch, mockDelay } from "./http";
import { clearSession, setSession } from "./session";
import { MOCK_USUARIOS } from "@/mocks/usuarios";

export interface RegistrarInstituicaoRequest {
  nome: string;
  email: string;
  senha: string;
  id_instituicao: number;
}

export interface RegistrarAdotanteRequest {
  nome: string;
  email: string;
  senha: string;
  cpf: string;
  endereco: string;
  tipo_residencia: "CASA" | "APARTAMENTO" | "CHACARA" | "OUTRO";
  possui_animais: boolean;
  quantidade_animais: number;
  tipos_animais?: string;
}

export interface RegistrarAdotanteResponse {
  id_usuario: number;
  id_adotante: number;
  nome: string;
  email: string;
  tipo: "ADOTANTE";
}

export const authService = {
  async login(
    credentials: LoginRequest,
    perfilDemo: Perfil = "ADOTANTE",
  ): Promise<LoginResponse> {
    let result: LoginResponse;

    if (USE_MOCKS) {
      result = await mockDelay({
        token: "token-ficticio",
        usuario: MOCK_USUARIOS[perfilDemo],
      });
    } else {
      result = await apiFetch<LoginResponse>(ENDPOINTS.login, {
        method: "POST",
        auth: false,
        body: credentials,
      });
    }

    setSession(result.token, result.usuario);
    return result;
  },

  async registrarInstituicao(
    dados: RegistrarInstituicaoRequest,
  ): Promise<unknown> {
    if (USE_MOCKS) {
      throw new Error(
        "O cadastro de usuários de instituições exige conexão com o backend.",
      );
    }

    return apiFetch<unknown>("/auth/registrar-instituicao", {
      method: "POST",
      body: dados,
    });
  },

  async registrarAdotante(
    dados: RegistrarAdotanteRequest,
  ): Promise<RegistrarAdotanteResponse> {
    if (USE_MOCKS) {
      throw new Error(
        "O cadastro de adotantes exige conexão com o backend.",
      );
    }

    return apiFetch<RegistrarAdotanteResponse>(
      "/auth/registrar-adotante",
      {
        method: "POST",
        auth: false,
        body: dados,
      },
    );
  },

  logout() {
    clearSession();
  },
};
