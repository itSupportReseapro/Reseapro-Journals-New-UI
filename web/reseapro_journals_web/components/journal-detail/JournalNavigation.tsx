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
  { id: "article-in-press", label: "Article in Press", href: "#journal-indexing" },
  { id: "archive", label: "Archive", href: "#journal-indexing" },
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
  const fallbackMenuIds = ["editorial-panel"];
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
      if (item.id === "author-instruction") return `/journals/${encodeURIComponent(journalId)}/author-instruction/${encodeURIComponent(id)}`;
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

  const dynamicItemIds = new Set([
    "about",
    "aim-scope",
    "journal-highlights",
    "publication-timeline",
    "publication-policies",
    "author-instruction",
    "indexing",
  ]);
  const dynamicItems = navigationItems.filter((item) => dynamicItemIds.has(item.id));
  const primaryItems = navigationItems.filter((item) => !dynamicItemIds.has(item.id));
  const moreChildren = dynamicItems.flatMap((item) => item.children?.length
    ? item.children.map((child) => ({
        ...child,
        id: `${item.id}-${child.id}`,
      }))
    : item.href
      ? [{ id: item.id, label: item.label, href: item.href }]
      : []);
  const firstDynamicIndex = navigationItems.findIndex((item) => dynamicItemIds.has(item.id));
  const navigationWithMore = moreChildren.length
    ? [
        ...primaryItems.slice(0, firstDynamicIndex),
        { id: "more", label: "More", href: "#", hasDropdown: true, children: moreChildren },
        ...primaryItems.slice(firstDynamicIndex),
      ]
    : primaryItems;

  return (
    <nav aria-label="Journal navigation" className={styles.journalNav}>
      <div className={styles.journalNavInner}>
        {navigationWithMore.map((item) => (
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

