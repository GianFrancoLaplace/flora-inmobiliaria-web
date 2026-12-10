import "server-only";

import type {
  PaginatedProperties,
  PropertiesQuery,
  PublicProperty,
} from "./types";

const DEFAULT_API_URL = "https://www.tandilprop.com.ar";
const REVALIDATE_SECONDS = 300;

function getApiConfig(): { baseUrl: string; slug: string } {
  const rawBaseUrl = process.env.TANDILPROP_API_URL?.trim() || DEFAULT_API_URL;
  const baseUrl = rawBaseUrl.replace(/\/+$/, "");
  const slug = process.env.INMOBILIARIA_SLUG?.trim();

  if (!slug) {
    throw new Error(
      "Missing required environment variable INMOBILIARIA_SLUG for TandilProp API."
    );
  }

  return { baseUrl, slug };
}

async function request<T>(path: string, allow404?: false): Promise<T>;
async function request<T>(path: string, allow404: true): Promise<T | null>;
async function request<T>(
  path: string,
  allow404 = false
): Promise<T | null> {
  const { baseUrl, slug } = getApiConfig();
  const url = `${baseUrl}/api/public/inmobiliarias/${encodeURIComponent(slug)}${path}`;

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (res.status === 404 && allow404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(
      `TandilProp API request failed with status ${res.status} (${res.statusText}) for path "${path}"`
    );
  }

  return (await res.json()) as T;
}

export async function getProperties(
  query: PropertiesQuery = {}
): Promise<PaginatedProperties> {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (
      value === undefined ||
      value === null ||
      value === "" ||
      value === false
    ) {
      continue;
    }

    if (value === true) {
      params.append(key, "true");
    } else {
      params.append(key, String(value));
    }
  }

  const qs = params.toString() ? `?${params.toString()}` : "";
  return request<PaginatedProperties>(`/properties${qs}`);
}

export async function getProperty(
  id: string | number
): Promise<PublicProperty | null> {
  return request<PublicProperty>(
    `/properties/${encodeURIComponent(String(id))}`,
    true
  );
}

export async function getPropertyTypes(): Promise<string[]> {
  const data = await request<{ types?: string[] }>("/property-types");
  return data?.types ?? [];
}

export async function getLatestProperties(n = 3): Promise<PublicProperty[]> {
  const res = await getProperties({ page: 1, pageSize: n });
  return res.items;
}
