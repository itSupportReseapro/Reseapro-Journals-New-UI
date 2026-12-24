"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fetchAllPublicJournals, isJournalApiConfigured, JournalApiError } from "@/lib/journals/public-api";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import type { JournalPage, JournalSummary } from "@/lib/journals/types";

function queryKey(query: JournalListQuery) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") params.set(key, String(value));
  });
  return params.toString();
}

function coverThemeForTitle(title: string): JournalSummary["coverTheme"] {
  const normalized = title.toLowerCase();
  if (normalized.includes("robot") || normalized.includes("artificial intelligence")) return "robotics";
  if (normalized.includes("biochemical")) return "biochemistry";
  if (normalized.includes("bioinformatics") || normalized.includes("computational biology")) return "bioinformatics";
  if (normalized.includes("agriculture") || normalized.includes("farming")) return "agriculture";
  return "general";
}

function subjectFromListRecord(record: { subject?: string | null; subjects?: Array<{ name: string; is_primary?: boolean }> | null }) {
  return record.subject?.trim()
    || record.subjects?.find((entry) => entry.is_primary)?.name
    || record.subjects?.[0]?.name;
}

function filterSamplePage(
  initialPage: JournalPage<JournalSummary>,
  query: JournalListQuery,
): JournalPage<JournalSummary> {
  const normalized = query.q?.trim().toLowerCase();
  const filtered = initialPage.data.filter((journal) => {
    if (normalized) {
      const text = [journal.title, journal.subject, journal.access, ...journal.keywords].join(" ").toLowerCase();
      if (!text.includes(normalized)) return false;
    }
    if (query.access_type === "open_access" && !journal.access.toLowerCase().includes("open")) return false;
    if (query.access_type === "closed_access" && journal.access.toLowerCase().includes("open")) return false;
    return true;
  });
  const limit = query.limit ?? 12;
  const offset = query.offset ?? 0;
  return {
    data: filtered.slice(offset, offset + limit),
    pagination: { total: filtered.length, limit, offset },
    source: "sample",
  };
}

function parseRetryDelay(value?: string) {
  if (!value) return 0;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const retryTime = Date.parse(value);
  return Number.isNaN(retryTime) ? 0 : Math.max(0, retryTime - Date.now());
}

export function useJournals(
  query: JournalListQuery,
  initialPage: JournalPage<JournalSummary>,
  initialError?: string,
  initialRetryAfter?: string,
) {
  const key = queryKey(query);
  const stableQuery = useMemo(
    () => Object.fromEntries(new URLSearchParams(key)) as JournalListQuery,
    [key],
  );
  const initialKey = useRef(key);
  const isFirstEffect = useRef(true);
  const [page, setPage] = useState(() =>
    initialPage.source === "sample" ? filterSamplePage(initialPage, stableQuery) : initialPage,
  );
  const [error, setError] = useState<string | undefined>(initialError);
  const [loading, setLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [retryWaitMs, setRetryWaitMs] = useState(() => parseRetryDelay(initialRetryAfter));
  const isWaitingToRetry = retryWaitMs > 0;
  const retry = useCallback(() => {
    if (retryWaitMs <= 0) setRetryCount((count) => count + 1);
  }, [retryWaitMs]);

  useEffect(() => {
    if (!isWaitingToRetry) return;
    const interval = window.setInterval(() => {
      setRetryWaitMs((remaining) => Math.max(0, remaining - 500));
    }, 500);
    return () => window.clearInterval(interval);
  }, [isWaitingToRetry]);

  useEffect(() => {
    if (isFirstEffect.current && key === initialKey.current) {
      isFirstEffect.current = false;
      return;
    }
    isFirstEffect.current = false;

    if (!isJournalApiConfigured()) {
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError(undefined);
      try {
        const response = await fetchAllPublicJournals(stableQuery, controller.signal);
        setPage({
          data: response.data.map((journal) => ({
            id: journal.slug,
            title: journal.name,
            coverTheme: coverThemeForTitle(journal.name),
            coverImage: typeof journal.cover_image === "string" ? journal.cover_image : undefined,
            logoImage: typeof journal.logo === "string" ? journal.logo : undefined,
            subject: subjectFromListRecord(journal),
            publicationFrequency: journal.publication_frequency ?? undefined,
            status: journal.status,
            access: journal.access_type === "open_access"
              ? "Open Access"
              : journal.access_type === "closed_access" ? "Closed Access" : "Hybrid",
            keywords: [],
          })),
          pagination: response.pagination,
          source: "api",
        });
        setRetryWaitMs(0);
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === "AbortError") return;
        if (requestError instanceof JournalApiError && requestError.status === 429) {
          const delay = parseRetryDelay(requestError.retryAfter);
          setRetryWaitMs(delay);
        }
        const requestId = requestError instanceof JournalApiError ? requestError.requestId : undefined;
        const message = requestError instanceof Error ? requestError.message : "Unable to load journals.";
        setError(requestId ? `${message} (Request ID: ${requestId})` : message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [initialPage, key, retryCount, stableQuery]);

  const apiConfigured = isJournalApiConfigured();
  const visiblePage = !apiConfigured
    ? filterSamplePage(initialPage, stableQuery)
    : page;

  return {
    ...visiblePage,
    loading: apiConfigured && loading,
    error: apiConfigured ? error : undefined,
    retry,
    retryWaitMs: apiConfigured ? retryWaitMs : 0,
  };
}
