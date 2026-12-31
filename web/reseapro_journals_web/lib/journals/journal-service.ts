import { cache } from "react";
import sanitizeHtml from "sanitize-html";
import { sampleJournals } from "./sample-data";
import {
  fetchPublicJournal,
  fetchPublicPublicationTimeline,
  fetchAllPublicJournals,
  fetchPublicJournals,
  isJournalApiConfigured,
} from "./public-api";
import { JournalApiError } from "./public-api";
import type {
  Journal,
  JournalContentBlock,
  JournalMetric,
  JournalMetricIcon,
  JournalHighlightPage,
  JournalPage,
  JournalSummary,
} from "./types";
import type { JournalListQuery, PublicJournalContent, PublicJournalDetailResponse, PublicJournalListRecord } from "./public-api-types";

function coverThemeFor(title: string): Journal["coverTheme"] {
  const normalized = title.toLowerCase();
  if (normalized.includes("robot") || normalized.includes("artificial intelligence")) return "robotics";
  if (normalized.includes("biochemical")) return "biochemistry";
  if (normalized.includes("bioinformatics") || normalized.includes("computational biology")) return "bioinformatics";
  if (normalized.includes("agriculture") || normalized.includes("farming")) return "agriculture";
  return "general";
}

function accessLabel(accessType: PublicJournalListRecord["access_type"]) {
  if (accessType === "open_access") return "Open Access";
  if (accessType === "closed_access") return "Closed Access";
  return "Hybrid";
}

function safeExternalUrl(value: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

function normalizeNonBreakingSpaces(content: string) {
  return content.replace(/&nbsp;|\u00a0/gi, " ");
}

function sanitizeJournalHtml(content: string) {
  return sanitizeHtml(content, {
    allowedTags: [
      "a", "b", "blockquote", "br", "caption", "code", "col", "colgroup", "del", "div", "em",
      "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "li", "ol", "p", "pre", "s",
      "span", "strong", "sub", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "tr", "u", "ul",
    ],
    allowedAttributes: {
      a: ["href", "name", "rel", "target"],
      img: ["src", "alt", "width", "height"],
      col: ["span", "width"],
      td: ["colspan", "rowspan", "scope"],
      th: ["colspan", "rowspan", "scope"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }, true),
    },
  });
}

function structureJournalContentHtml(content: string) {
  const withoutEmptyParagraphs = normalizeNonBreakingSpaces(content)
    .replace(/<p\b[^>]*>\s*(?:<br\s*\/?>\s*)*<\/p>/gi, "");

  return withoutEmptyParagraphs.replace(
    /<p\b([^>]*)>(\s*<strong\b[^>]*>[\s\S]*?<\/strong>\s*<span\b[^>]*>)([^<]*)(?:<\/span>\s*<\/p>)/i,
    (paragraph, attributes, opening, text) => {
      const parts = text.split(/([.!?])\s+(?=[A-Z])/);
      const sentences: string[] = [];

      for (let index = 0; index < parts.length; index += 2) {
        const sentence = `${parts[index]}${parts[index + 1] ?? ""}`.trim();
        if (sentence) sentences.push(sentence);
      }

      if (sentences.length < 3) return paragraph;

      return `<p${attributes}>${opening}${sentences[0]}</span></p>${sentences
        .slice(1)
        .map((sentence) => `<p${attributes}>${sentence}</p>`)
        .join("")}`;
    },
  );
}

function toSummary(record: PublicJournalListRecord): JournalSummary {
  const subject = record.subject?.trim()
    || record.subjects?.find((entry) => entry.is_primary)?.name
    || record.subjects?.[0]?.name;

  return {
    id: record.slug,
    title: record.name,
    coverTheme: coverThemeFor(record.name),
    coverImage: safeExternalUrl(record.cover_image ?? null),
    logoImage: safeExternalUrl(record.logo ?? null),
    subject: subject?.trim() || undefined,
    access: accessLabel(record.access_type),
    status: record.status,
    keywords: [],
  };
}

function sampleSummary(journal: Journal): JournalSummary {
  return {
    id: journal.id,
    title: journal.title,
    coverTheme: journal.coverTheme,
    coverImage: journal.coverImage,
    logoImage: journal.logoImage,
    subject: journal.subject,
    access: journal.access,
    volume: journal.volume,
    issue: journal.issue,
    publicationFrequency: journal.publicationFrequency,
    status: journal.status,
    keywords: journal.keywords,
  };
}

