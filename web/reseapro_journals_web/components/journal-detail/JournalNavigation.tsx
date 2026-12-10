"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { JournalNavigationItem } from "@/lib/journals/types";
import styles from "./journal-detail.module.css";

const defaultItems: JournalNavigationItem[] = [
  { id: "journal-home", label: "Journal Home", href: "#journal-top" },
  { id: "aim-scope", label: "Aim & Scope", href: "#about-journal" },
  {
    id: "editorial-panel",
    label: "Editorial Panel",
    href: "#editorial-panel",
    hasDropdown: true,
    children: [
      { id: "editorial-in-chief", label: "Editorial in Chief", href: "#editorial-in-chief" },
      { id: "editorial-board", label: "Editorial Board", href: "#editorial-board" },
    ],
  },
  {
    id: "author-instruction",
    label: "Author Instruction",
    href: "#author-information",
    hasDropdown: true,
    children: [
      { id: "author-guidelines", label: "Author Guidelines", href: "#author-guidelines" },
      { id: "peer-review-process", label: "Peer Review Process", href: "#peer-review-process" },
    ],
  },
  { id: "article-in-press", label: "Article in Press", href: "#journal-indexing" },
  { id: "archive", label: "Archive", href: "#journal-indexing" },
  {
    id: "publication-policies",
    label: "Publication Policies",
    href: "#about-journal",
    hasDropdown: true,
    children: [
      { id: "conflict-of-interest", label: "Conflict of Interest", href: "#conflict-of-interest" },
      { id: "human-animal-rights", label: "Human & Animal Rights", href: "#human-animal-rights" },
      { id: "informed-consent", label: "Informed Consent", href: "#informed-consent" },
      { id: "data-sharing-policy", label: "Data Sharing Policy", href: "#data-sharing-policy" },
      { id: "ethics", label: "Ethics", href: "#ethics" },
      { id: "generative-ai-policy", label: "Generative AI Policy", href: "#generative-ai-policy" },
      { id: "terms-conditions", label: "Terms & Conditions", href: "#terms-conditions" },
    ],
  },
];

export default function JournalNavigation({
  items,
  journalId,
  activeId = "journal-home",
}: {
  items?: JournalNavigationItem[];
  journalId?: string;
  activeId?: string;
}) {
  const pathname = usePathname();
  const fallbackMenuIds = ["aim-scope", "editorial-panel", "author-instruction", "publication-policies"];
  const sourceItems = items?.length
    ? [
        ...items,
        ...fallbackMenuIds
          .filter((id) => !items.some((item) => item.id === id))
          .map((id) => defaultItems.find((item) => item.id === id)!),
      ]
    : defaultItems;
  const fallbackItems = new Map(defaultItems.map((item) => [item.id, item]));
  const navigationItems = sourceItems.map((item) => {
    const fallback = fallbackItems.get(item.id);
    const hydratedItem = item.children?.length || !fallback?.children?.length
      ? item
      : { ...item, children: fallback.children };

    if (!journalId) return hydratedItem;

    const routeForChild = (id: string) => {
      if (id === "editorial-in-chief") return `/journals/${journalId}/editorial-panel/editorial-in-chief`;
      if (id === "editorial-board") return `/journals/${journalId}/editorial-panel/editorial-board`;
      if (id === "author-guidelines") return `/journals/${journalId}/author-instruction/author-guidelines`;
      if (id === "peer-review-process") return `/journals/${journalId}/author-instruction/peer-review-process`;
      if (id === "conflict-of-interest") return `/journals/${journalId}/publication-policies/conflict-of-interest`;
      if (id === "human-animal-rights") return `/journals/${journalId}/publication-policies/human-animal-rights`;
      if (id === "informed-consent") return `/journals/${journalId}/publication-policies/informed-consent`;
      if (id === "data-sharing-policy") return `/journals/${journalId}/publication-policies/data-sharing-policy`;
      if (id === "ethics") return `/journals/${journalId}/publication-policies/ethics`;
      if (id === "generative-ai-policy") return `/journals/${journalId}/publication-policies/generative-ai-policy`;
      if (id === "terms-conditions") return `/journals/${journalId}/publication-policies/terms-conditions`;
      if (item.id === "publication-policies") return `/journals/${encodeURIComponent(journalId)}/publication-policies/${encodeURIComponent(id)}`;
      if (item.id === "journal-highlights") return `/journals/${encodeURIComponent(journalId)}/highlights/${encodeURIComponent(id)}`;
      return undefined;
    };

    return {
      ...hydratedItem,
      href: hydratedItem.id === "journal-home"
        ? `/journals/${journalId}`
        : hydratedItem.id === "aim-scope"
          ? `/journals/${journalId}/aim-and-scope`
          : hydratedItem.href,
      children: hydratedItem.children?.map((child) => ({
        ...child,
          href: routeForChild(child.id) || (hydratedItem.id === "journal-highlights" ? `/journals/${encodeURIComponent(journalId)}/highlights/${encodeURIComponent(child.id)}` : child.href),
      })),
    };
  });

  return (
    <nav aria-label="Journal navigation" className={styles.journalNav}>
      <div className={styles.journalNavInner}>
        {navigationItems.map((item) => (
          item.hasDropdown && item.children?.length ? (
            <details className={styles.journalNavDropdown} key={item.id}>
              <summary className={`${styles.journalNavLink} ${item.id === activeId || item.children.some((child) => child.href && pathname === child.href) ? styles.activeJournalNavLink : ""}`}>
                {item.children.find((child) => child.href && pathname === child.href)?.label || item.label}<span aria-hidden="true" className={styles.navCaret} />
              </summary>
              <div className={styles.journalNavMenu}>
                {item.children.map((child) => <Link className={child.href && pathname === child.href ? styles.activeJournalNavOption : ""} href={child.href || "#"} key={child.id}>{child.label}</Link>)}
              </div>
            </details>
          ) : (
            <Link
              aria-current={item.id === activeId ? "page" : undefined}
              className={`${styles.journalNavLink} ${item.id === activeId ? styles.activeJournalNavLink : ""}`}
              href={item.href || "#journal-top"}
              key={item.id}
            >
              {item.label}
              {item.hasDropdown ? <span aria-hidden="true" className={styles.navCaret} /> : null}
            </Link>
          )
        ))}
      </div>
    </nav>
  );
}

