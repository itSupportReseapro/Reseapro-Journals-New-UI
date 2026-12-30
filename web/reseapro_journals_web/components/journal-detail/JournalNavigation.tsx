"use client";

import { useEffect, useId, useMemo, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import ChevronIcon from "@/assets/icons/navbar-icon/dropdown-arrow.svg";
import SubmitManuscriptButton from "@/components/navbar/desktop/SubmitManuscriptButton";
import { useSetJournalNavigation } from "@/components/navbar/JournalNavigationContext";
import DropdownMenuItem from "@/assets/links/DropdownMenuItem";
import selectStyles from "@/assets/inputs/select/design-select.module.css";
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
  { id: "journal-highlights", label: "Journal Highlights", href: "#journal-highlights" },
  { id: "aim-scope", label: "Aim & Scope", href: "#aim-and-scope" },
  {
    id: "editorial-panel",
    label: "Editorial Panel",
    href: "#editorial-panel",
    hasDropdown: true,
    children: [
      { id: "editorial-in-chief", label: "Editorial in Chief" },
      { id: "editorial-board", label: "Editorial Board" },
    ],
  },
  { id: "author-instruction", label: "Author Instructions", href: "#author-instruction" },
  { id: "article-in-press", label: "Article in Press", href: "#article-in-press" },
  { id: "archive", label: "Archive", href: "#archive" },
  { id: "publication-policies", label: "Publication Policies", href: "#publication-policies" },
];

const staticAuthorInstructionChildren: JournalNavigationItem[] = [
  {
    id: "classification-of-countries-according-to-the-world-bank",
    label: "Classification of Countries According to the World Bank",
  },
];

const emptyItems: JournalNavigationItem[] = [];

function uniqueChildren(children: NonNullable<JournalNavigationItem["children"]>) {
  const seenIds = new Set<string>();
  const seenLabels = new Set<string>();

  return children.filter((child) => {
    const id = child.id.trim().toLowerCase();
    const label = child.label.trim().toLowerCase();
    if (seenIds.has(id) || seenLabels.has(label)) return false;
    seenIds.add(id);
    seenLabels.add(label);
    return true;
  });
}

