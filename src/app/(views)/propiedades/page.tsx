import ContactInformation from "@/components/features/ContactInformation/ContactInformation";
import PropertiesClient from "./PropertiesClient";
import styles from "./propertiesstyles.module.css";
import { getProperties, getPropertyTypes } from "@/features/tandilprop/api";
import { parseFilters, buildPropertiesQuery } from "@/features/tandilprop/filters";

type PageProps = {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PropertiesPage({ searchParams }: PageProps) {
	const resolvedSearchParams = await searchParams;
	const filters = parseFilters(resolvedSearchParams);

	const [propertiesData, types] = await Promise.all([
		getProperties(buildPropertiesQuery(filters)),
		getPropertyTypes(),
	]);

	return (
		<main className={styles.page}>
			<ContactInformation />
			<PropertiesClient
				items={propertiesData.items}
				pagination={propertiesData.pagination}
				types={types}
			/>
		</main>
	);
}
