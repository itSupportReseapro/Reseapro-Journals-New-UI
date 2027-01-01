import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleInPressList from "@/components/journal-detail/ArticleInPressList";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { fetchPublicArticlesInPress, isJournalApiConfigured } from "@/lib/journals/public-api";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type ArticleInPressProps = {
  params: Promise<{ journalId: string }>;
  searchParams?: Promise<{ page?: string | string[] }>;
};

export async function generateMetadata({ params }: ArticleInPressProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Articles in Press | ${journal.title}` : "Articles in Press | Reseapro Journals" };
}

export default async function ArticleInPressPage({ params, searchParams }: ArticleInPressProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  const rawPage = searchParams ? (await searchParams).page : undefined;
  const pageValue = Array.isArray(rawPage) ? rawPage[0] : rawPage;
  const requestedPage = Number.parseInt(pageValue ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit = 20;
  const articles = isJournalApiConfigured()
    ? await fetchPublicArticlesInPress(journal.id, { limit, offset: (page - 1) * limit })
    : { data: [], pagination: { total: 0, limit, offset: 0 } };

  return <JournalContentPage
    journal={journal}
    title="Article in Press"
    activeId="article-in-press"
    variant="inpress"
    contentNode={articles.data.length ? (
      <ArticleInPressList articles={articles.data} journalId={journal.id} pagination={articles.pagination} />
    ) : undefined}
    emptyState={{
      title: "No articles in press yet.",
      description: "This journal hasn’t added any articles in press yet. Explore all journals to discover more research.",
      buttonLabel: "Go to journal",
    }}
  />;
}
