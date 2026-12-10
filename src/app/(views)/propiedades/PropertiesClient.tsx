"use client";

import { useEffect, useState } from "react";
import styles from "./propertiesstyles.module.css";

import Pagination from "@/components/Pagination/Pagination";
import UnifiedFilter from "@/components/PropertyFilters/UnifiedFilter";
import SmallCardsGrid from "@/components/SmallCards/SmallCardsGrid";
import type { PaginationMeta, PublicProperty } from "@/features/tandilprop/types";

export type PropertiesClientProps = {
	items: PublicProperty[];
	pagination: PaginationMeta;
	types: string[];
};

export default function PropertiesClient({
	items,
	pagination,
	types,
}: PropertiesClientProps) {
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);

	useEffect(() => {
		if (!isDrawerOpen) return;

		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsDrawerOpen(false);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isDrawerOpen]);

	const resultsText =
		pagination.total === 1
			? "1 propiedad encontrada"
			: `${pagination.total} propiedades encontradas`;

	return (
		<>
			<header className={styles.header}>
				<div className={styles.container}>
					<div className={styles.headerRow}>
						<div>
							<h1 className={styles.title}>Propiedades</h1>
							<p className={styles.subtitle}>
								Encontrá la propiedad ideal en Tandil.
							</p>
						</div>

						<button
							type="button"
							className={styles.mobileFilterBtn}
							onClick={() => setIsDrawerOpen(true)}
						>
							Filtros
						</button>
					</div>
				</div>
			</header>

			<div className={styles.container}>
				<div className={styles.layout}>
					<aside className={styles.sidebar}>
						<div className={styles.sidebarSticky}>
							<div className={styles.sidebarCard}>
								<div className={styles.sidebarHeader}>
									<h2 className={styles.sidebarTitle}>Filtrar</h2>
									<p className={styles.sidebarHint}>
										Se aplica automáticamente.
									</p>
								</div>
								<UnifiedFilter propertyTypes={types} />
							</div>
						</div>
					</aside>

					<section className={styles.main}>
						<div className={styles.toolbar}>
							<div className={styles.resultHint}>{resultsText}</div>
						</div>

						<SmallCardsGrid properties={items} />
						<Pagination pagination={pagination} />
					</section>
				</div>
			</div>

			{isDrawerOpen && (
				<div
					className={styles.drawerOverlay}
					role="dialog"
					aria-modal="true"
					aria-label="Filtros"
					onClick={() => setIsDrawerOpen(false)}
				>
					<div
						className={styles.drawerPanel}
						onClick={(e) => e.stopPropagation()}
					>
						<div className={styles.drawerTop} style={{ color: "#f5f5f5" }}>
							<div>
								<h2 className={styles.drawerTitle}>Filtros</h2>
								<p className={styles.drawerHint}>
									Se aplica automáticamente.
								</p>
							</div>

							<button
								type="button"
								className={styles.drawerClose}
								onClick={() => setIsDrawerOpen(false)}
								aria-label="Cerrar filtros"
							>
								✕
							</button>
						</div>

						<div className={styles.drawerBody}>
							<UnifiedFilter propertyTypes={types} inDrawer />
						</div>
					</div>
				</div>
			)}
		</>
	);
}
