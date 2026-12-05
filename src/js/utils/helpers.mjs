export function qs(selector) {
  return document.querySelector(selector);
}

export function parseBRL(text) {
  return Number(
    text.replace("R$", "").replace(/\./g, "").replace(",", ".").trim(),
  );
}

export function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatBRLShort(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

const MONTHS = {
  janeiro: "January",
  fevereiro: "February",
  março: "March",
  abril: "April",
  maio: "May",
  junho: "June",
  julho: "July",
  agosto: "August",
  setembro: "September",
  outubro: "October",
  novembro: "November",
  dezembro: "December",
};

export function translateFipeMonth(text) {
  const parts = text.trim().toLowerCase().split(" de ");
  const month = MONTHS[parts[0]];
  return month ? `${month} ${parts[1]}` : text.trim();
}

export function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
