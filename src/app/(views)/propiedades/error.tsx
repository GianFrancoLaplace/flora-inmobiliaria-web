"use client";

import { useEffect } from "react";
import styles from "./propertiesstyles.module.css";

type PropertiesErrorProps = {
	error: Error & { digest?: string };
	reset: () => void;
};

export default function PropertiesError({
	error,
	reset,
}: PropertiesErrorProps) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<main
			className={styles.page}
			style={{
				background: "#0f0f10",
				color: "#f5f5f5",
				display: "flex",
				alignItems: "center",
			}}
		>
			<div className={styles.container}>
				<div
					role="alert"
					style={{
						maxWidth: 520,
						margin: "48px auto",
						padding: "32px 24px",
						borderRadius: 18,
						background: "rgba(255, 255, 255, 0.04)",
						border: "1px solid rgba(255, 220, 43, 0.28)",
						boxShadow: "0 18px 42px rgba(0, 0, 0, 0.35)",
						textAlign: "center",
					}}
				>
					<div
						aria-hidden="true"
						style={{
							width: 48,
							height: 48,
							margin: "0 auto 16px",
							borderRadius: 999,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							background: "rgba(255, 220, 43, 0.14)",
							border: "1px solid rgba(255, 220, 43, 0.4)",
							color: "var(--secondary-color-5, #ffdc2b)",
							fontSize: 22,
							fontWeight: 800,
						}}
					>
						!
					</div>

					<h1
						style={{
							margin: 0,
							fontSize: 22,
							fontWeight: 700,
							letterSpacing: "-0.01em",
							color: "#f5f5f5",
						}}
					>
						No pudimos cargar las propiedades
					</h1>

					<p
						style={{
							margin: "10px 0 24px",
							fontSize: 14.5,
							lineHeight: 1.55,
							color: "rgba(245, 245, 245, 0.76)",
						}}
					>
						Ocurrió un inconveniente al consultar el listado de propiedades.
						Por favor, intentá nuevamente en unos instantes.
					</p>

					<button
						type="button"
						onClick={() => reset()}
						style={{
							margin: "0 auto",
							height: 44,
							padding: "0 24px",
							borderRadius: 999,
							border: "1px solid rgba(255, 220, 43, 0.55)",
							background: "var(--secondary-color-5, #ffdc2b)",
							color: "var(--almost-black, #111111)",
							fontSize: 14.5,
							fontWeight: 700,
							boxShadow: "0 8px 20px rgba(0, 0, 0, 0.28)",
							cursor: "pointer",
						}}
					>
						Reintentar
					</button>
				</div>
			</div>
		</main>
	);
}
