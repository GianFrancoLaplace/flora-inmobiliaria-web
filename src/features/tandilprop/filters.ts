import type { PropertiesQuery, PropertyCountFilter } from "./types";

export interface ParsedPropertyFilters {
  operacion?: "venta" | "alquiler";
  tipo?: string;
  currency?: "USD" | "ARS";
  minValue?: number;
  maxValue?: number;
  bedrooms?: PropertyCountFilter;
  garage?: boolean;
  page: number;
}

const MAX_PRICE_VALUE = 2_147_483_647;
const TIPO_PATTERN = /^[a-z0-9_-]+$/i;
const DIGITS_PATTERN = /^\d+$/;

function firstValue(
  value: string | string[] | undefined
): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

function parsePositiveCappedInt(raw: string | undefined): number | undefined {
  if (raw === undefined) return undefined;
  const trimmed = raw.trim();
  if (!DIGITS_PATTERN.test(trimmed)) return undefined;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) return undefined;
  return Math.min(num, MAX_PRICE_VALUE);
}

function parsePositiveInt(raw: string | undefined): number | undefined {
  if (raw === undefined) return undefined;
  const trimmed = raw.trim();
  if (!DIGITS_PATTERN.test(trimmed)) return undefined;
  const num = Number(trimmed);
  if (!Number.isSafeInteger(num) || num < 1) return undefined;
  return num;
}

export function parseFilters(
  searchParams: Record<string, string | string[] | undefined>
): ParsedPropertyFilters {
  const filters: ParsedPropertyFilters = {
    page: parsePositiveInt(firstValue(searchParams.page)) ?? 1,
  };

  const rawOperacion = firstValue(searchParams.operacion)?.trim();
  if (rawOperacion === "venta" || rawOperacion === "alquiler") {
    filters.operacion = rawOperacion;
  }

  const rawTipo = firstValue(searchParams.tipo)?.trim();
  if (rawTipo && TIPO_PATTERN.test(rawTipo)) {
    filters.tipo = rawTipo;
  }

  const rawCurrency = firstValue(searchParams.currency)?.trim();
  if (rawCurrency === "USD" || rawCurrency === "ARS") {
    filters.currency = rawCurrency;
  }

  const minValue = parsePositiveCappedInt(firstValue(searchParams.minValue));
  if (minValue !== undefined) {
    filters.minValue = minValue;
  }

  const maxValue = parsePositiveCappedInt(firstValue(searchParams.maxValue));
  if (maxValue !== undefined) {
    filters.maxValue = maxValue;
  }

  const rawBedrooms = firstValue(searchParams.bedrooms)?.trim();
  if (
    rawBedrooms === "1" ||
    rawBedrooms === "2" ||
    rawBedrooms === "3plus"
  ) {
    filters.bedrooms = rawBedrooms;
  }

  const rawGarage = firstValue(searchParams.garage)?.trim();
  if (rawGarage === "true" || rawGarage === "1") {
    filters.garage = true;
  }

  return filters;
}

export function buildPropertiesQuery(
  filters: ParsedPropertyFilters,
  pageSize = 12
): PropertiesQuery {
  const query: PropertiesQuery = {
    page: filters.page,
    pageSize,
  };

  if (filters.operacion !== undefined) {
    query.operacion = filters.operacion;
  }

  if (filters.tipo !== undefined) {
    query.tipo = filters.tipo;
  }

  if (filters.minValue !== undefined) {
    query.minValue = filters.minValue;
  }

  if (filters.maxValue !== undefined) {
    query.maxValue = filters.maxValue;
  }

  if (
    filters.currency !== undefined &&
    (filters.minValue !== undefined || filters.maxValue !== undefined)
  ) {
    query.currency = filters.currency;
  }

  if (filters.bedrooms !== undefined) {
    query.bedrooms = filters.bedrooms;
  }

  if (filters.garage === true) {
    query.garage = true;
  }

  return query;
}
