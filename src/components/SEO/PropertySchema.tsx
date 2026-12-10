import type { PublicProperty } from "@/features/tandilprop/types";
import { formatPropertyType, flattenSlug } from "@/features/tandilprop/format";
import { getBaseUrl } from "@/lib/baseURL";

interface PropertySchemaProps {
	property: PublicProperty;
}

export function PropertySchema({ property }: PropertySchemaProps) {
	const url = `${getBaseUrl()}/propiedades/${flattenSlug(property.slug)}`;

	const schema = {
		"@context": "https://schema.org",
		"@type": "RealEstateListing",
		name:
			property.title ||
			`${formatPropertyType(property.propertyType)} en ${property.location?.city || "Tandil"}`,
		description: property.description || undefined,
		url,

		...(!property.price?.hidden && property.price?.amount > 0
			? {
					offers: {
						"@type": "Offer",
						price: property.price.amount,
						priceCurrency: property.price.currency || "USD",
						availability: "https://schema.org/InStock",
						url,
					},
				}
			: {}),

		address: {
			"@type": "PostalAddress",
			streetAddress: property.location?.address || undefined,
			addressLocality: property.location?.city || "Tandil",
			addressRegion: "Buenos Aires",
			addressCountry: "AR",
		},

		...(property.location?.coordinates
			? {
					geo: {
						"@type": "GeoCoordinates",
						latitude: property.location.coordinates.lat,
						longitude: property.location.coordinates.lng,
					},
				}
			: {}),

		...(property.images?.length
			? {
					image: property.images,
				}
			: {}),

		...(property.features?.bedrooms != null
			? {
					numberOfBedrooms: property.features.bedrooms,
				}
			: {}),

		...(property.features?.bathrooms != null
			? {
					numberOfBathroomsTotal: property.features.bathrooms,
				}
			: {}),

		...(property.features?.totalSurface != null
			? {
					floorSize: {
						"@type": "QuantitativeValue",
						value: property.features.totalSurface,
						unitCode: "MTK",
					},
				}
			: {}),

		broker: {
			"@type": "RealEstateAgent",
			name: "Flora Cordeiro",
			url: `${getBaseUrl()}/`,
			telephone: "+54 9 2494 208037",
			email: "floracordeiroinmobiliaria@gmail.com",
		},
	};

	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
		/>
	);
}
