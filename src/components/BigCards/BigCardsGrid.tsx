import BigCard from "./BigCard";
import styles from "./BigCard.module.css";
import type { PublicProperty } from "@/features/tandilprop/types";

type Props = {
	properties: PublicProperty[];
	label?: string;
};

export default function BigCardsGrid({ properties, label }: Props) {
	return (
		<div className={styles.grid}>
			{properties.map((property) => (
				<BigCard key={property.id} property={property} label={label} />
			))}
		</div>
	);
}
