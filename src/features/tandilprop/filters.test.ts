import { describe, expect, it } from "vitest";
import { buildPropertiesQuery, parseFilters } from "./filters";

describe("parseFilters", () => {
  it("returns default page=1 and omits optional fields when searchParams is empty", () => {
    const result = parseFilters({});
    expect(result).toEqual({ page: 1 });
    expect(result.currency).toBeUndefined();
  });

  it("parses all valid filter parameters", () => {
    const result = parseFilters({
      operacion: "venta",
      tipo: "local_comercial",
      currency: "USD",
      minValue: "50000",
      maxValue: "200000",
      bedrooms: "3plus",
      garage: "true",
      page: "2",
    });

    expect(result).toEqual({
      operacion: "venta",
      tipo: "local_comercial",
      currency: "USD",
      minValue: 50000,
      maxValue: 200000,
      bedrooms: "3plus",
      garage: true,
      page: 2,
    });
  });

  it("extracts the first element when searchParams values are arrays", () => {
    const result = parseFilters({
      operacion: ["alquiler", "venta"],
      tipo: ["departamento", "casa"],
      currency: ["ARS", "USD"],
      minValue: ["100000", "200000"],
      bedrooms: ["2", "4"],
      garage: ["1", "false"],
      page: ["4", "1"],
    });

    expect(result).toEqual({
      operacion: "alquiler",
      tipo: "departamento",
      currency: "ARS",
      minValue: 100000,
      bedrooms: "2",
      garage: true,
      page: 4,
    });
  });

  it("rejects invalid operacion, tipo, and currency values", () => {
    expect(
      parseFilters({
        operacion: "permuta",
        tipo: "casa,departamento",
        currency: "EUR",
      })
    ).toEqual({ page: 1 });

    expect(
      parseFilters({
        operacion: "",
        tipo: "   ",
        currency: "usd",
      })
    ).toEqual({ page: 1 });

    expect(
      parseFilters({
        tipo: "casa/lote",
      })
    ).toEqual({ page: 1 });
  });

  it("ignores zero, negative, decimal, and non-numeric prices and caps large values", () => {
    expect(
      parseFilters({
        minValue: "0",
        maxValue: "-500",
      })
    ).toEqual({ page: 1 });

    expect(
      parseFilters({
        minValue: "100.5",
        maxValue: "abc",
      })
    ).toEqual({ page: 1 });

    expect(
      parseFilters({
        minValue: "9".repeat(400),
        maxValue: "5000000000",
      })
    ).toEqual({
      page: 1,
      maxValue: 2_147_483_647,
    });
  });

  it("validates bedrooms, garage, and page", () => {
    expect(
      parseFilters({
        bedrooms: "0",
        garage: "false",
        page: "0",
      })
    ).toEqual({ page: 1 });

    expect(
      parseFilters({
        bedrooms: "3",
        garage: "0",
        page: "-3",
      })
    ).toEqual({ page: 1 });

    expect(
      parseFilters({
        bedrooms: "1",
        garage: "1",
        page: "abc",
      })
    ).toEqual({
      bedrooms: "1",
      garage: true,
      page: 1,
    });
  });
});

describe("buildPropertiesQuery", () => {
  it("builds base pagination query with default pageSize=12", () => {
    expect(buildPropertiesQuery({ page: 1 })).toEqual({
      page: 1,
      pageSize: 12,
    });
  });

  it("respects custom pageSize and includes defined filter fields", () => {
    expect(
      buildPropertiesQuery(
        {
          page: 3,
          operacion: "alquiler",
          tipo: "casa",
          bedrooms: "2",
          garage: true,
        },
        24
      )
    ).toEqual({
      page: 3,
      pageSize: 24,
      operacion: "alquiler",
      tipo: "casa",
      bedrooms: "2",
      garage: true,
    });
  });

  it("omits currency when neither minValue nor maxValue is defined", () => {
    const query = buildPropertiesQuery({
      page: 1,
      operacion: "venta",
      currency: "USD",
    });

    expect(query).toEqual({
      page: 1,
      pageSize: 12,
      operacion: "venta",
    });
    expect("currency" in query).toBe(false);
  });

  it("includes currency when minValue is defined", () => {
    expect(
      buildPropertiesQuery({
        page: 1,
        currency: "USD",
        minValue: 80000,
      })
    ).toEqual({
      page: 1,
      pageSize: 12,
      currency: "USD",
      minValue: 80000,
    });
  });

  it("includes currency when maxValue is defined", () => {
    expect(
      buildPropertiesQuery({
        page: 1,
        currency: "ARS",
        maxValue: 1500000,
      })
    ).toEqual({
      page: 1,
      pageSize: 12,
      currency: "ARS",
      maxValue: 1500000,
    });
  });

  it("omits garage when garage is false or undefined", () => {
    const query = buildPropertiesQuery({
      page: 1,
      garage: false,
    });
    expect("garage" in query).toBe(false);
  });
});
