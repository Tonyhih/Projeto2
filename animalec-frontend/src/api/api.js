// Funções comuns a todos os serviços que comunicam com a API
import { API_URL, STORAGE_ACCESS_TOKEN } from "./config";

// Cabeçalho Authorization com o token guardado (se existir)
export function authHeader() {
  const token = localStorage.getItem(STORAGE_ACCESS_TOKEN) || sessionStorage.getItem(STORAGE_ACCESS_TOKEN);
  return token ? { Authorization: token } : {};
}

// Mensagens em português para os códigos HTTP de erro
export function handleResponses(code) {
  const messages = {
    400: "Dados inválidos",
    401: "Não autorizado: inicia sessão novamente",
    403: "Não tens permissão para esta operação",
    404: "Recurso não encontrado",
    406: "Dados do utilizador existentes",
    409: "Registo duplicado",
    500: "Erro no servidor",
  };
  return messages[code] || `Erro inesperado (${code})`;
}

// Pedido genérico à API com fetch.
// Devolve a propriedade "body" da resposta ou lança um Error com a mensagem do servidor.
export async function request(method, path, payload) {
  const options = {
    method,
    headers: { ...authHeader() },
  };
  if (payload !== undefined) {
    options.headers["Content-Type"] = "application/json; charset=utf-8";
    options.body = JSON.stringify(payload);
  }

  const response = await fetch(`${API_URL}${path}`, options);
  if (response.status === 204) return null;

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  if (response.ok) return data ? data.body : null;
  throw Error((data && data.message) || handleResponses(response.status));
}

// Converte um objeto de filtros em query string (?nivel=Ouro&ativo=true)
export function toQuery(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== "" && value !== null && value !== undefined) params.append(key, value);
  });
  const query = params.toString();
  return query ? `?${query}` : "";
}

// Os dados de teste guardam URLs absolutos; um URL relativo (/img/...) é servido pelo back-end
export function mediaUrl(url) {
  if (!url) return "";
  return url.startsWith("/") ? `${API_URL}${url}` : url;
}
