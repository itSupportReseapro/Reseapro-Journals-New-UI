import AllJournalsPage from "./page-client";
import { getJournalListing } from "@/lib/journals/journal-service";
import { JournalApiError } from "@/lib/journals/public-api";
import type { JournalListQuery } from "@/lib/journals/public-api-types";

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
  try {
    const initialPage = await getJournalListing(initialQuery);
    return <AllJournalsPage initialPage={initialPage} initialQuery={initialQuery} />;
  } catch (error) {
    const initialPage = {
      data: [],
      pagination: { total: 0, limit: initialQuery.limit ?? 12, offset: 0 },
      source: "api" as const,
    };
    const requestId = error instanceof JournalApiError ? error.requestId : undefined;
    const message = error instanceof Error ? error.message : "The journal list is temporarily unavailable.";
    const loadError = requestId ? `${message} (Request ID: ${requestId})` : message;
    const retryAfter = error instanceof JournalApiError ? error.retryAfter : undefined;
    return <AllJournalsPage initialError={loadError} initialPage={initialPage} initialQuery={initialQuery} initialRetryAfter={retryAfter} />;
  }
}
