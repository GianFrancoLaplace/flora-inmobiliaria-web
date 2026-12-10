import styles from "./SmallCardsGrid.module.css";
import SmallCard from "./SmallCard";
import type { PublicProperty } from "@/features/tandilprop/types";

type Props = {
	properties: PublicProperty[];
};

export default function SmallCardsGrid({ properties }: Props) {
	if (!properties.length) {
		return <p className={styles.empty}>No hay propiedades para mostrar.</p>;
	}

	return (
		<div className={styles.grid}>
			{properties.map((property) => (
				<SmallCard key={property.id} property={property} />
			))}
		</div>
	);
}
