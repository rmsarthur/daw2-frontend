
import type { Perfil, Usuario } from "@/types";


export const MOCK_USUARIOS: Record<Perfil, Usuario> = {
  ADMIN: {
    id_usuario: 1,
    id_adotante: null,
    id_instituicao: null,
    nome: "Administrador",
    email: "admin@email.com",
    tipo: "ADMIN",
  },

  INSTITUICAO: {
    id_usuario: 2,
    id_adotante: null,
    id_instituicao: 1,
    nome: "Abrigo Patas Unidas",
    email: "contato@patasunidas.org",
    tipo: "INSTITUICAO",
  },

  ADOTANTE: {
    id_usuario: 3,
    id_adotante: 1,
    id_instituicao: null,
    nome: "Marina Costa",
    email: "marina@email.com",
    tipo: "ADOTANTE",
  },
};
