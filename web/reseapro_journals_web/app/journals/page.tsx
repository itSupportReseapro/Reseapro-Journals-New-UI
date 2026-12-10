import { notFound } from "next/navigation";
import AllJournalsPage from "./page-client";
import { getJournalListing } from "@/lib/journals/journal-service";
import { isJournalApiConfigured } from "@/lib/journals/public-api";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import type { JournalPage, JournalSummary } from "@/lib/journals/types";

export const metadata = {
  title: "All Journals | Reseapro Journals",
  description: "Browse and search journals published by Reseapro Journals.",
};

const initialQuery: JournalListQuery = {
  sort: "name",
  order: "asc",
  limit: 100,
  offset: 0,
};

export default async function JournalsPage() {
  let initialPage: JournalPage<JournalSummary> = {
    data: [],
    pagination: { total: 0, limit: initialQuery.limit ?? 100, offset: 0 },
    source: isJournalApiConfigured() ? "api" : "sample",
  };

  try {
    initialPage = await getJournalListing(initialQuery);
  } catch {
    notFound();
  }
  if (initialPage.data.length === 0) notFound();

  return (
    <AllJournalsPage
      initialPage={initialPage}
      initialQuery={initialQuery}
    />
  );
}
