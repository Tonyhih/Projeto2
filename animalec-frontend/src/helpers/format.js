// Funções de formatação usadas em vários componentes

const pad = (n) => String(n).padStart(2, "0");

// 2019-11-28T22:24:17.772Z -> 2019-11-28 22:24:17
export function formatDate(date) {
  if (!date) return "";
  const d = new Date(Date.parse(date));
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}:${pad(d.getSeconds())}`;
}

// 2026-01-01T00:00:00Z -> 01/01/2026
export function formatDay(date) {
  if (!date) return "";
  const d = new Date(date);
  return `${pad(d.getUTCDate())}/${pad(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}

// Valor para <input type="date"> (yyyy-mm-dd)
export function toInputDate(date) {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
}

// 5000 -> 5 000,00 €
export function formatEuro(value) {
  if (value === null || value === undefined || value === "") return "—";
  return Number(value).toLocaleString("pt-PT", { style: "currency", currency: "EUR" });
}

// Escapa texto antes de o colocar em HTML (janelas $fire)
export function escapeHtml(text = "") {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const GROUPS = ["anfíbio", "ave", "mamífero", "peixe", "réptil", "invertebrado"];
