import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type ArticleInPressProps = { params: Promise<{ journalId: string }> };

export async function generateMetadata({ params }: ArticleInPressProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Articles in Press | ${journal.title}` : "Articles in Press | Reseapro Journals" };
}

export default async function ArticleInPressPage({ params }: ArticleInPressProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  return <JournalContentPage journal={journal} title="Article in Press" activeId="article-in-press" content="Articles in press will be available here." />;
}
