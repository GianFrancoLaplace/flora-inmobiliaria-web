"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import type { PaginationMeta } from "@/features/tandilprop/types";
import styles from "./Pagination.module.css";

export interface PaginationProps {
	pagination: PaginationMeta;
}

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function buildPageItems(currentPage: number, totalPages: number): PageItem[] {
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, idx) => idx + 1);
	}

	const clamped = Math.min(Math.max(1, currentPage), totalPages);
	const pages = new Set<number>([1, totalPages, clamped]);

	if (clamped - 1 >= 1) pages.add(clamped - 1);
	if (clamped + 1 <= totalPages) pages.add(clamped + 1);

	if (clamped <= 3) {
		pages.add(2);
		pages.add(3);
		pages.add(4);
	} else if (clamped >= totalPages - 2) {
		pages.add(totalPages - 1);
		pages.add(totalPages - 2);
		pages.add(totalPages - 3);
	}

	const sorted = Array.from(pages).sort((a, b) => a - b);
	const result: PageItem[] = [];

	for (let i = 0; i < sorted.length; i++) {
		const page = sorted[i];
		const prev = sorted[i - 1];

		if (prev !== undefined) {
			const gap = page - prev;
			if (gap === 2) {
				result.push(prev + 1);
			} else if (gap > 2) {
				result.push(prev === 1 ? "ellipsis-start" : "ellipsis-end");
			}
		}

		result.push(page);
	}

	return result;
}

export function Pagination({ pagination }: PaginationProps) {
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const { page, totalPages } = pagination;

	if (!totalPages || totalPages <= 1) {
		return null;
	}

	const currentPage = Math.min(Math.max(1, page), totalPages);

	const createPageHref = (targetPage: number): string => {
		const params = new URLSearchParams(searchParams.toString());
		if (targetPage <= 1) {
			params.delete("page");
		} else {
			params.set("page", String(targetPage));
		}
		const qs = params.toString();
		return qs ? `${pathname}?${qs}` : pathname;
	};

	const items = buildPageItems(currentPage, totalPages);
	const hasPrev = currentPage > 1;
	const hasNext = currentPage < totalPages;

	return (
		<nav className={styles.wrapper} aria-label="Paginación de propiedades">
			<div className={styles.bar}>
				{hasPrev ? (
					<Link
						href={createPageHref(currentPage - 1)}
						className={`${styles.item} ${styles.navItem} ${styles.link}`}
						aria-label="Página anterior"
					>
						Anterior
					</Link>
				) : (
					<span
						className={`${styles.item} ${styles.navItem} ${styles.disabled}`}
						aria-disabled="true"
					>
						Anterior
					</span>
				)}

				{items.map((item) => {
					if (item === "ellipsis-start" || item === "ellipsis-end") {
						return (
							<span
								key={item}
								className={styles.ellipsis}
								aria-hidden="true"
							>
								…
							</span>
						);
					}

					const isActive = item === currentPage;

					return (
						<Link
							key={item}
							href={createPageHref(item)}
							aria-current={isActive ? "page" : undefined}
							aria-label={`Ir a la página ${item}`}
							className={`${styles.item} ${styles.link} ${
								isActive ? styles.active : ""
							}`}
						>
							{item}
						</Link>
					);
				})}

				{hasNext ? (
					<Link
						href={createPageHref(currentPage + 1)}
						className={`${styles.item} ${styles.navItem} ${styles.link}`}
						aria-label="Página siguiente"
					>
						Siguiente
					</Link>
				) : (
					<span
						className={`${styles.item} ${styles.navItem} ${styles.disabled}`}
						aria-disabled="true"
					>
						Siguiente
					</span>
				)}
			</div>
		</nav>
	);
}

export default Pagination;
