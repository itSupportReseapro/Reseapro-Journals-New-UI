import JournalCover from "./JournalCover";
import styles from "./journal-identity-card.module.css";

export type JournalIdentityCardProps = {
  name: string;
  coverImage?: string;
  logoImage?: string;
  fallbackImage?: string;
  className?: string;
};

/** Shared journal cover, identity and branded card treatment for article rails. */
export default function JournalIdentityCard({
  name,
  coverImage,
  logoImage,
  fallbackImage,
  className = "",
}: JournalIdentityCardProps) {
  return (
    <section className={`${styles.card} ${className}`.trim()} aria-label={`${name} journal` }>
      <div className={styles.coverFrame}>
        <JournalCover title={name} coverImage={coverImage} fallbackImage={fallbackImage} variant="rail" className={styles.cover} />
        <div className={styles.identity}>
          <p>{name}</p>
          {logoImage ? <img className={styles.logo} src={logoImage} alt={`${name} logo`} /> : null}
        </div>
        <span className={styles.brand}>www.reseaprojournals.com</span>
      </div>
    </section>
  );
}