function getSampleListing(query: JournalListQuery): JournalPage<JournalSummary> {
  const normalizedQuery = query.q?.trim().toLowerCase();
  const filtered = sampleJournals.filter((journal) => {
    if (normalizedQuery) {
      const searchable = [journal.title, journal.subject, journal.access, ...journal.keywords].join(" ").toLowerCase();
      if (!searchable.includes(normalizedQuery)) return false;
    }
    if (query.access_type === "open_access" && !journal.access.toLowerCase().includes("open")) return false;
    if (query.access_type === "closed_access" && journal.access.toLowerCase().includes("open")) return false;
    if (query.subject_id || query.publication_frequency_id || query.indexing_service_id || query.accepts_submissions) {
      return false;
    }
    return true;
  });
  const limit = Math.max(1, Math.min(100, query.limit ?? 20));
  const offset = Math.max(0, query.offset ?? 0);
  return {
    data: filtered.map(sampleSummary),
    pagination: { total: filtered.length, limit, offset },
    source: "sample",
  };
}

export const getJournalListing = cache(async function getJournalListing(
  query: JournalListQuery = {},
): Promise<JournalPage<JournalSummary>> {
  if (!isJournalApiConfigured()) return getSampleListing(query);
  const response = await fetchAllPublicJournals(query);
  return {
    data: response.data.map(toSummary),
    pagination: response.pagination,
    source: "api",
  };
});

function getContentBlocks(
  entries: PublicJournalContent[] | null | undefined,
  fallbackText?: string | null,
  languageCode?: string | null,
): JournalContentBlock[] | undefined {
  if (entries?.length) {
    const matchingLanguage = languageCode
      ? entries.filter((entry) => entry.language_code.toLowerCase() === languageCode.toLowerCase())
      : [];
    const selectedEntries = matchingLanguage.length ? matchingLanguage : entries.slice(0, 1);
    return selectedEntries.map((entry, index) => ({
      id: `content-${index + 1}`,
      title: entry.title,
      content: sanitizeJournalHtml(structureJournalContentHtml(entry.content_html)),
      isHtml: true,
      seoTitle: entry.seo_title ?? undefined,
      seoDescription: entry.seo_description ?? undefined,
    }));
  }
  if (fallbackText?.trim()) {
    return [{ id: "journal-description", content: normalizeNonBreakingSpaces(fallbackText.trim()), isHtml: false }];
  }
  return undefined;
}

function getMetric(
  id: string,
  label: string,
  value: string | number | null | undefined,
  icon: JournalMetricIcon,
): JournalMetric | undefined {
  if (value === null || value === undefined || String(value).trim() === "") return undefined;
  return { id, label, value: String(value), icon };
}

function policyIdForTitle(title: string): string | undefined {
  const normalized = title.trim().toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const aliases: Record<string, string> = {
    "human-and-animal-rights": "human-animal-rights",
    "publication-ethics": "ethics",
    "publication-ethics-policy": "ethics",
    "terms-and-conditions": "terms-conditions",
  };
  return aliases[normalized] ?? (normalized || undefined);
}

function mapPublicationPolicies(policies: PublicJournalDetailResponse["data"]["policies"]): Journal["publicationPolicies"] {
  const result: NonNullable<Journal["publicationPolicies"]> = {};
  policies.forEach((policy) => {
    const id = policyIdForTitle(policy.title);
    if (!id) return;
    (result[id] ??= []).push({
      id: `${id}-${result[id].length + 1}`,
      title: policy.title,
      content: sanitizeJournalHtml(normalizeNonBreakingSpaces(policy.content_html)),
      isHtml: true,
    });
  });
  return result;
}

function metricIconForKey(iconKey: string | null): JournalMetricIcon {
  const normalized = iconKey?.trim().toLowerCase().replace(/_/g, "-");
  if (normalized === "calendar" || normalized === "format" || normalized === "subject" || normalized === "language" || normalized === "decision" || normalized === "review" || normalized === "final-decision" || normalized === "publication") {
    return normalized;
  }
  return "publication";
}

