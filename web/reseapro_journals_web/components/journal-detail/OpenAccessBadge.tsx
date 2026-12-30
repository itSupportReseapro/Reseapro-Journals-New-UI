import Image from "next/image";
import OpenAccessIcon from "@/assets/icons/journal-icon/open-access-mobile.svg";
import styles from "./journal-detail.module.css";

export default function OpenAccessBadge() {
  return (
    <span className={styles.aboutOpenAccess}>
      <Image
        alt="Open Access"
        className={styles.aboutOpenAccessIcon}
        height={16.14}
        src={OpenAccessIcon}
        width={16.14}
      />
    </span>
  );
}
