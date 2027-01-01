"use client";

import { useState } from "react";
import JournalIdentityCard from "@/assets/cards/journal-card/JournalIdentityCard";
import styles from "./article-detail.module.css";

export type ArticleIndexItem = { id: string; label: string };

export default function ArticleReaderRail({
  journalName,
  journalCover,
  journalLogo,
  sections,
  figures,
  tables,
}: {
  journalName: string;
  journalCover?: string;
  journalLogo?: string;
  sections: ArticleIndexItem[];
  figures: ArticleIndexItem[];
  tables: ArticleIndexItem[];
}) {
  const [mediaTab, setMediaTab] = useState<"figures" | "tables">(figures.length ? "figures" : "tables");
  const mediaItems = mediaTab === "figures" ? figures : tables;

  return (
    <aside className={styles.readerRail} aria-label="Article navigation">
      <JournalIdentityCard name={journalName} coverImage={journalCover} logoImage={journalLogo} fallbackImage="/images/ai-robotics-cover.png" className={styles.journalIdentity} />
      <nav className={styles.articleIndex} aria-label="On this page">
        <h2>On this page</h2>
        {sections.length ? (
          <ul>
            {sections.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
          </ul>
        ) : <p className={styles.indexEmpty}>No sections available</p>}
      </nav>
      <div className={styles.railScrollContent}>
        {(figures.length || tables.length) ? (
          <section className={styles.mediaIndex} aria-label="Article figures and tables">
            <div className={styles.mediaTabs} role="tablist" aria-label="Figures and tables">
              <button type="button" role="tab" aria-selected={mediaTab === "figures"} onClick={() => setMediaTab("figures")}>Figures</button>
              <button type="button" role="tab" aria-selected={mediaTab === "tables"} onClick={() => setMediaTab("tables")}>Tables</button>
            </div>
            {mediaItems.length ? <ul className={styles.mediaItems}>{mediaItems.map((item, index) => <li key={item.id}><a href={`#${item.id}`} aria-label={`Go to ${mediaTab === "figures" ? "figure" : "table"} ${index + 1}`}><span className={styles.mediaGlyph} aria-hidden="true">{mediaTab === "figures" ? "▥" : "▤"}</span><span>{mediaTab === "figures" ? `Figure ${index + 1}` : item.label}</span></a></li>)}</ul> : <p className={styles.indexEmpty}>No {mediaTab} available</p>}
          </section>
        ) : null}
      </div>
    </aside>
  );
}
