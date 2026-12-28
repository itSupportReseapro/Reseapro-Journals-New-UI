import AllJournalsPage from "./page-client";
import { connection } from "next/server";
import { getJournalListing } from "@/lib/journals/journal-service";
import { isJournalApiConfigured } from "@/lib/journals/public-api";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import type { JournalPage, JournalSummary } from "@/lib/journals/types";

export const metadata = {
  title: "All Journals | Reseapro Journals",
  description: "Browse and search journals published by Reseapro Journals.",
};

const defaultQuery: JournalListQuery = {
  sort: "name",
  order: "asc",
  limit: 100,
  offset: 0,
};

type JournalSearchParams = Record<string, string | string[] | undefined>;

function getSingleParam(params: JournalSearchParams, name: string) {
  const value = params[name];
  return typeof value === "string" ? value : undefined;
}

export default async function JournalsPage({
  searchParams,
}: {
  searchParams: Promise<JournalSearchParams>;
}) {
  await connection();
  const params = await searchParams;
  const accessType = getSingleParam(params, "access_type");
  const acceptsSubmissions = getSingleParam(params, "accepts_submissions");
  const sort = getSingleParam(params, "sort");
  const order = getSingleParam(params, "order");
  const searchQuery = getSingleParam(params, "q")?.trim().slice(0, 100);
  const initialQuery: JournalListQuery = {
    ...defaultQuery,
    q: searchQuery || undefined,
    access_type: accessType === "open_access" || accessType === "closed_access" || accessType === "hybrid"
      ? accessType
      : undefined,
    accepts_submissions: acceptsSubmissions === "true" || acceptsSubmissions === "false"
      ? acceptsSubmissions
      : undefined,
    sort: sort === "name" || sort === "short_name" || sort === "journal_code" || sort === "established_year"
      ? sort
      : defaultQuery.sort,
    order: order === "asc" || order === "desc" ? order : defaultQuery.order,
  };
  let initialError: string | undefined;
  let initialPage: JournalPage<JournalSummary> = {
    data: [],
    pagination: { total: 0, limit: defaultQuery.limit ?? 100, offset: 0 },
    source: isJournalApiConfigured() ? "api" : "sample",
  };

  try {
    initialPage = await getJournalListing(initialQuery);
  } catch (error) {
    console.error("[journals] Failed to load the public journal listing:", error);
    initialError = "We couldn't load the journal list. Please try again.";
  }

  return (
    <AllJournalsPage
      initialPage={initialPage}
      initialQuery={initialQuery}
      initialError={initialError}
    />
  );
}
