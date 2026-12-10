import type { PropertyFeatures } from "@/features/tandilprop/types";
import {
  TYPE_LABELS,
  OPERATION_LABELS,
  formatPropertyType,
  formatOperation,
} from "@/features/tandilprop/format";

export {
  TYPE_LABELS,
  OPERATION_LABELS,
  formatPropertyType,
  formatOperation,
};

type VisibleSpecKey =
  | "bedrooms"
  | "bathrooms"
  | "garage"
  | "totalSurface"
  | "coveredSurface";

type VisibleSpecs = Partial<Pick<PropertyFeatures, VisibleSpecKey>>;

const DEFAULT_SPEC_KEYS: VisibleSpecKey[] = [
  "bedrooms",
  "bathrooms",
  "garage",
  "totalSurface",
  "coveredSurface",
];

const SPECS_BY_TYPE: Record<string, VisibleSpecKey[]> = {
  casa: ["bedrooms", "bathrooms", "garage", "totalSurface"],
  departamento: ["bedrooms", "bathrooms", "garage", "totalSurface"],
  cabanas_hoteles_otros: ["bedrooms", "bathrooms", "garage", "totalSurface"],
  campo: ["totalSurface", "coveredSurface"],
  local_comercial: ["totalSurface", "coveredSurface"],
  galpon: ["totalSurface", "coveredSurface"],
  lote: ["totalSurface"],
};

export function getVisibleSpecs(
  type: string,
  features?: PropertyFeatures | null
): VisibleSpecs {
  if (!features) return {};

  const keys = SPECS_BY_TYPE[type] ?? DEFAULT_SPEC_KEYS;
  const result: VisibleSpecs = {};

  for (const key of keys) {
    const value = features[key];
    if (value != null && value > 0) {
      result[key] = value;
    }
  }

  return result;
}

export function buildSpecsLine(
  type: string,
  features?: PropertyFeatures | null
): string {
  const specs = getVisibleSpecs(type, features);
  const parts: string[] = [];

  if (specs.bedrooms) parts.push(`${specs.bedrooms} dorm.`);
  if (specs.bathrooms) parts.push(`${specs.bathrooms} baños`);
  if (specs.garage) parts.push(`${specs.garage} garage`);
  if (specs.totalSurface) parts.push(`${specs.totalSurface} m²`);
  if (specs.coveredSurface) parts.push(`${specs.coveredSurface} m² cubiertos`);

  return parts.join(" · ");
}
