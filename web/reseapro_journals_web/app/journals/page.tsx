import AllJournalsPage from "./page-client";
import { getJournalListing } from "@/lib/journals/journal-service";
import { isJournalApiConfigured, JournalApiError } from "@/lib/journals/public-api";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import type { JournalPage, JournalSummary } from "@/lib/journals/types";

export const metadata = {
  title: "All Journals | Reseapro Journals",
  description: "Browse and search journals published by Reseapro Journals.",
};

const initialQuery: JournalListQuery = {
  sort: "name",
  order: "asc",
  limit: 12,
  offset: 0,
};

export default async function JournalsPage() {
  let initialPage: JournalPage<JournalSummary> = {
    data: [],
    pagination: { total: 0, limit: initialQuery.limit ?? 12, offset: 0 },
    source: isJournalApiConfigured() ? "api" : "sample",
  };
  let loadError: string | undefined;
  let initialRetryAfter: string | undefined;

  try {
    const firstPageQuery = isJournalApiConfigured() ? initialQuery : { ...initialQuery, limit: 100 };
    initialPage = await getJournalListing(firstPageQuery);
  } catch (error) {
    const requestId = error instanceof JournalApiError ? error.requestId : undefined;
    const message = error instanceof Error ? error.message : "The journal list is temporarily unavailable.";
    loadError = requestId ? `${message} (Request ID: ${requestId})` : message;
    initialRetryAfter = error instanceof JournalApiError ? error.retryAfter : undefined;
  }

  return (
    <AllJournalsPage
      initialError={loadError}
      initialPage={initialPage}
      initialQuery={initialQuery}
      initialRetryAfter={initialRetryAfter}
    />
  );
}
