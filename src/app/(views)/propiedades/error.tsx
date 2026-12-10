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
						padding: "36px 28px",
						borderRadius: 18,
						background: "#ffffff",
						border: "1px solid #e5e7eb",
						borderTop: "4px solid #f5c400",
						boxShadow: "0 14px 36px rgba(26, 28, 30, 0.08)",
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
							background: "rgba(245, 196, 0, 0.16)",
							color: "#1a1c1e",
							fontSize: 22,
							fontWeight: 800,
						}}
					>
						!
					</div>

					<h1
						style={{
							margin: 0,
							fontFamily: "var(--display-font)",
							fontSize: 24,
							fontWeight: 400,
							letterSpacing: "-0.015em",
							color: "#1a1c1e",
						}}
					>
						No pudimos cargar las propiedades
					</h1>

					<p
						style={{
							margin: "10px 0 24px",
							fontSize: 14.5,
							lineHeight: 1.6,
							color: "#6b7280",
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
							padding: "0 26px",
							borderRadius: 999,
							border: "1px solid #f5c400",
							background: "#f5c400",
							color: "#1a1c1e",
							fontSize: 14.5,
							fontWeight: 700,
							boxShadow: "0 8px 20px rgba(245, 196, 0, 0.28)",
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
