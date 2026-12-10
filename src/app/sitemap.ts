import { getBaseUrl } from "@/lib/baseURL";
import type { MetadataRoute } from "next";
import { getProperties } from "@/features/tandilprop/api";
import { flattenSlug } from "@/features/tandilprop/format";
import type { PublicProperty } from "@/features/tandilprop/types";

export const dynamic = "force-dynamic";

async function getAllProperties(): Promise<PublicProperty[]> {
	const properties: PublicProperty[] = [];

	try {
		let page = 1;
		let totalPages = 1;

		while (page <= totalPages) {
			const response = await getProperties({ page, pageSize: 50 });
			properties.push(...response.items);
			totalPages = response.pagination.totalPages;

			if (!response.items.length || totalPages <= 0) {
				break;
			}

			page += 1;
		}
	} catch (error) {
		console.error("Error fetching properties for sitemap:", error);
	}

	return properties;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || getBaseUrl()).replace(/\/+$/, "");

	const staticRoutes: MetadataRoute.Sitemap = [
		"",
		"/nosotros",
		"/propiedades",
		"/quiero-vender",
	].map((route) => ({
		url: `${baseUrl}${route}`,
		lastModified: new Date().toISOString(),
		changeFrequency: "weekly" as const,
		priority: route === "" ? 1 : 0.8,
	}));

	const properties = await getAllProperties();
	const propertyRoutes: MetadataRoute.Sitemap = properties.map((property) => ({
		url: `${baseUrl}/propiedades/${flattenSlug(property.slug)}`,
		lastModified: property.publishedAt || new Date().toISOString(),
		changeFrequency: "daily" as const,
		priority: 0.9,
	}));

	return [...staticRoutes, ...propertyRoutes];
}
