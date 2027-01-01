import type {
  JournalListQuery,
  PublicApiErrorEnvelope,
  PublicArticleResponse,
  PublicArticlesInPressResponse,
  PublicArchiveResponse,
  PublicJournalDetailResponse,
  PublicJournalListingResponse,
  PublicPublicationTimelineResponse,
} from "./public-api-types";

export class JournalApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly requestId?: string;
  readonly retryAfter?: string;

  constructor(message: string, status: number, options: {
    code?: string;
    requestId?: string;
    retryAfter?: string;
  } = {}) {
    super(message);
    this.name = "JournalApiError";
    this.status = status;
    this.code = options.code;
    this.requestId = options.requestId;
    this.retryAfter = options.retryAfter;
  }
}

export function isJournalApiConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_JOURNAL_BASE_URL?.trim() &&
    process.env.NEXT_PUBLIC_JOURNAL_WEBSITE_KEY?.trim(),
  );
}

function getPublicApiPrefix() {
  const baseUrl = process.env.NEXT_PUBLIC_JOURNAL_BASE_URL?.trim();
  const websiteKey = process.env.NEXT_PUBLIC_JOURNAL_WEBSITE_KEY?.trim().toLowerCase();
  if (!baseUrl || !websiteKey) return undefined;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(websiteKey)) {
    throw new Error("NEXT_PUBLIC_JOURNAL_WEBSITE_KEY is invalid.");
  }

  let origin: URL;
  try {
    origin = new URL(baseUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_JOURNAL_BASE_URL must be an absolute URL.");
  }
  if (origin.protocol !== "https:" && origin.protocol !== "http:") {
    throw new Error("NEXT_PUBLIC_JOURNAL_BASE_URL must use HTTP or HTTPS.");
  }
  if (origin.username || origin.password || origin.pathname !== "/" || origin.search || origin.hash) {
    throw new Error("NEXT_PUBLIC_JOURNAL_BASE_URL must be an origin without credentials, path, query, or fragment.");
  }

  return `${origin.origin}/api/v1/public/${websiteKey}`;
}

async function requestPublicJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const prefix = getPublicApiPrefix();
  if (!prefix) throw new Error("The public Journal API is not configured.");

  const url = `${prefix}${path}`;
  const makeRequest = async () => {
    try {
      return await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        credentials: "omit",
        cache: "no-store",
        signal,
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") throw error;
      throw new JournalApiError("Unable to reach the journal service.", 0);
    }
  };
  const unreadableResponseError = (response: Response) => {
    const contentType = response.headers.get("content-type");
    const responseDetails = contentType
      ? ` (HTTP ${response.status}, ${contentType})`
      : ` (HTTP ${response.status})`;
    return new JournalApiError(`The journal service returned an unreadable response${responseDetails}.`, response.status, {
      requestId: response.headers.get("x-request-id") ?? undefined,
      retryAfter: response.headers.get("retry-after") ?? undefined,
    });
  };

  let response = await makeRequest();
  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    const canRetry = response.ok || response.status === 408 || response.status === 425 || response.status >= 500;
    if (!canRetry) throw unreadableResponseError(response);

    response = await makeRequest();
    try {
      payload = await response.json();
    } catch (retryError) {
      if (retryError instanceof Error && retryError.name === "AbortError") throw retryError;
      throw unreadableResponseError(response);
    }
  }

  const envelope = payload as { ok?: boolean; message?: string; details?: PublicApiErrorEnvelope["details"]; request_id?: string };
  if (!response.ok || envelope?.ok !== true) {
    throw new JournalApiError(envelope?.message || "The journal request failed.", response.status, {
      code: envelope?.details?.code,
      requestId: envelope?.request_id ?? response.headers.get("x-request-id") ?? undefined,
      retryAfter: response.headers.get("retry-after") ?? undefined,
    });
  }
  return payload as T;
}

export async function fetchPublicJournals(query: JournalListQuery, signal?: AbortSignal) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const queryString = params.size ? `?${params.toString()}` : "";
  return requestPublicJson<PublicJournalListingResponse>(`/journals${queryString}`, signal);
}

export async function fetchAllPublicJournals(query: JournalListQuery, signal?: AbortSignal) {
  const limit = Math.max(1, Math.min(100, query.limit ?? 100));
  let offset = Math.max(0, query.offset ?? 0);
  const data: PublicJournalListingResponse["data"] = [];
  let pagination: PublicJournalListingResponse["pagination"] = { total: 0, limit, offset };

  while (true) {
    const response = await fetchPublicJournals({ ...query, limit, offset }, signal);
    data.push(...response.data);
    pagination = response.pagination;
    offset += response.data.length;
    if (response.data.length === 0 || offset >= response.pagination.total) break;
  }

  return { ok: true as const, message: "OK", data, pagination };
}

export async function fetchPublicJournal(slug: string) {
  return requestPublicJson<PublicJournalDetailResponse>(`/journals/${encodeURIComponent(slug)}`);
}

export async function fetchPublicPublicationTimeline(slug: string) {
  return requestPublicJson<PublicPublicationTimelineResponse>(
    `/journals/${encodeURIComponent(slug)}/publication-timeline`,
  );
}

export async function fetchPublicArchive(
  slug: string,
  query: { limit?: number; offset?: number } = {},
) {
  const params = new URLSearchParams();
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  if (query.offset !== undefined) params.set("offset", String(query.offset));
  const queryString = params.size ? `?${params.toString()}` : "";
  return requestPublicJson<PublicArchiveResponse>(
    `/journals/${encodeURIComponent(slug)}/archive${queryString}`,
  );
}

export async function fetchPublicArticlesInPress(
  slug: string,
  query: { limit?: number; offset?: number } = {},
) {
  const params = new URLSearchParams();
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  if (query.offset !== undefined) params.set("offset", String(query.offset));
  const queryString = params.size ? `?${params.toString()}` : "";
  return requestPublicJson<PublicArticlesInPressResponse>(
    `/journals/${encodeURIComponent(slug)}/articles-in-press${queryString}`,
  );
}

export async function fetchPublicArticle(slug: string, publicId: string) {
  return requestPublicJson<PublicArticleResponse>(
    `/journals/${encodeURIComponent(slug)}/articles/${encodeURIComponent(publicId)}`,
  );
}

