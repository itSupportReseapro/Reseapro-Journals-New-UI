import Link from "next/link";
import type { JournalNavigationItem } from "@/lib/journals/types";
import styles from "./journal-detail.module.css";

const defaultItems: JournalNavigationItem[] = [
  { id: "journal-home", label: "Journal Home", href: "#journal-top" },
  { id: "aim-scope", label: "Aim & Scope", href: "#about-journal" },
  { id: "editorial-panel", label: "Editorial Panel", href: "#journal-indexing", hasDropdown: true },
  { id: "author-instruction", label: "Author Instruction", href: "#author-information", hasDropdown: true },
  { id: "article-in-press", label: "Article in Press", href: "#journal-indexing" },
  { id: "archive", label: "Archive", href: "#journal-indexing" },
  { id: "publication-policies", label: "Publication Policies", href: "#about-journal", hasDropdown: true },
  { id: "journal-highlights", label: "Journal Highlights", href: "#journal-glance", hasDropdown: true },
];

export default function JournalNavigation({
  items,
}: {
  items?: JournalNavigationItem[];
}) {
  const navigationItems = items?.length ? items : defaultItems;

  return (
    <nav aria-label="Journal navigation" className={styles.journalNav}>
      <div className={styles.journalNavInner}>
        {navigationItems.map((item, index) => (
          <Link
            aria-current={index === 0 ? "page" : undefined}
            className={`${styles.journalNavLink} ${index === 0 ? styles.activeJournalNavLink : ""}`}
            href={item.href || "#journal-top"}
            key={item.id}
          >
            {item.label}
            {item.hasDropdown ? (
              <span aria-hidden="true" className={styles.navCaret} />
            ) : null}
          </Link>
        ))}
      </div>
    </nav>
  );
}

