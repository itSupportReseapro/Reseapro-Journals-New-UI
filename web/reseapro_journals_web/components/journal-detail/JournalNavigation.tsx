"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import DropdownMenuItem from "@/assets/links/DropdownMenuItem";
import type { JournalNavigationItem } from "@/lib/journals/types";
import styles from "./journal-detail.module.css";

function closeDropdownsOutsideTarget(nav: HTMLElement | null, target: EventTarget | null) {
  if (!nav) return;

  const openDropdowns = nav.querySelectorAll<HTMLDetailsElement>("details[open]");
  const clickedInsideDropdown = target instanceof Node
    && Array.from(openDropdowns).some((dropdown) => dropdown.contains(target));
  if (clickedInsideDropdown) return;

  openDropdowns.forEach((dropdown) => {
    dropdown.open = false;
  });
}

const defaultItems: JournalNavigationItem[] = [
  { id: "journal-home", label: "Journal Home", href: "#journal-top" },
  { id: "journal-highlights", label: "Journal Highlight", href: "#journal-highlights" },
  { id: "aim-scope", label: "Aim & Scope", href: "#about-journal" },
  { id: "editorial-panel", label: "Editorial Panel", href: "#editorial-panel" },
  {
    id: "author-instruction",
    label: "Author Instruction",
    href: "#author-information",
    hasDropdown: true,
    children: [
      {
        id: "classification-of-countries-according-to-the-world-bank",
        label: "Classification of Countries According to the World Bank",
      },
    ],
  },
  { id: "article-in-press", label: "Article in press", href: "#journal-indexing" },
  { id: "archive", label: "Archive", href: "#journal-indexing" },
  { id: "publication-policies", label: "Publication Policies", href: "#about-journal" },
];

export default function JournalNavigation({
  items = [],
  journalId,
  activeId = "journal-home",
}: {
  items?: JournalNavigationItem[];
  journalId?: string;
  activeId?: string;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownGroupName = useId();
  const navRef = useRef<HTMLElement>(null);
  const backendItems = new Map(items.map((item) => [item.id, item]));
  const navigationItems = defaultItems.map((item) => {
    const backendChildren = backendItems.get(item.id)?.children ?? [];
    const children = Array.from(
      new Map(
        [...(item.children ?? []), ...backendChildren].map((child) => [child.id, child]),
      ).values(),
    );
    const hydratedItem = {
      ...item,
      hasDropdown: Boolean(children?.length),
      children: children?.length ? children : undefined,
    };

    if (!journalId) return hydratedItem;

    const routeForChild = (id: string) => {
      if (id === "editorial-in-chief") return `/journals/${journalId}/editorial-panel/editorial-in-chief`;
      if (id === "editorial-board") return `/journals/${journalId}/editorial-panel/editorial-board`;
      if (item.id === "editorial-panel") return `/journals/${encodeURIComponent(journalId)}/editorial-panel/${encodeURIComponent(id)}`;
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
        href: routeForChild(child.id) || child.href,
      })),
    };
  });

  useEffect(() => {
    const handleDocumentPointerDown = (event: PointerEvent) => {
      closeDropdownsOutsideTarget(navRef.current, event.target);
    };

    document.addEventListener("pointerdown", handleDocumentPointerDown);
    return () => document.removeEventListener("pointerdown", handleDocumentPointerDown);
  }, []);

  return (
    <nav
      aria-label="Journal navigation"
      className={`${styles.journalNav} ${mobileMenuOpen ? styles.journalNavOpen : ""}`}
      onPointerDownCapture={(event) => {
        closeDropdownsOutsideTarget(navRef.current, event.target);
      }}
      ref={navRef}
    >
      <button
        aria-controls="journal-navigation-items"
        aria-expanded={mobileMenuOpen}
        className={styles.mobileJournalMenuToggle}
        onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
        type="button"
      >
        <span className={styles.mobileJournalMenuLabel}>
          <span aria-hidden="true" className={styles.mobileJournalMenuCaret} />
          <span>Journal Menu</span>
        </span>
      </button>
      <div className={styles.journalNavInner} id="journal-navigation-items">
        {navigationItems.map((item) => {
          const isActive = item.id === activeId
            || Boolean(item.children?.some((child) => child.href && pathname === child.href));

          return item.hasDropdown && item.children?.length ? (
            <details className={styles.journalNavDropdown} key={item.id} name={dropdownGroupName}>
              <summary
                className={`${styles.journalNavLink} ${isActive ? styles.activeJournalNavLink : ""}`}
              >
                {item.label}<span aria-hidden="true" className={styles.navCaret} />
              </summary>
              <div className={styles.journalNavMenu}>
                {item.children.map((child) => {
                  const isChildActive = Boolean(child.href && pathname === child.href);

                  return (
                    <DropdownMenuItem
                    href={child.href || "#"}
                    isActive={isChildActive}
                    key={child.id}
                    label={child.label}
                    onClick={() => setMobileMenuOpen(false)}
                    />
                  );
                })}
              </div>
            </details>
          ) : (
            <Link
              aria-current={item.id === activeId ? "page" : undefined}
              className={`${styles.journalNavLink} ${isActive ? styles.activeJournalNavLink : ""}`}
              href={item.href || "#journal-top"}
              key={item.id}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
              {item.hasDropdown ? <span aria-hidden="true" className={styles.navCaret} /> : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

