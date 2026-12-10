"use client";

import { useId, useMemo, useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { Car, RotateCcw } from "lucide-react";

import { formatPropertyType } from "@/features/tandilprop/format";
import type { PropertyCurrency, PropertyOperation } from "@/features/tandilprop/types";
import styles from "./filterPropAdmin.module.css";

const MAX_PRICE_FILTER = 2_147_483_647;

const FALLBACK_PROPERTY_TYPES = [
	"casa",
	"departamento",
	"lote",
	"local_comercial",
];

const OPERATION_OPTIONS: Array<{ label: string; value: PropertyOperation }> = [
	{ label: "Venta", value: "venta" },
	{ label: "Alquiler", value: "alquiler" },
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

	const selectedTipo = searchParams.get("tipo")?.trim() || "";

	const rawCurrency = searchParams.get("currency");
	const selectedCurrency: PropertyCurrency | null =
		rawCurrency === "USD" || rawCurrency === "ARS" ? rawCurrency : null;

	const selectedBedrooms = searchParams.get("bedrooms")?.trim() || null;

	const rawGarage = searchParams.get("garage")?.trim();
	const hasGarage = rawGarage === "true" || rawGarage === "1";

	const hasActiveFilters = Boolean(
		selectedOperacion ||
			selectedTipo ||
			selectedCurrency ||
			minValueInput ||
			maxValueInput ||
			selectedBedrooms ||
			hasGarage
	);

	const replaceWithParams = (mutator: (params: URLSearchParams) => void) => {
		const params = new URLSearchParams(searchParams.toString());
		mutator(params);
		params.delete("page");
		const qs = params.toString();
		router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
	};

	const handleOperationSelect = (value: PropertyOperation | null) => {
		replaceWithParams((params) => {
			if (!value || params.get("operacion") === value) {
				params.delete("operacion");
			} else {
				params.set("operacion", value);
			}
		});
	};

	const handleTipoChange = (tipo: string) => {
		replaceWithParams((params) => {
			if (!tipo) {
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
		setMinValueInput(normalizeDigitsParam(minValueParam));
	}, [minValueParam]);

	useEffect(() => {
		setMaxValueInput(normalizeDigitsParam(maxValueParam));
	}, [maxValueParam]);

	const tipoId = `${idPrefix}-tipo`;
	const minInputId = `${idPrefix}-minValue`;
	const maxInputId = `${idPrefix}-maxValue`;
	const currencySuffix = selectedCurrency ? ` (${selectedCurrency})` : "";

	return (
		<div
			className={inDrawer ? styles.drawerLayout : styles.topBar}
			role="region"
			aria-label="Filtros de propiedades"
		>
			{/* Operación */}
			<div className={styles.group}>
				<span className={styles.label}>Operación</span>
				<div className={styles.segmented} role="group" aria-label="Operación">
					<button
						type="button"
						className={`${styles.segBtn} ${
							selectedOperacion === null ? styles.segBtnActive : ""
						}`}
						aria-pressed={selectedOperacion === null}
						onClick={() => handleOperationSelect(null)}
					>
						Todas
					</button>
					{OPERATION_OPTIONS.map((opt) => {
						const active = selectedOperacion === opt.value;
						return (
							<button
								key={opt.value}
								type="button"
								className={`${styles.segBtn} ${
									active ? styles.segBtnActive : ""
								}`}
								aria-pressed={active}
								onClick={() => handleOperationSelect(opt.value)}
							>
								{opt.label}
							</button>
						);
					})}
				</div>
			</div>

			{/* Tipo */}
			<div className={styles.group}>
				<label htmlFor={tipoId} className={styles.label}>
					Tipo de inmueble
				</label>
				<select
					id={tipoId}
					className={styles.select}
					value={selectedTipo}
					onChange={(e) => handleTipoChange(e.target.value)}
				>
					<option value="">Todos los tipos</option>
					{effectivePropertyTypes.map((tipo) => (
						<option key={tipo} value={tipo}>
							{formatPropertyType(tipo)}
						</option>
					))}
				</select>
			</div>

			{/* Moneda + Precio mínimo y máximo */}
			<div className={`${styles.group} ${styles.priceGroup}`}>
				<span className={styles.label}>{`Precio${currencySuffix}`}</span>
				<div className={styles.priceControls}>
					<div className={styles.currencyToggle} role="group" aria-label="Moneda">
						<button
							type="button"
							className={`${styles.currBtn} ${
								selectedCurrency === "USD" ? styles.currBtnActive : ""
							}`}
							aria-pressed={selectedCurrency === "USD"}
							onClick={() => handleCurrencyToggle("USD")}
						>
							USD
						</button>
						<button
							type="button"
							className={`${styles.currBtn} ${
								selectedCurrency === "ARS" ? styles.currBtnActive : ""
							}`}
							aria-pressed={selectedCurrency === "ARS"}
							onClick={() => handleCurrencyToggle("ARS")}
						>
							ARS
						</button>
					</div>

					<input
						id={minInputId}
						type="text"
						className={styles.input}
						placeholder="Mín."
						aria-label={`Precio mínimo${currencySuffix}`}
						value={formatWithThousands(minValueInput)}
						inputMode="numeric"
						pattern="[0-9]*"
						onKeyDown={handleNumericKeyDown}
						onChange={(e) =>
							handlePriceInputChange(e.target.value, "minValue")
						}
					/>
					<span className={styles.rangeDash} aria-hidden="true">
						–
					</span>
					<input
						id={maxInputId}
						type="text"
						className={styles.input}
						placeholder="Máx."
						aria-label={`Precio máximo${currencySuffix}`}
						value={formatWithThousands(maxValueInput)}
						inputMode="numeric"
						pattern="[0-9]*"
						onKeyDown={handleNumericKeyDown}
						onChange={(e) =>
							handlePriceInputChange(e.target.value, "maxValue")
						}
					/>
				</div>
			</div>

			{/* Dormitorios */}
			<div className={styles.group}>
				<span className={styles.label}>Dormitorios</span>
				<div className={styles.segmented} role="group" aria-label="Dormitorios">
					{BEDROOM_OPTIONS.map((option) => {
						const active = selectedBedrooms === option.value;
						return (
							<button
								key={option.value}
								type="button"
								aria-pressed={active}
								className={`${styles.segBtn} ${styles.bedBtn} ${
									active ? styles.segBtnActive : ""
								}`}
								onClick={() => handleBedroomsToggle(option.value)}
							>
								{option.label}
							</button>
						);
					})}
				</div>
			</div>

			{/* Cochera */}
			<div className={styles.group}>
				<span className={styles.label}>Cochera</span>
				<button
					type="button"
					aria-pressed={hasGarage}
					className={`${styles.togglePill} ${
						hasGarage ? styles.togglePillActive : ""
					}`}
					onClick={handleGarageToggle}
				>
					<Car size={15} />
					<span>Con cochera</span>
				</button>
			</div>

			{/* Limpiar */}
			<div className={styles.actionsGroup}>
				<button
					type="button"
					className={styles.clearBtn}
					onClick={clearAll}
					disabled={!hasActiveFilters}
					title="Limpiar filtros"
				>
					<RotateCcw size={14} />
					<span>Limpiar</span>
				</button>
			</div>
		</div>
	);
};

export default UnifiedFilter;
