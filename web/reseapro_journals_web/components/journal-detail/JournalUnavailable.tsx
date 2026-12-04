import Link from "next/link";
import Card from "@/assets/cards/Card";
import SiteFooter from "@/components/site-footer/SiteFooter";
import styles from "./journal-detail.module.css";

export default function JournalUnavailable({ retryAfter }: { retryAfter?: string }) {
  const retrySeconds = retryAfter
    ? Number.isFinite(Number(retryAfter))
      ? Math.ceil(Number(retryAfter))
      : Math.max(0, Math.ceil((Date.parse(retryAfter) - Date.now()) / 1000))
    : 0;

  return (
    <>
      <main className={styles.unavailablePage}>
        <Card className={styles.unavailableCard} padding="lg" radius="md" variant="outlined">
          <h1>Journal details are temporarily unavailable</h1>
          <p>
            {retrySeconds > 0
              ? `The service asked us to wait ${retrySeconds} seconds before trying again. Please try again later or return to the journal list.`
              : "Please try again later or return to the journal list."}
          </p>
          <Link href="/journals">Back to all journals</Link>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}

