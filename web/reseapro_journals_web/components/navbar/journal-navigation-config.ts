import type { JournalNavigationItem } from "@/lib/journals/types";
import type { NavbarItem } from "./desktop/types";

const defaultJournalItems: NavbarItem[] = [
  { id: "journal-home", label: "Journal Home", href: "#journal-top" },
  { id: "journal-highlights", label: "Journal Highlights", href: "#journal-highlights" },
  { id: "aim-scope", label: "Aim & Scope", href: "#aim-and-scope" },
  { id: "editorial-panel", label: "Editorial Panel", href: "#editorial-panel" },
  { id: "author-instruction", label: "Author Instructions", href: "#author-instruction" },
  { id: "article-in-press", label: "Article in Press", href: "#article-in-press" },
  { id: "archive", label: "Archive", href: "#archive" },
  { id: "publication-policies", label: "Publication Policies", href: "#publication-policies" },
];

function uniqueChildren(children: NavbarItem[]) {
  const seenIds = new Set<string>();
  const seenLabels = new Set<string>();

  return children.filter((child) => {
    const id = child.id?.trim().toLowerCase() ?? "";
    const label = child.label.trim().toLowerCase();
    if (seenIds.has(id) || seenLabels.has(label)) return false;
    seenIds.add(id);
    seenLabels.add(label);
    return true;
  });
}

export function buildJournalNavigationItems(journalId: string, items: JournalNavigationItem[] = []): NavbarItem[] {
  const backendItems = new Map(items.map((item) => [item.id, item]));

  return defaultJournalItems.map((item) => {
    const backendItem = backendItems.get(item.id ?? "");
    const backendChildren = backendItem?.children;
    const children = backendChildren?.length ? backendChildren : [];
    const distinctChildren = uniqueChildren(children);
    const hydratedItem: NavbarItem = {
      ...item,
      label: backendItem?.label || item.label,
      hasDropdown: distinctChildren.length > 0,
      children: distinctChildren.length ? distinctChildren : undefined,
    };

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
      "journal-highlights": `/journals/${encodeURIComponent(journalId)}/highlights`,
      "editorial-panel": `/journals/${encodeURIComponent(journalId)}/editorial-panel`,
      "author-instruction": `/journals/${encodeURIComponent(journalId)}/author-instruction`,
      "article-in-press": `/journals/${encodeURIComponent(journalId)}/article-in-press`,
      archive: `/journals/${encodeURIComponent(journalId)}/archive`,
      "publication-policies": `/journals/${encodeURIComponent(journalId)}/publication-policies`,
    };

    return {
      ...hydratedItem,
      href: sectionRoute[hydratedItem.id ?? ""] ?? hydratedItem.href,
      children: hydratedItem.children?.map((child) => ({
        ...child,
        href: routeForChild(child.id ?? "") || child.href,
      })),
    };
  });
}
