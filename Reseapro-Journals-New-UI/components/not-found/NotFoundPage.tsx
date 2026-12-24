"use client";

import { useRouter } from "next/navigation";
import PrimaryButton from "@/assets/buttons/primary-button";
import styles from "./not-found.module.css";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <main className={styles.page}>
      <section aria-labelledby="not-found-title" className={styles.content}>
        <span aria-hidden="true" className={styles.watermark}>404</span>
        <h1 id="not-found-title">We couldn’t find that page</h1>
        <p>The link may be outdated, or the page may have moved. Browse our journals or return to the homepage.</p>
        <PrimaryButton
          className={styles.homeButton}
          leftIcon={null}
          onClick={() => router.push("/")}
          rightIcon={(
            <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 16 16" width="16">
              <path d="M3.25 12.75 12.5 3.5M5 3.5h7.5V11" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          )}
          size="md"
          type="button"
        >
          Go to homepage
        </PrimaryButton>
      </section>
    </main>
  );
}
