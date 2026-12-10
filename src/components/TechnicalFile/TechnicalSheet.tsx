import Link from "next/link";
import styles from "./TechnicalSheet.module.css";
import { cactus } from "@/app/(views)/ui/fonts";
import ContactInformation from "@/components/features/ContactInformation/ContactInformation";
import PropertyCarousel from "./Carrousel/PropertyCarrousel";
import PropertyItem from "./PropertiesItem";
import type { PublicProperty } from "@/features/tandilprop/types";
import {
	formatOperation,
	formatPrice,
	formatPropertyType,
	humanizeSnakeCase,
} from "@/features/tandilprop/format";

type PropertyViewProps = {
	property: PublicProperty;
};

export default function TechnicalSheet({ property }: PropertyViewProps) {
	const locationDisplay = [property.location?.address, property.location?.city]
		.filter(Boolean)
		.join(", ");

	const headingTitle = property.title || locationDisplay || "Propiedad";

	const opLabel = formatOperation(property.operation);
	const typeLabel = formatPropertyType(property.propertyType);
	const formattedPrice = formatPrice(property.price, property.operation);

	const age = property.age ?? property.features?.age;
	const services = (property.services ?? [])
		.map((s) => s?.trim())
		.filter((s): s is string => Boolean(s));

	const coords = property.location?.coordinates;
	const hasCoords =
		coords?.lat != null &&
		coords?.lng != null &&
		Number.isFinite(coords.lat) &&
		Number.isFinite(coords.lng);

	const mapQuery = hasCoords
		? `${coords.lat},${coords.lng}`
		: encodeURIComponent(
				[
					property.location?.address,
					property.location?.city || "Tandil",
					"Buenos Aires, Argentina",
				]
					.filter(Boolean)
					.join(", ")
			);

	return (
		<div className={styles.page}>
			<ContactInformation />

			<header className={styles.header}>
				<div className={styles.container}>
					<p className={styles.breadcrumbs}>
						<Link className={styles.breadcrumbLink} href="/propiedades">
							Propiedades
						</Link>
						<span className={styles.breadcrumbSep}>/</span>
						<span className={styles.breadcrumbCurrent}>Ficha</span>
					</p>

					<div className={styles.heroRow}>
						<div className={styles.heroText}>
							<h1 className={styles.title}>{headingTitle}</h1>

							<div className={styles.metaRow}>
								<span className={styles.badge}>{opLabel}</span>
								<span className={styles.badgeMuted}>{typeLabel}</span>
								{locationDisplay ? (
									<span className={styles.metaMuted}>{locationDisplay}</span>
								) : null}
							</div>
						</div>

						<div className={styles.priceDesktop}>
							<div className={styles.priceBox}>
								<p className={styles.priceLabel}>Precio</p>
								<p className={styles.priceValue}>{formattedPrice}</p>

								<Link
									href="https://wa.me/2494208037"
									className={`${styles.ctaBtn} ${cactus.className}`}
									aria-label="Consultar por WhatsApp"
								>
									Consultar
								</Link>

								<p className={styles.ctaHint}>
									Respuesta rápida por WhatsApp.
								</p>
							</div>
						</div>
					</div>
				</div>
			</header>

			<div className={styles.container}>
				{/* Media */}
				<div className={styles.media}>
					<PropertyCarousel images={property.images} title={headingTitle} />
				</div>

				{/* Layout 2 columnas */}
				<div className={styles.layout}>
					{/* Columna principal */}
					<div className={styles.content}>
						{/* Precio mobile */}
						<div className={styles.priceMobile}>
							<div className={styles.priceBox}>
								<p className={styles.priceLabel}>Precio</p>
								<p className={styles.priceValue}>{formattedPrice}</p>
								<Link
									href="https://wa.me/2494208037"
									className={`${styles.ctaBtn} ${cactus.className}`}
									aria-label="Consultar por WhatsApp"
								>
									Consultar
								</Link>
							</div>
						</div>

						{/* Descripción */}
						<section className={styles.sectionCard}>
							<h2 className={styles.sectionTitle}>Descripción</h2>
							<p className={styles.bodyText}>
								{property.description || "Sin descripción."}
							</p>
						</section>

						{/* Ficha técnica */}
						<section className={styles.sectionCard}>
							<h2 className={styles.sectionTitle}>Ficha técnica</h2>

							<div className={styles.featuresGrid}>
								{property.features?.totalSurface ? (
									<PropertyItem
										imgSrc="/icons/sup.png"
										label="Sup. total"
										value={`${property.features.totalSurface} m²`}
									/>
								) : null}

								{property.features?.coveredSurface ? (
									<PropertyItem
										imgSrc="/icons/supCub.png"
										label="Sup. cubierta"
										value={`${property.features.coveredSurface} m²`}
									/>
								) : null}

								{property.features?.rooms ? (
									<PropertyItem
										imgSrc="/icons/ambiente.png"
										label="Ambientes"
										value={property.features.rooms}
									/>
								) : null}

								{property.features?.bedrooms ? (
									<PropertyItem
										imgSrc="/icons/dorms.png"
										label="Dormitorios"
										value={property.features.bedrooms}
									/>
								) : null}

								{property.features?.bathrooms ? (
									<PropertyItem
										imgSrc="/icons/banos.png"
										label="Baños"
										value={property.features.bathrooms}
									/>
								) : null}

								{property.features?.garage ? (
									<PropertyItem
										imgSrc="/icons/cochera.png"
										label="Cocheras"
										value={property.features.garage}
									/>
								) : null}

								{property.condition?.trim() ? (
									<PropertyItem
										imgSrc="/icons/estado.png"
										label="Estado"
										value={humanizeSnakeCase(property.condition)}
									/>
								) : null}

								{age != null ? (
									<PropertyItem
										imgSrc="/icons/antiguedad.png"
										label="Antigüedad"
										value={age === 0 ? "A estrenar" : `${age} años`}
									/>
								) : null}

								{typeof property.isMortgageEligible === "boolean" ? (
									<PropertyItem
										imgSrc="/icons/cobertura.png"
										label="Apto crédito"
										value={property.isMortgageEligible ? "Sí" : "No"}
									/>
								) : null}
							</div>
						</section>

						{/* Servicios */}
						{services.length > 0 ? (
							<section className={styles.sectionCard}>
								<h2 className={styles.sectionTitle}>Servicios</h2>
								<ul className={styles.servicesList}>
									{services.map((service, idx) => (
										<li key={`${service}-${idx}`} className={styles.serviceChip}>
											<span className={styles.serviceDot} aria-hidden="true" />
											{humanizeSnakeCase(service)}
										</li>
									))}
								</ul>
							</section>
						) : null}

						{/* Ubicación */}
						<section className={styles.sectionCard}>
							<h2 className={styles.sectionTitle}>Ubicación</h2>
							{locationDisplay ? (
								<p className={styles.bodyText}>{locationDisplay}</p>
							) : null}

							<div className={styles.mapWrap}>
								<iframe
									title="Mapa de ubicación"
									src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
									loading="lazy"
									referrerPolicy="no-referrer-when-downgrade"
								/>
							</div>
						</section>
					</div>

					{/* Aside sticky desktop */}
					<aside className={styles.aside}>
						<div className={styles.stickyBox}>
							<p className={styles.priceLabel}>Precio</p>
							<p className={styles.priceValue}>{formattedPrice}</p>

							<Link
								href="https://wa.me/2494208037"
								className={`${styles.ctaBtn} ${cactus.className}`}
								aria-label="Consultar por WhatsApp"
							>
								Consultar
							</Link>

							<div className={styles.asideMeta}>
								<div className={styles.asideRow}>
									<span className={styles.dot} />
									<span className={styles.asideText}>{opLabel}</span>
								</div>
								<div className={styles.asideRow}>
									<span className={styles.dotMuted} />
									<span className={styles.asideText}>{typeLabel}</span>
								</div>
							</div>
						</div>
					</aside>
				</div>
			</div>
		</div>
	);
}