function routeId(value: string) {
  return value.trim().toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const getJournalBySlug = cache(async function getJournalBySlug(slug: string): Promise<Journal | null> {
  if (slug.length < 1 || slug.length > 255 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  if (!isJournalApiConfigured()) {
    return sampleJournals.find((journal) => journal.id === slug) ?? null;
  }

  let response: PublicJournalDetailResponse;
  try {
    response = await fetchPublicJournal(slug);
  } catch (error) {
    // The listing endpoint is healthy even while the detail endpoint is returning
    // empty 5xx responses. Keep the route usable with the verified public fields
    // instead of turning a service outage into a misleading 404 page.
    if (!(error instanceof JournalApiError) || error.status < 500) throw error;

    const listing = await fetchPublicJournals({ slug, limit: 1, offset: 0 });
    const record = listing.data[0];
    if (!record) throw error;

    const summary = toSummary(record);
    return {
      id: summary.id,
      title: summary.title,
      publicationFrequency: record.publication_frequency ?? undefined,
      coverTheme: summary.coverTheme,
      coverImage: summary.coverImage,
      logoImage: summary.logoImage,
      subject: summary.subject ?? "",
      access: summary.access,
      volume: "",
      issue: "",
      keywords: [],
      issn: record.issn
        ? [record.issn.print ? `Print: ${record.issn.print}` : undefined, record.issn.online ? `Online: ${record.issn.online}` : undefined]
          .filter((value): value is string => Boolean(value))
          .join(" / ") || undefined
        : undefined,
      navigation: [{ id: "journal-home", label: "Journal Home", href: "#journal-top" }],
      metrics: [
        getMetric("publication-frequency", "Publication Frequency", record.publication_frequency, "calendar"),
        getMetric("subject", "Subject", summary.subject, "subject"),
        getMetric("language", "Language Code", record.language_code, "language"),
        getMetric("established-year", "Established", record.established_year, "publication"),
      ].filter((metric): metric is JournalMetric => Boolean(metric)),
      status: record.status,
      latestArticles: undefined,
    };
  }
  const detail = response.data;
  let publicationTimeline: NonNullable<Journal["publicationTimeline"]> = [];
  try {
    const timelineResponse = await fetchPublicPublicationTimeline(slug);
    const timeline = timelineResponse.data[0];
    if (timeline) {
      publicationTimeline = [
        ["first_decision_days", "Time to make first decision"],
        ["review_days", "Review time"],
        ["submission_to_final_decision_days", "Submission to Final Decision"],
        ["acceptance_to_publication_days", "Acceptance to publication"],
      ].flatMap(([key, label]) => {
        const days = timeline[key as keyof typeof timeline];
        return days === undefined || days === null || days === ""
          ? []
          : [{ id: key, label, days }];
      });
    }
  } catch {
    // Keep journal detail usable when the optional timeline endpoint is unavailable.
  }
  const record = detail.journal;
  const subjects = detail.subjects ?? [];
  const primarySubject = subjects.find((subject) => subject.is_primary) ?? subjects[0];
  const about = getContentBlocks(detail.about, undefined, record.language_code);
  const aimAndScope = getContentBlocks(detail.aim_and_scope, undefined, record.language_code);
  const authorInstructions = detail.author_instructions
    .slice()
    .sort((first, second) => first.sort_order - second.sort_order)
    .map((instruction) => ({
      id: instruction.instruction_key,
      title: instruction.section_title,
      content: sanitizeJournalHtml(normalizeNonBreakingSpaces(instruction.content_html)),
      isHtml: true,
    }));
  const instructionRouteIds = authorInstructions.map((instruction) =>
    routeId(instruction.id) || routeId(instruction.title ?? ""),
  );
  const instructionRouteIdCounts = new Map<string, number>();
  instructionRouteIds.forEach((id) => {
    if (id) instructionRouteIdCounts.set(id, (instructionRouteIdCounts.get(id) ?? 0) + 1);
  });
  const instructionNavigationChildren = authorInstructions.flatMap((instruction, index) => {
    const id = instructionRouteIds[index];
    const label = instruction.title?.trim();
    if (!id || !label || !instruction.content.trim() || instructionRouteIdCounts.get(id) !== 1) return [];
    return [{ id, label }];
  });
  const indexingDatabases = (detail.indexing ?? []).map((entry, index) => ({
    id: entry.code || `indexing-${index + 1}`,
    name: entry.name,
    logoImage: safeExternalUrl(entry.logo ?? entry.logo_url ?? entry.logo_image ?? entry.image_url ?? null),
    href: safeExternalUrl(entry.indexing_url),
  }));

  const publicationMode = record.publication_mode === "both"
    ? "Print and Online"
    : record.publication_mode === "online"
      ? "Online"
      : record.publication_mode === "print" ? "Print" : undefined;
  const baseMetrics = [
    getMetric("publication-frequency", "Publication Frequency", record.publication_frequency, "calendar"),
    getMetric("publication-mode", "Format", publicationMode, "format"),
    getMetric("subject", "Subject", primarySubject?.name, "subject"),
    getMetric("language", "Language Code", record.language_code, "language"),
    getMetric("established-year", "Established", record.established_year, "publication"),
  ].filter((metric): metric is JournalMetric => Boolean(metric));
  const highlightMetrics: JournalMetric[] = detail.highlights
    .slice()
    .sort((first, second) => first.sort_order - second.sort_order)
    .map((highlight) => ({
      id: `highlight-${highlight.highlight_type}-${highlight.sort_order}`,
      label: highlight.title,
      value: highlight.highlight_value?.trim() || highlight.description?.trim() || undefined,
      description: highlight.description?.trim() || undefined,
      icon: metricIconForKey(highlight.icon_key),
    }));
  const sortedHighlights = detail.highlights.slice().sort((first, second) => first.sort_order - second.sort_order);
  const routeIdCounts = new Map<string, number>();
  sortedHighlights.forEach((highlight) => {
    const id = routeId(highlight.highlight_type);
    if (id) routeIdCounts.set(id, (routeIdCounts.get(id) ?? 0) + 1);
  });
  const highlightPages: JournalHighlightPage[] = sortedHighlights.flatMap((highlight) => {
    const id = routeId(highlight.highlight_type);
    if (!id || routeIdCounts.get(id) !== 1) return [];
    return [{ id, title: highlight.title, description: highlight.description?.trim() || undefined, sortOrder: highlight.sort_order }];
  });
  const metrics = [...baseMetrics, ...highlightMetrics];
  const publicationPolicies = mapPublicationPolicies(detail.policies) ?? {};

  const navigation = [
    { id: "journal-home", label: "Journal Home", href: "#journal-top" },
    ...(about ? [{ id: "about", label: "About Journal", href: "#about-journal" }] : []),
    ...(aimAndScope ? [{ id: "aim-scope", label: "Aim & Scope", href: "#aim-and-scope" }] : []),
    ...(highlightPages.length ? [{
      id: "journal-highlights",
      label: "Journal Highlights",
      hasDropdown: true,
      children: highlightPages.map((highlight) => ({ id: highlight.id, label: highlight.title })),
    }] : []),
    ...(publicationTimeline.length ? [{ id: "publication-timeline", label: "Publication Timeline", href: "#journal-glance" }] : []),
    ...(Object.keys(publicationPolicies).length ? [{
      id: "publication-policies",
      label: "Publication Policies",
      hasDropdown: true,
      children: Object.entries(publicationPolicies).map(([id, blocks]) => ({
        id,
        label: blocks[0]?.title || id.replace(/-/g, " "),
      })),
    }] : []),
    ...(instructionNavigationChildren.length ? [{
      id: "author-instruction",
      label: "Author Instructions",
      hasDropdown: true,
      children: instructionNavigationChildren,
    }] : []),
    ...(indexingDatabases.length ? [{ id: "indexing", label: "Indexing Database", href: "#journal-indexing" }] : []),
  ];

  const issnValues = [
    record.issn?.print ? `Print: ${record.issn.print}` : undefined,
    record.issn?.online ? `Online: ${record.issn.online}` : undefined,
  ].filter((value): value is string => Boolean(value));

  return {
    id: record.slug,
    title: record.name,
    publicationFrequency: record.publication_frequency ?? undefined,
    coverTheme: coverThemeFor(record.name),
    coverImage: safeExternalUrl(record.cover_image ?? null),
    logoImage: safeExternalUrl(record.logo ?? null),
    subject: primarySubject?.name ?? "",
    access: accessLabel(record.access_type),
    volume: "",
    issue: "",
    keywords: [],
    issn: issnValues.join(" / ") || undefined,
    seoTitle: about?.[0]?.seoTitle,
    seoDescription: about?.[0]?.seoDescription,
    about,
    aimAndScope,
    authorInstructions,
    navigation,
    indexingDatabases,
    metrics,
    highlightPages,
    publicationPolicies,
    publicationTimeline,
    authorInformationText: undefined,
    latestArticles: undefined,
  };
});

/** Resolves a journal route identifier as either its public id or slug. */
export const getJournalByIdentifier = cache(async function getJournalByIdentifier(identifier: string): Promise<Journal | null> {
  let bySlug: Journal | null = null;
  try {
    bySlug = await getJournalBySlug(identifier);
  } catch (error) {
    if (!(error instanceof JournalApiError) || error.status !== 404) throw error;
  }
  if (bySlug) return bySlug;
  if (!isJournalApiConfigured()) return null;

  const limit = 100;
  let offset = 0;

  while (true) {
    const response = await fetchPublicJournals({ limit, offset, sort: "name", order: "asc" });
    const record = response.data.find(
      (journal) => journal.public_id === identifier || journal.journal_code === identifier,
    );
    if (record) return getJournalBySlug(record.slug);

    offset += response.data.length;
    if (response.data.length === 0 || offset >= response.pagination.total) return null;
  }
});

