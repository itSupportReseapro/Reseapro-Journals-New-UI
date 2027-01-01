import Link from "next/link";
import type { PublicArticleInPress } from "@/lib/journals/public-api-types";
import styles from "./archive.module.css";

type ArticleInPressListProps = {
  articles: PublicArticleInPress[];
  journalId: string;
  pagination: { total: number; limit: number; offset: number };
};

function formatDate(value?: string | null) {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function ArticleInPressList({ articles, journalId, pagination }: ArticleInPressListProps) {
  const currentPage = pagination.limit > 0
    ? Math.floor(pagination.offset / pagination.limit) + 1
    : 1;
  const totalPages = pagination.limit > 0
    ? Math.max(1, Math.ceil(pagination.total / pagination.limit))
    : 1;

  return (
    <div className={styles.archiveList}>
      <div className={styles.articleList}>
        {articles.map((article) => {
          const authors = article.authors?.filter((author) => author.trim()).join(", ");
          const acceptedDate = formatDate(article.accepted_date);
          const onlineDate = formatDate(article.online_date);

          return (
            <article className={styles.articleCard} key={article.public_id}>
              {article.article_type ? (
                <div className={styles.articleMetaTop}>
                  <span className={styles.articleType}>{article.article_type}</span>
                  {acceptedDate ? <span>Accepted {acceptedDate}</span> : null}
                </div>
              ) : null}
              <h3>
                <Link
                  className={styles.articleTitleLink}
                  href={`/journals/${encodeURIComponent(journalId)}/articles/${encodeURIComponent(article.public_id)}`}
                >
                  {article.title}
                </Link>
              </h3>
              {authors ? <p className={styles.authors}>{authors}</p> : null}
              {article.abstract?.trim() ? <p className={styles.authors}>{article.abstract}</p> : null}
              {article.doi || acceptedDate || onlineDate ? (
                <dl className={styles.articleMeta}>
                  {article.doi ? <div><dt>DOI</dt><dd>{article.doi}</dd></div> : null}
                  {acceptedDate ? <div><dt>Accepted</dt><dd>{acceptedDate}</dd></div> : null}
                  {onlineDate ? <div><dt>Online</dt><dd>{onlineDate}</dd></div> : null}
                </dl>
              ) : null}
            </article>
          );
        })}
      </div>
      {totalPages > 1 ? (
        <nav aria-label="Article in press pagination" className={styles.pagination}>
          {currentPage > 1
            ? <Link href={`/journals/${encodeURIComponent(journalId)}/article-in-press?page=${currentPage - 1}`}>Previous</Link>
            : <span aria-disabled="true">Previous</span>}
          <span>Page {currentPage} of {totalPages}</span>
          {currentPage < totalPages
            ? <Link href={`/journals/${encodeURIComponent(journalId)}/article-in-press?page=${currentPage + 1}`}>Next</Link>
            : <span aria-disabled="true">Next</span>}
        </nav>
      ) : null}
    </div>
  );
}
