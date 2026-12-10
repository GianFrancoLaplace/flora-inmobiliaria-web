import type { PropertyPrice } from "./types";

export const TYPE_LABELS: Record<string, string> = {
  casa: "Casa",
  departamento: "Departamento",
  lote: "Lote",
  local_comercial: "Local comercial",
  galpon: "Galpón",
  cabanas_hoteles_otros: "Cabañas / Hoteles / Otros",
  campo: "Campo",
  al_pozo: "Al pozo",
};

export const OPERATION_LABELS: Record<string, string> = {
  venta: "Venta",
  alquiler: "Alquiler",
};

export function humanizeSnakeCase(value: string): string {
  const normalized = value.replace(/_/g, " ").replace(/\s+/g, " ").trim();
  if (!normalized) return "";
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function formatPropertyType(type?: string | null): string {
  if (!type) return "Propiedad";
  const trimmed = type.trim();
  if (!trimmed) return "Propiedad";
  return TYPE_LABELS[trimmed] || humanizeSnakeCase(trimmed) || "Propiedad";
}

export function formatOperation(operation?: string | null): string {
  if (!operation) return "Operación";
  const trimmed = operation.trim();
  if (!trimmed) return "Operación";
  return (
    OPERATION_LABELS[trimmed] || humanizeSnakeCase(trimmed) || "Operación"
  );
}

export function formatPrice(
  price?: PropertyPrice | null,
  operation?: string | null
): string {
  if (
    !price ||
    price.hidden ||
    !price.amount ||
    !Number.isFinite(price.amount) ||
    price.amount <= 0
  ) {
    return "Consultar precio";
  }

  const formatted = new Intl.NumberFormat("es-AR", {
    maximumFractionDigits: 0,
  }).format(price.amount);
  const currency = price.currency || "USD";
  const suffix =
    operation === "alquiler" && price.currency === "ARS" ? "/mes" : "";

  return `${currency} ${formatted}${suffix}`;
}

export function slugToId(slug: string): string | null {
  if (!slug) return null;
  const trimmed = slug.trim();
  const match = trimmed.match(/(?:^|[-/])(\d+)$/);
  return match ? match[1] : null;
}

export function flattenSlug(slug: string): string {
  return slug.replace(/\//g, "-");
}
