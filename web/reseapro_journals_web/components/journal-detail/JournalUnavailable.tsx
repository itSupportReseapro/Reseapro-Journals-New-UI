"use client";

import Link from "next/link";
import Card from "@/assets/cards/Card";
import SiteFooter from "@/components/site-footer/SiteFooter";
import styles from "./journal-detail.module.css";

export default function JournalUnavailable({ retryAfter }: { retryAfter?: string }) {
  const numericDelay = retryAfter ? Number(retryAfter) : 0;
  const retrySeconds = Number.isFinite(numericDelay) ? Math.max(0, Math.ceil(numericDelay)) : 0;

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