export default function JournalNavigation({
  items = emptyItems,
  journalId,
  activeId = "journal-home",
  topBar = false,
  logoImage,
}: {
  items?: JournalNavigationItem[];
  journalId?: string;
  activeId?: string;
  topBar?: boolean;
  logoImage?: string;
}) {
  const pathname = usePathname();
  const setJournalNavigation = useSetJournalNavigation();
  const dropdownGroupName = useId();
  const navRef = useRef<HTMLElement>(null);
  const navigationItems = useMemo(() => {
    const backendItems = new Map(items.map((item) => [item.id, item]));
    return defaultItems.map((item) => {
      const backendChildren = backendItems.get(item.id)?.children;
      const children = item.id === "author-instruction"
        ? [...(backendChildren?.length ? backendChildren : item.children ?? []), ...staticAuthorInstructionChildren.filter(
            (staticChild) => !(backendChildren?.length ? backendChildren : item.children ?? []).some((child) => child.id === staticChild.id),
          )]
        : backendChildren?.length ? backendChildren : item.children;
      const distinctChildren = children ? uniqueChildren(children) : undefined;
      const hydratedItem = {
        ...item,
        label: backendItems.get(item.id)?.label || item.label,
        hasDropdown: Boolean(distinctChildren?.length),
        children: distinctChildren?.length ? distinctChildren : undefined,
      };

      if (!journalId) return hydratedItem;

      const routeForChild = (id: string) => {
        if (id === "editorial-in-chief") return `/journals/${encodeURIComponent(journalId)}/editorial-panel/editorial-in-chief`;
        if (id === "editorial-board") return `/journals/${encodeURIComponent(journalId)}/editorial-panel/editorial-board`;
        if (item.id === "editorial-panel") return `/journals/${encodeURIComponent(journalId)}/editorial-panel/${encodeURIComponent(id)}`;
        if (item.id === "author-instruction") return `/journals/${encodeURIComponent(journalId)}/author-instruction/${encodeURIComponent(id)}`;
        if (item.id === "publication-policies") return `/journals/${encodeURIComponent(journalId)}/publication-policies/${encodeURIComponent(id)}`;
        if (item.id === "journal-highlights") return `/journals/${encodeURIComponent(journalId)}/highlights/${encodeURIComponent(id)}`;
        return undefined;
      };

      const sectionRoute: Record<string, string> = {
        "journal-home": `/journals/${encodeURIComponent(journalId)}`,
        "aim-scope": `/journals/${encodeURIComponent(journalId)}/aim-and-scope`,
        "editorial-panel": `/journals/${encodeURIComponent(journalId)}/editorial-panel`,
        "article-in-press": `/journals/${encodeURIComponent(journalId)}/article-in-press`,
        archive: `/journals/${encodeURIComponent(journalId)}/archive`,
      };

      return {
        ...hydratedItem,
        href: sectionRoute[hydratedItem.id] ?? hydratedItem.href,
        children: hydratedItem.children?.map((child) => ({
          ...child,
          href: routeForChild(child.id) || child.href,
        })),
      };
    });
  }, [items, journalId]);

  useEffect(() => {
    if (!pathname || !journalId) return;
    const journalPath = `/journals/${encodeURIComponent(journalId)}`;
    if (pathname !== journalPath && !pathname.startsWith(`${journalPath}/`)) return;
    const navigation = { pathname, items: navigationItems, logoImage };
    setJournalNavigation(navigation);
    return () => setJournalNavigation((current) => current === navigation ? null : current);
  }, [journalId, logoImage, navigationItems, pathname, setJournalNavigation]);
  const currentRouteActiveId = (() => {
    if (!journalId || !pathname) return activeId;
    const base = `/journals/${encodeURIComponent(journalId)}`;
    if (pathname === base) return "journal-home";
    if (pathname.startsWith(`${base}/aim-and-scope`)) return "aim-scope";
    if (pathname.startsWith(`${base}/highlights/`)) return "journal-highlights";
    if (pathname.startsWith(`${base}/editorial-panel`)) return "editorial-panel";
    if (pathname.startsWith(`${base}/author-instruction/`)) return "author-instruction";
    if (pathname.startsWith(`${base}/publication-policies/`)) return "publication-policies";
    if (pathname.startsWith(`${base}/article-in-press`)) return "article-in-press";
    if (pathname.startsWith(`${base}/archive`)) return "archive";
    return activeId;
  })();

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
      className={`${styles.journalNav} ${topBar ? styles.journalNavTopBar : ""}`}
      onPointerDownCapture={(event) => {
        closeDropdownsOutsideTarget(navRef.current, event.target);
      }}
      ref={navRef}
    >
      <div className={styles.journalNavInner} id="journal-navigation-items">
        {navigationItems.map((item) => {
          const isActive = item.id === currentRouteActiveId
            || Boolean(item.children?.some((child) => child.href && pathname === child.href));

          return item.hasDropdown && item.children?.length ? (
            <details className={styles.journalNavDropdown} key={item.id} name={dropdownGroupName}>
              <summary
                className={`${styles.journalNavLink} ${isActive ? styles.activeJournalNavLink : ""}`}
              >
                {item.label}
                <Image
                  alt=""
                  aria-hidden="true"
                  className={styles.navCaret}
                  height={8}
                  src={ChevronIcon}
                  width={13}
                />
              </summary>
              <div className={`${styles.journalNavMenu} ${selectStyles.menu} ${selectStyles.menuContent}`}>
                {item.children.map((child) => {
                  const isChildActive = Boolean(child.href && pathname === child.href);

                  return (
                    <DropdownMenuItem
                    href={child.href || "#"}
                    isActive={isChildActive}
                    key={child.id}
                    label={child.label}
                    className={`${selectStyles.option} ${isChildActive ? selectStyles.selected : ""}`}
                    />
                  );
                })}
              </div>
            </details>
          ) : (
            <Link
              aria-label={item.id === "journal-home" ? item.label : undefined}
              aria-current={item.id === currentRouteActiveId ? "page" : undefined}
              className={`${styles.journalNavLink} ${item.id === "journal-home" ? styles.journalHomeLink : ""} ${isActive ? styles.activeJournalNavLink : ""}`}
              href={item.href || "#journal-top"}
              key={item.id}
            >
              {item.id === "journal-home" ? (
                logoImage ? (
                  <Image
                    alt=""
                    aria-hidden="true"
                    className={styles.journalHomeIcon}
                    height={36}
                    src={logoImage}
                    width={36}
                  />
                ) : (
                  <span aria-hidden="true" className={styles.journalHomeIconFallback} />
                )
              ) : item.label}
              {item.hasDropdown ? <span aria-hidden="true" className={styles.navCaret} /> : null}
            </Link>
          );
        })}
        {topBar ? (
          <SubmitManuscriptButton
            className={styles.journalSubmitButton}
            disabled
          />
        ) : null}
      </div>
    </nav>
  );
}

