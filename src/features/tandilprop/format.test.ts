import { describe, expect, it } from "vitest";
import {
  OPERATION_LABELS,
  TYPE_LABELS,
  flattenSlug,
  formatOperation,
  formatPrice,
  formatPropertyType,
  humanizeSnakeCase,
  slugToId,
} from "./format";
import { buildSpecsLine, getVisibleSpecs } from "@/utils/propertyUtils";

describe("formatPrice", () => {
  it("returns 'Consultar precio' when price is missing, hidden, zero, or negative", () => {
    expect(formatPrice(null)).toBe("Consultar precio");
    expect(formatPrice(undefined)).toBe("Consultar precio");
    expect(
      formatPrice({ currency: "USD", amount: 120000, hidden: true }, "venta")
    ).toBe("Consultar precio");
    expect(formatPrice({ currency: "USD", amount: 0 }, "venta")).toBe(
      "Consultar precio"
    );
    expect(formatPrice({ currency: "ARS", amount: -100 }, "alquiler")).toBe(
      "Consultar precio"
    );
  });

  it("formats venta prices in USD and ARS without /mes suffix", () => {
    expect(formatPrice({ currency: "USD", amount: 120000 }, "venta")).toBe(
      "USD 120.000"
    );
    expect(formatPrice({ currency: "ARS", amount: 500000 }, "venta")).toBe(
      "ARS 500.000"
    );
  });

  it("appends /mes only for alquiler in ARS, not for alquiler in USD", () => {
    expect(formatPrice({ currency: "ARS", amount: 1800000 }, "alquiler")).toBe(
      "ARS 1.800.000/mes"
    );
    expect(formatPrice({ currency: "USD", amount: 1500 }, "alquiler")).toBe(
      "USD 1.500"
    );
  });

  it("falls back to USD when currency string is empty", () => {
    expect(formatPrice({ currency: "", amount: 85000 }, "venta")).toBe(
      "USD 85.000"
    );
  });
});

describe("formatPropertyType, formatOperation, and humanizeSnakeCase", () => {
  it("formats all known TYPE_LABELS accurately", () => {
    expect(TYPE_LABELS.casa).toBe("Casa");
    expect(TYPE_LABELS.departamento).toBe("Departamento");
    expect(TYPE_LABELS.lote).toBe("Lote");
    expect(TYPE_LABELS.local_comercial).toBe("Local comercial");
    expect(TYPE_LABELS.galpon).toBe("Galpón");
    expect(TYPE_LABELS.cabanas_hoteles_otros).toBe(
      "Cabañas / Hoteles / Otros"
    );
    expect(TYPE_LABELS.campo).toBe("Campo");
    expect(TYPE_LABELS.al_pozo).toBe("Al pozo");

    for (const [key, label] of Object.entries(TYPE_LABELS)) {
      expect(formatPropertyType(key)).toBe(label);
    }
  });

  it("falls back to humanized snake_case or 'Propiedad' for unknown/empty types", () => {
    expect(humanizeSnakeCase("oficina_comercial")).toBe("Oficina comercial");
    expect(humanizeSnakeCase("  cochera__cubierta  ")).toBe(
      "Cochera cubierta"
    );
    expect(formatPropertyType("oficina_comercial")).toBe("Oficina comercial");
    expect(formatPropertyType("")).toBe("Propiedad");
    expect(formatPropertyType(null)).toBe("Propiedad");
    expect(formatPropertyType(undefined)).toBe("Propiedad");
  });

  it("formats known operations and falls back gracefully", () => {
    expect(OPERATION_LABELS).toEqual({
      venta: "Venta",
      alquiler: "Alquiler",
    });
    expect(formatOperation("venta")).toBe("Venta");
    expect(formatOperation("alquiler")).toBe("Alquiler");
    expect(formatOperation("alquiler_temporario")).toBe("Alquiler temporario");
    expect(formatOperation(null)).toBe("Operación");
  });
});

describe("slugToId and flattenSlug", () => {
  it("extracts trailing numeric IDs from flat, nested, and numeric-only slugs", () => {
    expect(
      slugToId("venta-departamento-saavedra-765-tandil-1258")
    ).toBe("1258");
    expect(slugToId("alquiler/casa/moreno-414-1800")).toBe("1800");
    expect(slugToId("1258")).toBe("1258");
  });

  it("returns null when slug has no trailing numeric ID", () => {
    expect(slugToId("sin-id")).toBeNull();
    expect(slugToId("")).toBeNull();
    expect(slugToId("departamento-2b")).toBeNull();
  });

  it("flattens slashes to hyphens in slugs", () => {
    expect(flattenSlug("alquiler/casa/moreno-414-1800")).toBe(
      "alquiler-casa-moreno-414-1800"
    );
    expect(flattenSlug("venta-lote-999")).toBe("venta-lote-999");
  });
});

describe("propertyUtils specs helpers", () => {
  it("filters specs by property type and omits zero/null values", () => {
    const features = {
      bedrooms: 3,
      bathrooms: 2,
      garage: 1,
      totalSurface: 250,
      coveredSurface: 140,
    };

    expect(getVisibleSpecs("casa", features)).toEqual({
      bedrooms: 3,
      bathrooms: 2,
      garage: 1,
      totalSurface: 250,
    });
    expect(buildSpecsLine("casa", features)).toBe(
      "3 dorm. · 2 baños · 1 garage · 250 m²"
    );

    expect(buildSpecsLine("galpon", features)).toBe(
      "250 m² · 140 m² cubiertos"
    );
    expect(buildSpecsLine("lote", features)).toBe("250 m²");
    expect(buildSpecsLine("al_pozo", features)).toBe(
      "3 dorm. · 2 baños · 1 garage · 250 m² · 140 m² cubiertos"
    );
    expect(buildSpecsLine("casa", null)).toBe("");
  });
});
