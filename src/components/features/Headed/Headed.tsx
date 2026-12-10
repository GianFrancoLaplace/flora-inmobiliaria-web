import styles from "@/components/TechnicalFile/TechnicalSheet.module.css";
import Image from "next/image";

export default function Headed() {
	return (
		<div className={styles.mainAdressProperties}>
			<div className={`${styles.viewInfoAdress} ${styles.showProperties}`}>
				<h1>Av. Avellaneda 987</h1>
				<Image
					src={"/icons/share.png"}
					alt={"Share Icon"}
					width={30}
					height={30}
				/>
			</div>
		</div>
	);
}
