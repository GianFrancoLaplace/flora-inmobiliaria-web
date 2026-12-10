import Image from "next/image";
import Link from "next/link";
import { BedDouble, Bath, Car, Maximize2, Building2 } from "lucide-react";
import styles from "./SmallCard.module.css";
import type { PublicProperty } from "@/features/tandilprop/types";
import {
	formatPrice,
	formatPropertyType,
	formatOperation,
	flattenSlug,
} from "@/features/tandilprop/format";
import { getVisibleSpecs } from "@/utils/propertyUtils";

type Props = {
	property: PublicProperty;
};

export default function SmallCard({ property }: Props) {
	const imageSrc =
		property.images?.[0]?.trim() ||
		"/backgrounds/homeBackground.jpg";

	const badge = formatPropertyType(property.propertyType);
	const pill = formatOperation(property.operation);

	const title =
		property.title?.trim() ||
		[property.location?.address, property.location?.city]
			.filter(Boolean)
			.join(", ") ||
		"Propiedad";

	const visibleSpecs = getVisibleSpecs(
		property.propertyType,
		property.features
	);

	const hasSpecs =
		visibleSpecs.bedrooms != null ||
		visibleSpecs.bathrooms != null ||
		visibleSpecs.garage != null ||
		visibleSpecs.totalSurface != null ||
		visibleSpecs.coveredSurface != null;

	return (
		<Link href={`/propiedades/${flattenSlug(property.slug)}`} className={styles.card}>
			<div className={styles.media}>
				<Image
					src={imageSrc}
					alt={`Imagen de ${title}`}
					fill
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					className={styles.image}
					priority={false}
				/>

				<div className={styles.badge}>{badge}</div>

				<div className={styles.gradient} />
			</div>

			<div className={styles.body}>
				<div className={styles.topRow}>
					<p className={styles.price}>
						{formatPrice(property.price, property.operation)}
					</p>
					<span className={styles.pill}>{pill}</span>
				</div>

				<h3 className={styles.title}>{title}</h3>

				{hasSpecs && (
					<div className={styles.specs}>
						{visibleSpecs.bedrooms != null && (
							<span className={styles.spec}>
								<BedDouble size={14} />
								{visibleSpecs.bedrooms} dorm.
							</span>
						)}
						{visibleSpecs.bathrooms != null && (
							<span className={styles.spec}>
								<Bath size={14} />
								{visibleSpecs.bathrooms} baños
							</span>
						)}
						{visibleSpecs.garage != null && (
							<span className={styles.spec}>
								<Car size={14} />
								{visibleSpecs.garage} garage
							</span>
						)}
						{visibleSpecs.totalSurface != null && (
							<span className={styles.spec}>
								<Maximize2 size={14} />
								{visibleSpecs.totalSurface} m²
							</span>
						)}
						{visibleSpecs.coveredSurface != null && (
							<span className={styles.spec}>
								<Building2 size={14} />
								{visibleSpecs.coveredSurface} m² cub.
							</span>
						)}
					</div>
				)}

				<div className={styles.ctaRow}>
					<span className={styles.cta}>Ver detalle</span>
					<span className={styles.arrow}>→</span>
				</div>
			</div>
		</Link>
	);
}
