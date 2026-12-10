"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./BigCard.module.css";
import type { PublicProperty } from "@/features/tandilprop/types";
import {
	formatPrice,
	formatPropertyType,
	formatOperation,
	flattenSlug,
} from "@/features/tandilprop/format";
import { buildSpecsLine } from "@/utils/propertyUtils";

type Props = {
	property: PublicProperty;
	label?: string;
};

export default function BigCard({ property, label }: Props) {
	if (!property) return null;

	const firstImg =
		property.images?.[0]?.trim() || "/backgrounds/notImage.jpg";

	const href = `/propiedades/${flattenSlug(property.slug)}`;

	const addressLine =
		property.title?.trim() ||
		[property.location?.address, property.location?.city]
			.filter(Boolean)
			.join(", ") ||
		"Tandil";

	// Badge: label externo tiene prioridad, si no hay muestra el tipo
	const badgeText = label ?? formatPropertyType(property.propertyType);

	// Precio y operación formateados
	const priceText = formatPrice(property.price, property.operation);
	const operationText = formatOperation(property.operation);

	// Specs
	const specsLine = buildSpecsLine(property.propertyType, property.features);

	return (
		<Link href={href} className={styles.page} aria-label="Ver propiedad">
			{badgeText ? <span className={styles.addedLabel}>{badgeText}</span> : null}

			<div className={styles.imageWrap}>
				<Image
					src={firstImg}
					alt={addressLine}
					fill
					sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
					className={styles.cardBackground}
					priority={false}
				/>
			</div>

			<div className={styles.detailsProperties}>
				<div className={styles.rowTop}>
					<h3 className={styles.price}>
						{priceText}{" "}
						<span className={styles.sep}>|</span>{" "}
						{operationText}
					</h3>
				</div>

				<p className={styles.address}>{addressLine}</p>

				{specsLine && (
					<p className={styles.specs}>{specsLine}</p>
				)}
			</div>
		</Link>
	);
}
