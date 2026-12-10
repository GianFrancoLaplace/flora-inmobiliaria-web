import styles from "./propertiesstyles.module.css";

const SKELETON_CARDS = [1, 2, 3, 4, 5, 6];
const SKELETON_FILTERS = [1, 2, 3, 4, 5];

export default function PropertiesLoading() {
	return (
		<main
			className={styles.page}
			style={{ background: "#0f0f10", color: "#f5f5f5" }}
			aria-busy="true"
			aria-label="Cargando propiedades"
		>
			<style>{`
				@keyframes floraPulse {
					0%, 100% { opacity: 0.55; }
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
					gap: 18px;
					padding: 8px 0;
				}
				@media (min-width: 768px) {
					.flora-skel-grid {
						grid-template-columns: repeat(2, minmax(0, 1fr));
						gap: 22px;
					}
				}
				@media (min-width: 1024px) {
					.flora-skel-grid {
						grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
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
								width: 88,
								background: "rgba(255, 220, 43, 0.25)",
								borderColor: "rgba(255, 220, 43, 0.3)",
							}}
						/>
					</div>
				</div>
			</header>

			<div className={styles.container}>
				<div className={styles.layout}>
					<aside className={styles.sidebar} aria-hidden="true">
						<div className={styles.sidebarSticky}>
							<div
								className={styles.sidebarCard}
								style={{
									padding: 16,
									background: "rgba(255, 255, 255, 0.04)",
									borderColor: "rgba(255, 255, 255, 0.1)",
								}}
							>
								<div
									className="flora-skel"
									style={{
										height: 18,
										width: "45%",
										borderRadius: 8,
										background: "rgba(255, 255, 255, 0.12)",
										marginBottom: 18,
									}}
								/>

								{SKELETON_FILTERS.map((idx) => (
									<div key={idx} style={{ marginBottom: 16 }}>
										<div
											className="flora-skel"
											style={{
												height: 12,
												width: "55%",
												borderRadius: 6,
												background: "rgba(255, 255, 255, 0.09)",
												marginBottom: 10,
											}}
										/>
										<div
											className="flora-skel"
											style={{
												height: 44,
												width: "100%",
												borderRadius: 12,
												background: "rgba(255, 255, 255, 0.06)",
												marginBottom: 8,
											}}
										/>
										<div
											className="flora-skel"
											style={{
												height: 44,
												width: "100%",
												borderRadius: 12,
												background: "rgba(255, 255, 255, 0.06)",
											}}
										/>
									</div>
								))}
							</div>
						</div>
					</aside>

					<section className={styles.main} aria-hidden="true">
						<div className={styles.toolbar}>
							<div
								className="flora-skel"
								style={{
									height: 14,
									width: 180,
									borderRadius: 6,
									background: "rgba(255, 255, 255, 0.1)",
								}}
							/>
						</div>

						<div className="flora-skel-grid">
							{SKELETON_CARDS.map((card) => (
								<div
									key={card}
									style={{
										borderRadius: 18,
										overflow: "hidden",
										border: "1px solid rgba(255, 255, 255, 0.1)",
										background: "rgba(255, 255, 255, 0.04)",
									}}
								>
									<div
										className="flora-skel"
										style={{
											position: "relative",
											height: 240,
											background: "rgba(255, 255, 255, 0.07)",
										}}
									>
										<div
											style={{
												position: "absolute",
												top: 12,
												left: 12,
												height: 26,
												width: 72,
												borderRadius: 999,
												background: "rgba(255, 220, 43, 0.35)",
											}}
										/>
									</div>

									<div style={{ padding: "14px 14px 16px" }}>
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
													background: "rgba(255, 255, 255, 0.14)",
												}}
											/>
											<div
												className="flora-skel"
												style={{
													height: 22,
													width: 76,
													borderRadius: 999,
													background: "rgba(255, 255, 255, 0.08)",
												}}
											/>
										</div>

										<div
											className="flora-skel"
											style={{
												height: 16,
												width: "85%",
												borderRadius: 6,
												background: "rgba(255, 255, 255, 0.1)",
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
													borderRadius: 999,
													background: "rgba(255, 255, 255, 0.07)",
												}}
											/>
											<div
												className="flora-skel"
												style={{
													height: 26,
													width: 82,
													borderRadius: 999,
													background: "rgba(255, 255, 255, 0.07)",
												}}
											/>
										</div>
									</div>
								</div>
							))}
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
