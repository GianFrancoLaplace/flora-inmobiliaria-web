"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

import { formatPropertyType } from "@/features/tandilprop/format";
import type { PropertyCurrency, PropertyOperation } from "@/features/tandilprop/types";
import FiltroToggle from "../FilterButtons/FilterButtons";
import styles from "./filterPropAdmin.module.css";

const MAX_PRICE_FILTER = 2_147_483_647;

const FALLBACK_PROPERTY_TYPES = [
	"casa",
	"departamento",
	"lote",
	"local_comercial",
];

const OPERATION_OPTIONS: Array<{ label: string; value: PropertyOperation }> = [
	{ label: "Quiero comprar", value: "venta" },
	{ label: "Quiero alquilar", value: "alquiler" },
];

const BEDROOM_OPTIONS: Array<{ label: string; value: string }> = [
	{ label: "1", value: "1" },
	{ label: "2", value: "2" },
	{ label: "3+", value: "3plus" },
];

const formatWithThousands = (digits: string): string => {
	if (!digits) return "";
	return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

const normalizeDigitsParam = (rawParam: string): string => {
	const raw = rawParam.replace(/\D/g, "");
	if (!raw) return "";
	const numeric = Number(raw);
	if (!Number.isFinite(numeric) || numeric <= 0) return "";
	return String(Math.min(numeric, MAX_PRICE_FILTER));
};

export interface UnifiedFilterProps {
	propertyTypes: string[];
	inDrawer?: boolean;
}

const UnifiedFilter: React.FC<UnifiedFilterProps> = ({
	propertyTypes,
	inDrawer = false,
}) => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const idPrefix = useId();

	const [isOpen, setIsOpen] = useState(false);

	const minValueParam = searchParams.get("minValue") || "";
	const maxValueParam = searchParams.get("maxValue") || "";

	const [minValueInput, setMinValueInput] = useState(() =>
		normalizeDigitsParam(minValueParam)
	);
	const [maxValueInput, setMaxValueInput] = useState(() =>
		normalizeDigitsParam(maxValueParam)
	);

	const effectivePropertyTypes = useMemo(() => {
		const cleaned = (propertyTypes ?? [])
			.map((t) => t.trim())
			.filter(Boolean);
		return cleaned.length > 0 ? cleaned : FALLBACK_PROPERTY_TYPES;
	}, [propertyTypes]);

	const rawOperacion = searchParams.get("operacion");
	const selectedOperacion: PropertyOperation | null =
		rawOperacion === "venta" || rawOperacion === "alquiler"
			? rawOperacion
			: null;

	const selectedTipo = searchParams.get("tipo")?.trim() || null;

	const rawCurrency = searchParams.get("currency");
	const selectedCurrency: PropertyCurrency | null =
		rawCurrency === "USD" || rawCurrency === "ARS" ? rawCurrency : null;

	const selectedBedrooms = searchParams.get("bedrooms")?.trim() || null;

	const rawGarage = searchParams.get("garage")?.trim();
	const hasGarage = rawGarage === "true" || rawGarage === "1";

	const replaceWithParams = (mutator: (params: URLSearchParams) => void) => {
		const params = new URLSearchParams(searchParams.toString());
		mutator(params);
		params.delete("page");
		const qs = params.toString();
		router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
	};

	const handleOperationToggle = (value: PropertyOperation) => {
		replaceWithParams((params) => {
			if (params.get("operacion") === value) {
				params.delete("operacion");
			} else {
				params.set("operacion", value);
			}
		});
	};

	const handleTipoToggle = (tipo: string) => {
		replaceWithParams((params) => {
			if (params.get("tipo") === tipo) {
				params.delete("tipo");
			} else {
				params.set("tipo", tipo);
			}
		});
	};

	const handleCurrencyToggle = (currency: PropertyCurrency) => {
		replaceWithParams((params) => {
			if (params.get("currency") === currency) {
				params.delete("currency");
			} else {
				params.set("currency", currency);
			}
		});
	};

	const debouncedMinValueUpdate = useDebouncedCallback((value: string) => {
		replaceWithParams((params) => {
			if (value && value.trim() !== "") {
				params.set("minValue", value);
			} else {
				params.delete("minValue");
			}
		});
	}, 250);

	const debouncedMaxValueUpdate = useDebouncedCallback((value: string) => {
		replaceWithParams((params) => {
			if (value && value.trim() !== "") {
				params.set("maxValue", value);
			} else {
				params.delete("maxValue");
			}
		});
	}, 250);

	const handlePriceInputChange = (
		rawValue: string,
		field: "minValue" | "maxValue"
	) => {
		const safeValue = normalizeDigitsParam(rawValue);
		if (field === "minValue") {
			setMinValueInput(safeValue);
			debouncedMinValueUpdate(safeValue);
		} else {
			setMaxValueInput(safeValue);
			debouncedMaxValueUpdate(safeValue);
		}
	};

	const handleNumericKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		const allowedKeys = new Set([
			"Backspace",
			"Delete",
			"ArrowLeft",
			"ArrowRight",
			"Tab",
			"Home",
			"End",
		]);

		if (e.ctrlKey || e.metaKey) return;
		if (allowedKeys.has(e.key)) return;
		if (/^\d$/.test(e.key)) return;

		e.preventDefault();
	};

	const handleBedroomsToggle = (value: string) => {
		replaceWithParams((params) => {
			if (params.get("bedrooms") === value) {
				params.delete("bedrooms");
			} else {
				params.set("bedrooms", value);
			}
		});
	};

	const handleGarageToggle = () => {
		replaceWithParams((params) => {
			const current = params.get("garage")?.trim();
			if (current === "true" || current === "1") {
				params.delete("garage");
			} else {
				params.set("garage", "true");
			}
		});
	};

	const clearAll = () => {
		debouncedMinValueUpdate.cancel();
		debouncedMaxValueUpdate.cancel();
		setMinValueInput("");
		setMaxValueInput("");
		replaceWithParams((params) => {
			params.delete("operacion");
			params.delete("tipo");
			params.delete("currency");
			params.delete("minValue");
			params.delete("maxValue");
			params.delete("bedrooms");
			params.delete("garage");
		});
	};

	useEffect(() => {
		if (!isOpen) return;
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = prev;
		};
	}, [isOpen]);

	useEffect(() => {
		setMinValueInput(normalizeDigitsParam(minValueParam));
	}, [minValueParam]);

	useEffect(() => {
		setMaxValueInput(normalizeDigitsParam(maxValueParam));
	}, [maxValueParam]);

	const currencySuffix = selectedCurrency ? ` (${selectedCurrency})` : "";

	const renderFilterSections = (scope: string) => {
		const minInputId = `${idPrefix}-${scope}-minValue`;
		const maxInputId = `${idPrefix}-${scope}-maxValue`;

		return (
			<>
				<div className={styles.section}>
					<h4 className={styles.sectionTitle}>Operación</h4>
					<div className={styles.toggles}>
						{OPERATION_OPTIONS.map((option) => (
							<FiltroToggle
								key={option.value}
								label={option.label}
								isActive={selectedOperacion === option.value}
								onToggle={() => handleOperationToggle(option.value)}
							/>
						))}
					</div>
				</div>

				<div className={styles.section}>
					<h4 className={styles.sectionTitle}>Tipo de inmueble</h4>
					<div className={styles.toggles}>
						{effectivePropertyTypes.map((tipo) => (
							<FiltroToggle
								key={tipo}
								label={formatPropertyType(tipo)}
								isActive={selectedTipo === tipo}
								onToggle={() => handleTipoToggle(tipo)}
							/>
						))}
					</div>
				</div>

				<div className={styles.section}>
					<h4 className={styles.sectionTitle}>Moneda</h4>
					<div className={styles.togglesRow}>
						<FiltroToggle
							label="USD"
							isActive={selectedCurrency === "USD"}
							onToggle={() => handleCurrencyToggle("USD")}
						/>
						<FiltroToggle
							label="ARS"
							isActive={selectedCurrency === "ARS"}
							onToggle={() => handleCurrencyToggle("ARS")}
						/>
					</div>
				</div>

				<div className={styles.section}>
					<label htmlFor={minInputId} className={styles.sectionTitle}>
						{`Valor mínimo${currencySuffix}`}
					</label>
					<input
						id={minInputId}
						type="text"
						className={styles.input}
						placeholder="Ej: 50.000"
						value={formatWithThousands(minValueInput)}
						inputMode="numeric"
						pattern="[0-9]*"
						onKeyDown={handleNumericKeyDown}
						onChange={(e) =>
							handlePriceInputChange(e.target.value, "minValue")
						}
					/>
				</div>

				<div className={styles.section}>
					<label htmlFor={maxInputId} className={styles.sectionTitle}>
						{`Valor máximo${currencySuffix}`}
					</label>
					<input
						id={maxInputId}
						type="text"
						className={styles.input}
						placeholder="Ej: 120.000"
						value={formatWithThousands(maxValueInput)}
						inputMode="numeric"
						pattern="[0-9]*"
						onKeyDown={handleNumericKeyDown}
						onChange={(e) =>
							handlePriceInputChange(e.target.value, "maxValue")
						}
					/>
				</div>

				<div className={styles.section}>
					<h4 className={styles.sectionTitle}>Dormitorios</h4>
					<div className={styles.chipsRow}>
						{BEDROOM_OPTIONS.map((option) => {
							const isActive = selectedBedrooms === option.value;
							return (
								<button
									key={option.value}
									type="button"
									aria-pressed={isActive}
									className={`${styles.chipBtn} ${
										isActive ? styles.chipBtnActive : ""
									}`}
									onClick={() => handleBedroomsToggle(option.value)}
								>
									{option.label}
								</button>
							);
						})}
					</div>
				</div>

				<div className={styles.section}>
					<h4 className={styles.sectionTitle}>Cochera</h4>
					<div className={styles.toggles}>
						<FiltroToggle
							label="Con cochera"
							isActive={hasGarage}
							onToggle={handleGarageToggle}
						/>
					</div>
				</div>
			</>
		);
	};

	if (inDrawer) {
		return (
			<div className={styles.inDrawerPanel} aria-label="Filtros de propiedades">
				<div className={styles.panelHeader}>
					<h3 className={styles.panelTitle}>Filtros</h3>
					<button
						className={styles.clearBtnInline}
						onClick={clearAll}
						type="button"
					>
						Limpiar
					</button>
				</div>

				{renderFilterSections("drawer")}
			</div>
		);
	}

	return (
		<aside className={styles.sidebar} aria-label="Filtros de propiedades">
			<div className={styles.mobileBar}>
				<button
					className={styles.openBtn}
					onClick={() => setIsOpen(true)}
					type="button"
				>
					Filtrar
				</button>
				<button className={styles.clearBtn} onClick={clearAll} type="button">
					Limpiar
				</button>
			</div>

			<div className={styles.desktopPanel}>
				<div className={styles.panelHeader}>
					<h3 className={styles.panelTitle}>Filtros</h3>
					<button
						className={styles.clearBtnInline}
						onClick={clearAll}
						type="button"
					>
						Limpiar
					</button>
				</div>

				{renderFilterSections("desktop")}
			</div>

			{isOpen && (
				<div
					className={styles.overlay}
					role="dialog"
					aria-modal="true"
					aria-label="Filtros"
					onClick={() => setIsOpen(false)}
				>
					<div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
						<div className={styles.drawerHeader}>
							<h3 className={styles.panelTitle}>Filtros</h3>
							<button
								className={styles.closeBtn}
								onClick={() => setIsOpen(false)}
								aria-label="Cerrar"
								type="button"
							>
								x
							</button>
						</div>

						{renderFilterSections("mobile")}

						<div className={styles.drawerFooter}>
							<button
								className={styles.clearBtn}
								onClick={clearAll}
								type="button"
							>
								Limpiar
							</button>
							<button
								className={styles.applyBtn}
								onClick={() => setIsOpen(false)}
								type="button"
							>
								Ver resultados
							</button>
						</div>
					</div>
				</div>
			)}
		</aside>
	);
};

export default UnifiedFilter;
