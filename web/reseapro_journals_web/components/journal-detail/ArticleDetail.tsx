import type { Journal } from "@/lib/journals/types";
import type { PublicArticle } from "@/lib/journals/public-api-types";
import ArticleReaderRail, { type ArticleIndexItem } from "./ArticleReaderRail";
import ArticleActions from "./ArticleActions";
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

function plainText(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function addAnchor(tag: string, id: string) {
  if (/\sid\s*=/.test(tag)) return tag;
  return tag.replace(/^(<\w+)/, `$1 id="${id}"`);
}

function prepareArticleContent(html: string) {
  let sectionNumber = 0;
  let figureNumber = 0;
  let tableNumber = 0;
  const sections: ArticleIndexItem[] = [];
  const figures: ArticleIndexItem[] = [];
  const tables: ArticleIndexItem[] = [];

  const indexed = html.replace(/<(h[1-6])\b[^>]*>[\s\S]*?<\/\1\s*>/gi, (heading) => {
    const id = `article-section-${++sectionNumber}`;
    sections.push({ id, label: plainText(heading) });
    return addAnchor(heading, id);
  });

  const withFigureAnchors = indexed.replace(/<(p|figcaption)\b[^>]*>[\s\S]*?<\/(?:p|figcaption)\s*>/gi, (caption) => {
    const label = plainText(caption);
    if (!/^figure\s+[\w.-]+\s*[:.)-]?/i.test(label)) return caption;
    const id = `article-figure-${++figureNumber}`;
    figures.push({ id, label: label.length > 72 ? `${label.slice(0, 69)}…` : label });
    return addAnchor(caption, id);
  });

  const content = withFigureAnchors.replace(/<table\b[^>]*>[\s\S]*?<\/table\s*>/gi, (table) => {
    const caption = table.match(/<caption\b[^>]*>[\s\S]*?<\/caption\s*>/i)?.[0];
    const label = caption ? plainText(caption) : `Table ${tableNumber + 1}`;
    const id = `article-table-${++tableNumber}`;
    tables.push({ id, label: label.length > 72 ? `${label.slice(0, 69)}…` : label });
    if (caption && !/\sid\s*=/.test(caption)) {
      return table.replace(caption, addAnchor(caption, id));
    }
    return table.replace(/^<table\b[^>]*>/i, (opening) => addAnchor(opening, id));
  });

  return { content, sections, figures, tables };
}

export default function ArticleDetail({ article, journal }: { article: PublicArticle; journal: Journal }) {
  const pages = article.page_start || article.page_end
    ? `${displayValue(article.page_start, "")}–${displayValue(article.page_end, "")}`.replace(/–$/, "")
    : undefined;
  const structure = prepareArticleContent(removeArticleChrome(article.content_html));

  return (
    <div className={styles.readerLayout}>
      <ArticleReaderRail
        journalName={journal.title}
        journalCover={journal.coverImage}
        journalLogo={journal.logoImage}
        sections={structure.sections}
        figures={structure.figures}
        tables={structure.tables}
      />
      <div className={styles.articleColumn}>
        <header className={styles.articleHeader}>
          <div className={styles.articleHeadingMeta}>
            {article.article_type ? <span className={styles.articleType}>{article.article_type}</span> : null}
            <h2 className={styles.articleTitle}>{article.title}</h2>
            <p className={styles.authors}>{article.authors?.length ? article.authors.join(", ") : "Not provided"}</p>
            <dl className={styles.metadata}>
              <div><dt>Published</dt><dd>{formatPublishedDate(article.published_at)}</dd></div>
              <div><dt>Issue</dt><dd>Volume {displayValue(article.volume)}, Issue {displayValue(article.issue)}</dd></div>
              {article.article_number !== null && article.article_number !== undefined ? <div><dt>Article</dt><dd>{article.article_number}</dd></div> : null}
              {pages ? <div><dt>Pages</dt><dd>{pages}</dd></div> : null}
              <div><dt>DOI</dt><dd>{article.doi || ""}</dd></div>
            </dl>
          </div>
          <ArticleActions downloadUrl={article.download_url} />
        </header>
        <JournalRichContent className={styles.articleContent} html={structure.content} />
      </div>
    </div>
  );
}
