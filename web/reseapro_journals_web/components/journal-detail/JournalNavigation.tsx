"use client";

import { useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { useSetJournalNavigation } from "@/components/navbar/JournalNavigationContext";
import { buildJournalNavigationItems } from "@/components/navbar/journal-navigation-config";
import type { JournalNavigationItem } from "@/lib/journals/types";

type JournalNavigationProps = {
  items?: JournalNavigationItem[];
  journalId?: string;
  activeId?: string;
  topBar?: boolean;
  logoImage?: string;
};

export default function JournalNavigation({ items = [], journalId, logoImage }: JournalNavigationProps) {
  const pathname = usePathname();
  const setJournalNavigation = useSetJournalNavigation();
  const navigationItems = useMemo(
    () => journalId ? buildJournalNavigationItems(journalId, items) : [],
    [items, journalId],
  );

  useEffect(() => {
    if (!pathname || !journalId) return;
    const journalPath = `/journals/${encodeURIComponent(journalId)}`;
    if (pathname !== journalPath && !pathname.startsWith(`${journalPath}/`)) return;

    const navigation = { pathname, items: navigationItems, logoImage };
    setJournalNavigation(navigation);
    return () => setJournalNavigation((current) => current === navigation ? null : current);
  }, [journalId, logoImage, navigationItems, pathname, setJournalNavigation]);

  return null;
}
