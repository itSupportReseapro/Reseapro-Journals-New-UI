"use client";

import EmptyState from "@/components/empty-state/EmptyState";
import SiteFooter from "@/components/site-footer/SiteFooter";
import styles from "./journal-detail.module.css";

export default function JournalUnavailable({ retryAfter }: { retryAfter?: string }) {
  const numericDelay = retryAfter ? Number(retryAfter) : 0;
  const retrySeconds = Number.isFinite(numericDelay) ? Math.max(0, Math.ceil(numericDelay)) : 0;

  return (
    <>
      <main className={styles.unavailablePage}>
        <EmptyState
          title="Journal details are temporarily unavailable."
          description={retrySeconds > 0
            ? `The service asked us to wait ${retrySeconds} seconds before trying again. Please return to the journal list afterward.`
            : "We’re having trouble loading this journal. Please try again later or return to the journal list."}
          href="/journals"
          buttonLabel="Go to journals"
        />
      </main>
      <SiteFooter />
    </>
  );
}

