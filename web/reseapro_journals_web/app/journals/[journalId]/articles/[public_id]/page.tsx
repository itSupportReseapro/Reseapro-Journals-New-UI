import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetail from "@/components/journal-detail/ArticleDetail";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { fetchPublicArticle, isJournalApiConfigured, JournalApiError } from "@/lib/journals/public-api";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type ArticleProps = {
  params: Promise<{ journalId: string; public_id: string }>;
};

function isPublicArticleId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

async function loadArticle(params: ArticleProps["params"]) {
  const { journalId, public_id } = await params;
  if (!isPublicArticleId(public_id)) notFound();
  const journal = await getJournalByIdentifier(journalId);
  if (!journal || !isJournalApiConfigured()) notFound();

  try {
    const response = await fetchPublicArticle(journal.id, public_id);
    return { journal, article: response.data };
  } catch (error) {
    if (error instanceof JournalApiError && error.status === 404) notFound();
    throw error;
  }
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  try {
    const { journal, article } = await loadArticle(params);
    return {
      title: `${article.title} | ${journal.title}`,
      description: `${article.title} published in ${journal.title}.`,
    };
  } catch {
    return { title: "Article | Reseapro Journals" };
  }
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { journal, article } = await loadArticle(params);

  return (
    <JournalContentPage
      journal={journal}
      title={article.title}
      showTitle={false}
      activeId="archive"
      contentNode={<ArticleDetail article={article} journal={journal} />}
    />
  );
}
