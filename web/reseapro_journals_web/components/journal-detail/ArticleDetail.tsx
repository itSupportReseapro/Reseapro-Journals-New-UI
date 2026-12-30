import type { PublicArticle } from "@/lib/journals/public-api-types";
import JournalRichContent from "./JournalRichContent";
import styles from "./article-detail.module.css";

function displayValue(value: string | number | null | undefined, fallback = "Not provided") {
  const text = value === null || value === undefined ? "" : String(value).trim();
  return text || fallback;
}

function formatPublishedDate(value?: string | null) {
  if (!value) return "Not provided";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function removeArticleChrome(html: string) {
  return html
    .replace(/<p\b[^>]*data-semantic-role=["']article-type["'][^>]*>[\s\S]*?<\/p\s*>/i, "")
    .replace(/<h1\b[^>]*data-semantic-role=["']article-title["'][^>]*>[\s\S]*?<\/h1\s*>/i, "")
    .replace(/<p\b[^>]*data-semantic-role=["']authors["'][^>]*>[\s\S]*?<\/p\s*>/i, "")
    .replace(/<p\b[^>]*data-semantic-role=["']article-history-label["'][^>]*>[\s\S]*?<\/p\s*>/i, "")
    .replace(/<p\b[^>]*data-semantic-role=["']article-history["'][^>]*>[\s\S]*?<\/p\s*>/i, "");
}

export default function ArticleDetail({ article }: { article: PublicArticle }) {
  const pages = article.page_start || article.page_end
    ? `${displayValue(article.page_start, "")}–${displayValue(article.page_end, "")}`.replace(/–$/, "")
    : undefined;

  return (
    <div className={styles.articleDetail}>
      <div className={styles.summary}>
        {article.article_type ? <span className={styles.articleType}>{article.article_type}</span> : null}
        <dl className={styles.metadata}>
          <div>
            <dt>Authors</dt>
            <dd>{article.authors?.length ? article.authors.join(", ") : "Not provided"}</dd>
          </div>
          <div>
            <dt>Published</dt>
            <dd>{formatPublishedDate(article.published_at)}</dd>
          </div>
          <div>
            <dt>Issue</dt>
            <dd>Volume {displayValue(article.volume)}, Issue {displayValue(article.issue)}</dd>
          </div>
          {article.article_number !== null && article.article_number !== undefined ? (
            <div>
              <dt>Article</dt>
              <dd>{article.article_number}</dd>
            </div>
          ) : null}
          {pages ? (
            <div>
              <dt>Pages</dt>
              <dd>{pages}</dd>
            </div>
          ) : null}
        </dl>
      </div>
      <JournalRichContent html={removeArticleChrome(article.content_html)} />
    </div>
  );
}
