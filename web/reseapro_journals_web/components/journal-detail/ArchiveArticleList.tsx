import Link from "next/link";
import type { PublicArchivedArticle } from "@/lib/journals/public-api-types";
import EmptyState from "@/components/empty-state/EmptyState";
import VolumeIssueAccordion, { type VolumeIssueVolume } from "@/components/ui/VolumeIssueAccordion";
import styles from "./archive.module.css";

type ArchiveArticleListProps = {
  articles: PublicArchivedArticle[];
  journalId: string;
  pagination: { total: number; limit: number; offset: number };
};

function displayValue(value: string | number | null | undefined, fallback = "-") {
  const text = value === null || value === undefined ? "" : String(value).trim();
  return text || fallback;
}

function numericValue(value: string | number | null | undefined) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : Number.MAX_SAFE_INTEGER;
}

function groupKey(article: PublicArchivedArticle) {
  return `${displayValue(article.volume, "unknown-volume")}::${displayValue(article.issue, "unknown-issue")}`;
}

function buildVolumes(articles: PublicArchivedArticle[], journalId: string): VolumeIssueVolume[] {
  const volumeGroups = new Map<string, PublicArchivedArticle[]>();

  for (const article of articles) {
    const volume = displayValue(article.volume, "unknown-volume");
    const group = volumeGroups.get(volume) ?? [];
    group.push(article);
    volumeGroups.set(volume, group);
  }

  return Array.from(volumeGroups.entries())
    .sort(([left], [right]) => numericValue(right) - numericValue(left))
    .map(([volume, volumeArticles]) => {
      const issueGroups = new Map<string, PublicArchivedArticle[]>();
      for (const article of volumeArticles) {
        const key = groupKey(article);
        const group = issueGroups.get(key) ?? [];
        group.push(article);
        issueGroups.set(key, group);
      }

      const firstYear = volumeArticles.find((article) => article.published_at)?.published_at?.slice(0, 4);

      return {
        id: `volume-${volume}`,
        label: `Volume ${volume}`,
        year: firstYear,
        issues: Array.from(issueGroups.entries())
          .sort(([, left], [, right]) => numericValue(left[0]?.issue) - numericValue(right[0]?.issue))
          .map(([key, issueArticles]) => ({
            id: key,
            label: `Issue ${displayValue(issueArticles[0]?.issue)}`,
            articles: issueArticles.map((article) => ({
              id: article.public_id,
              type: article.article_type,
              title: article.title,
              authors: article.authors,
              doi: article.doi,
              href: `/journals/${encodeURIComponent(journalId)}/articles/${encodeURIComponent(article.public_id)}`,
            })),
          })),
      };
    });
}

export default function ArchiveArticleList({ articles, journalId, pagination }: ArchiveArticleListProps) {
  const volumes = buildVolumes(articles, journalId);
  const currentPage = Math.floor(pagination.offset / pagination.limit) + 1;
  const totalPages = Math.max(1, Math.ceil(pagination.total / pagination.limit));

  if (!articles.length) {
    return (
      <EmptyState
        className={styles.emptyArchiveState}
        title="No archived articles yet."
        description="This journal hasn’t published any archived articles yet. Explore all journals to discover more research."
        href={`/journals/${encodeURIComponent(journalId)}`}
        buttonLabel="Go to journal"
      />
    );
  }

  return (
    <div className={styles.archiveList}>
      <VolumeIssueAccordion volumes={volumes} />
      {totalPages > 1 ? (
        <nav aria-label="Archive pagination" className={styles.pagination}>
          {currentPage > 1 ? <Link href={`/journals/${encodeURIComponent(journalId)}/archive?page=${currentPage - 1}`}>Previous</Link> : <span aria-disabled="true">Previous</span>}
          <span>Page {currentPage} of {totalPages}</span>
          {currentPage < totalPages ? <Link href={`/journals/${encodeURIComponent(journalId)}/archive?page=${currentPage + 1}`}>Next</Link> : <span aria-disabled="true">Next</span>}
        </nav>
      ) : null}
    </div>
  );
}
