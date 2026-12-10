import styles from "./propertiesstyles.module.css";

const SKELETON_CARDS = [1, 2, 3, 4, 5, 6];

export default function PropertiesLoading() {
	return (
		<main
			className={styles.page}
			aria-busy="true"
			aria-label="Cargando propiedades"
		>
			<style>{`
				@keyframes floraPulse {
					0%, 100% { opacity: 0.5; }
					50% { opacity: 1; }
				}
				.flora-skel {
					animation: floraPulse 1.5s ease-in-out infinite;
				}
				@media (prefers-reduced-motion: reduce) {
					.flora-skel {
						animation: none;
					}
				}
				.flora-skel-grid {
					display: grid;
					grid-template-columns: 1fr;
					gap: 20px;
					padding: 4px 0;
				}
				@media (min-width: 768px) {
					.flora-skel-grid {
						grid-template-columns: repeat(2, minmax(0, 1fr));
						gap: 22px;
					}
				}
				@media (min-width: 1024px) {
					.flora-skel-grid {
						grid-template-columns: repeat(3, minmax(0, 1fr));
						gap: 24px;
					}
				}
			`}</style>

			<header className={styles.header}>
				<div className={styles.container}>
					<div className={styles.headerRow}>
						<div>
							<h1 className={styles.title}>Propiedades</h1>
							<p className={styles.subtitle}>
								Cargando propiedades disponibles en Tandil…
							</p>
						</div>

						<div
							className={`${styles.mobileFilterBtn} flora-skel`}
							aria-hidden="true"
							style={{
								width: 96,
								background: "rgba(245, 196, 0, 0.3)",
								borderColor: "rgba(245, 196, 0, 0.4)",
							}}
						/>
					</div>

					<div className={styles.filterBarDesktop} aria-hidden="true">
						<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
							<div
								className="flora-skel"
								style={{ height: 40, width: 210, borderRadius: 10, background: "#eff1f3" }}
							/>
							<div
								className="flora-skel"
								style={{ height: 40, width: 180, borderRadius: 10, background: "#eff1f3" }}
							/>
							<div
								className="flora-skel"
								style={{ height: 40, flex: "1 1 260px", borderRadius: 10, background: "#eff1f3" }}
							/>
							<div
								className="flora-skel"
								style={{ height: 40, width: 130, borderRadius: 10, background: "#eff1f3" }}
							/>
							<div
								className="flora-skel"
								style={{ height: 40, width: 120, borderRadius: 10, background: "#eff1f3" }}
							/>
						</div>
					</div>
				</div>
			</header>

			<div className={styles.container}>
				<section className={styles.main} aria-hidden="true">
					<div className={styles.toolbar}>
						<div
							className="flora-skel"
							style={{
								height: 14,
								width: 180,
								borderRadius: 6,
								background: "#e5e7eb",
							}}
						/>
					</div>

					<div className="flora-skel-grid">
						{SKELETON_CARDS.map((card) => (
							<div
								key={card}
								style={{
									borderRadius: 16,
									overflow: "hidden",
									border: "1px solid #e5e7eb",
									background: "#ffffff",
								}}
							>
								<div
									className="flora-skel"
									style={{
										position: "relative",
										height: 220,
										background: "#eff1f3",
									}}
								>
									<div
										style={{
											position: "absolute",
											top: 12,
											left: 12,
											height: 24,
											width: 72,
											borderRadius: 999,
											background: "rgba(245, 196, 0, 0.45)",
										}}
									/>
								</div>

								<div style={{ padding: "16px 18px" }}>
									<div
										style={{
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center",
											gap: 10,
										}}
									>
										<div
											className="flora-skel"
											style={{
												height: 20,
												width: "45%",
												borderRadius: 8,
												background: "#e5e7eb",
											}}
										/>
										<div
											className="flora-skel"
											style={{
												height: 22,
												width: 72,
												borderRadius: 999,
												background: "#f3f4f6",
											}}
										/>
									</div>

									<div
										className="flora-skel"
										style={{
											height: 15,
											width: "82%",
											borderRadius: 6,
											background: "#eff1f3",
											marginTop: 12,
										}}
									/>

									<div
										style={{
											display: "flex",
											gap: 8,
											marginTop: 14,
										}}
									>
										<div
											className="flora-skel"
											style={{
												height: 26,
												width: 68,
												borderRadius: 8,
												background: "#f3f4f6",
											}}
										/>
										<div
											className="flora-skel"
											style={{
												height: 26,
												width: 82,
												borderRadius: 8,
												background: "#f3f4f6",
											}}
										/>
									</div>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</main>
	);
}
