export type PropertyCurrency = "USD" | "ARS";
export type PropertyOperation = "venta" | "alquiler";
export type PropertyCountFilter = "1" | "2" | "3plus";

export interface PropertyPrice {
  currency: PropertyCurrency | string;
  amount: number;
  hidden?: boolean;
}

export interface PropertyCoordinates {
  lat: number;
  lng: number;
}

export interface PropertyLocation {
  city?: string | null;
  address?: string | null;
  neighborhood?: string | null;
  coordinates?: PropertyCoordinates | null;
}

export interface PropertyFeatures {
  rooms?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  coveredSurface?: number | null;
  totalSurface?: number | null;
  garage?: number | null;
  age?: number | null;
}

export interface PublicProperty {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  operation: PropertyOperation | string;
  propertyType: string;
  price: PropertyPrice;
  location: PropertyLocation;
  features: PropertyFeatures;
  images: string[];
  publishedAt?: string | null;
  condition?: string | null;
  services?: string[] | null;
  age?: number | null;
  isMortgageEligible?: boolean | null;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface PaginatedProperties {
  items: PublicProperty[];
  pagination: PaginationMeta;
}

export interface PropertiesQuery {
  page?: number;
  pageSize?: number;
  operacion?: PropertyOperation | string;
  tipo?: string;
  minValue?: number;
  maxValue?: number;
  currency?: PropertyCurrency;
  bedrooms?: PropertyCountFilter;
  bathrooms?: PropertyCountFilter;
  garage?: boolean;
}
