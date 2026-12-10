import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBaseUrl } from "@/lib/baseURL";
import { PropertySchema } from "@/components/SEO/PropertySchema";
import TechnicalSheet from "@/components/TechnicalFile/TechnicalSheet";
import { getProperty } from "@/features/tandilprop/api";
import {
	slugToId,
	flattenSlug,
	formatPropertyType,
	formatOperation,
	formatPrice,
} from "@/features/tandilprop/format";

type PageProps = {
	params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const id = slugToId(slug);

	if (!id) {
		notFound();
	}

	const property = await getProperty(id);

	if (!property) {
		notFound();
	}

	const canonicalUrl = `${getBaseUrl()}/propiedades/${flattenSlug(property.slug)}`;
	const title =
		property.title ||
		`${formatPropertyType(property.propertyType)} en ${formatOperation(property.operation)}`;

	return {
		title,
		description: property.description?.substring(0, 160) || "",
		openGraph: {
			title: `${title} - ${formatPrice(property.price, property.operation)}`,
			description: property.description || "",
			images: property.images?.[0] ? [property.images[0]] : [],
			url: canonicalUrl,
		},
		alternates: {
			canonical: canonicalUrl,
		},
	};
}

export default async function PropertyPage({ params }: PageProps) {
	const { slug } = await params;
	const id = slugToId(slug);

	if (!id) {
		return notFound();
	}

	const property = await getProperty(id);

	if (!property) {
		return notFound();
	}

	return (
		<main>
			<PropertySchema property={property} />
			<TechnicalSheet property={property} />
		</main>
	);
}
