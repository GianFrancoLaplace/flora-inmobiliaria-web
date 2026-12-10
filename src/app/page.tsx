export const revalidate = 60;

import styles from "./page.module.css";
import HomeF from "@/components/Home/Home";
import BigCardsGrid from "@/components/BigCards/BigCardsGrid";
import Link from "next/link";

import { getLatestProperties } from "@/features/tandilprop/api";
import type { PublicProperty } from "@/features/tandilprop/types";

export default async function Page() {
	let properties: PublicProperty[] = [];
	try {
		properties = await getLatestProperties(3);
	} catch (error) {
		console.error("Error fetching latest properties:", error);
		properties = [];
	}

	return (
		<div className={`${styles.page} ${styles.container}`}>
			<HomeF />

			<section className={styles.presentationProperties}>
				<header className={styles.heroText}>
					<div className={styles.actions}>
						<Link href={"/propiedades"} className={styles.linkProperties}>
							<button type="button" className={styles.primaryBtn}>
								Explorar propiedades
							</button>
						</Link>

						<Link href={"https://wa.me/2494208037"} className={styles.linkProperties}>
							<button type="button" className={styles.secondaryBtn}>
								Enviar un mensaje
							</button>
						</Link>
					</div>
				</header>

				<div className={styles.sectionHeader}>
					<h2>Novedades</h2>
					<p>Últimas propiedades seleccionadas en Tandil</p>
				</div>

				<section className={styles.cardsSection}>
					<BigCardsGrid properties={properties} />
				</section>
				<div className={styles.bottomCta}>
					<Link href={"/propiedades"} className={styles.linkProperties}>
						<button type="button" className={styles.allPropertiesBtn}>
							Ver todas las propiedades →
						</button>
					</Link>
				</div>
			</section>
		</div>
	);
}
