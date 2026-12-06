// Serviço de autenticação (pedidos à API com fetch, como no livro)
import { API_URL } from "./config";
import { handleResponses } from "./api";

export const authService = {
  // POST /auth — o token vem no cabeçalho Authorization e o perfil em body
  async login(payload) {
    const response = await fetch(`${API_URL}/auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });
    if (response.ok) {
      const data = await response.json();
      const token = response.headers.get("Authorization");
      const profile = data.body;
      return { token, profile };
    } else {
      const data = await response.json().catch(() => ({}));
      throw Error(data.message || handleResponses(response.status));
    }
  },

  // POST /users — registo de um novo utilizador
  async register(payload) {
    const response = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });
    if (response.ok) {
      const data = await response.json();
      return data.body;
    } else {
      const data = await response.json().catch(() => ({}));
      throw Error(data.message || handleResponses(response.status));
    }
  },
};

export default authService;
