import { sampleJournals } from "./sample-data";
import type { Journal, JournalCoverTheme } from "./types";

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getString(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return undefined;
}

function getCoverTheme(value: unknown, title: string): JournalCoverTheme {
  if (
    value === "agriculture" ||
    value === "robotics" ||
    value === "biochemistry" ||
    value === "bioinformatics"
  ) {
    return value;
  }

  const normalizedTitle = title.toLowerCase();
  if (normalizedTitle.includes("robot") || normalizedTitle.includes("artificial intelligence")) {
    return "robotics";
  }
  if (normalizedTitle.includes("biochemical")) return "biochemistry";
  if (normalizedTitle.includes("bioinformatics") || normalizedTitle.includes("computational biology")) {
    return "bioinformatics";
  }
  return "agriculture";
}

function getJournalRecords(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload)) throw new Error("The journals API response must be an object or array.");

  for (const key of ["items", "journals", "results", "data"]) {
    const candidate = payload[key];
    if (Array.isArray(candidate)) return candidate;
  }

  if (isRecord(payload.data)) return getJournalRecords(payload.data);
  throw new Error("The journals API response must contain an items, journals, results, or data array.");
}

function normalizeJournal(value: unknown, index: number): Journal {
  if (!isRecord(value)) throw new Error(`Journal record ${index + 1} is not an object.`);

  const title = getString(value.title);
  const id = getString(value.id) ?? getString(value.uuid);
  if (!title || !id) {
    throw new Error(`Journal record ${index + 1} must include a title and an id (or uuid).`);
  }

  const keywords = Array.isArray(value.keywords)
    ? value.keywords.map(getString).filter((keyword): keyword is string => Boolean(keyword))
    : [];

  return {
    id,
    title,
    coverTheme: getCoverTheme(value.coverTheme, title),
    coverImage: getString(value.coverImage) ?? getString(value.coverImageUrl) ?? getString(value.cover_url),
    subject: getString(value.subject) ?? "Life Science",
    access: getString(value.access) ?? "Open Access",
    volume: getString(value.volume) ?? "-",
    issue: getString(value.issue) ?? "-",
    keywords,
  };
}

/** Fetches and normalizes public journals on the server; sample records are used until an API URL is configured. */
export async function getJournals(): Promise<Journal[]> {
  const apiUrl = process.env.JOURNALS_API_URL?.trim();
  if (!apiUrl) return sampleJournals;

  const response = await fetch(apiUrl, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Journals API returned HTTP ${response.status}.`);
  }

  const payload: unknown = await response.json();
  return getJournalRecords(payload).map(normalizeJournal);
}
